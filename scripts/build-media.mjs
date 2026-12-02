#!/usr/bin/env node
/**
 * Converts the raw studio assets in src/images into web-ready files under public/media
 * and writes src/data/media.json (the file list per project / client / hero clip).
 *
 *   node scripts/build-media.mjs            # skip files that already exist
 *   node scripts/build-media.mjs --force    # rebuild everything
 *
 * Needs macOS `sips` (images) and `ffmpeg` (hero videos). "DI Office pics" is ignored.
 */
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { basename, extname, join, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const SRC = join(ROOT, 'src/images');
const OUT = join(ROOT, 'public/media');
const FORCE = process.argv.includes('--force');

const slugify = (s) => s.toLowerCase().replace(/&/g, ' and ').replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const IMG = /\.(jpe?g|png|tiff?)$/i;
const natural = (a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' });
const files = (dir) => readdirSync(dir).filter((f) => IMG.test(f) && statSync(join(dir, f)).isFile()).sort(natural);
const run = (cmd, args) => execFileSync(cmd, args, { stdio: ['ignore', 'ignore', 'pipe'] });

function jpeg(src, dest, max, quality = 72) {
  if (!FORCE && existsSync(dest)) return;
  run('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', String(quality), '-Z', String(max), '--matchTo', '/System/Library/ColorSync/Profiles/sRGB Profile.icc', src, '--out', dest]);
}

const manifest = { projects: {}, clients: [], hero: {} };

// Projects: one folder per project → public/media/projects/<folder-slug>/<file-slug>.jpg
for (const folder of readdirSync(join(SRC, 'Projects')).sort(natural)) {
  const dir = join(SRC, 'Projects', folder);
  if (!statSync(dir).isDirectory()) continue;
  const slug = slugify(folder);
  const outDir = join(OUT, 'projects', slug);
  mkdirSync(outDir, { recursive: true });
  manifest.projects[slug] = files(dir).map((f) => {
    const name = `${slugify(basename(f, extname(f)))}.jpg`;
    jpeg(join(dir, f), join(outDir, name), 1920, 64);
    return `/media/projects/${slug}/${name}`;
  });
  console.log(`project  ${slug}  (${manifest.projects[slug].length})`);
}

// Carousel stills that are not already inside a project folder (Parambriyam reception).
const CAROUSEL_ONLY = ['4.JPG'];
mkdirSync(join(OUT, 'carousel'), { recursive: true });
for (const f of files(join(SRC, 'Carousel Images')).filter((f) => CAROUSEL_ONLY.includes(f))) {
  jpeg(join(SRC, 'Carousel Images', f), join(OUT, 'carousel', `${slugify(basename(f, extname(f)))}.jpg`), 2400, 76);
}

// Client logos: small, white-card friendly.
mkdirSync(join(OUT, 'clients'), { recursive: true });
for (const f of files(join(SRC, 'Clientele'))) {
  const name = `${slugify(basename(f, extname(f)))}.jpg`;
  const dest = join(OUT, 'clients', name);
  if (FORCE || !existsSync(dest)) {
    const src = join(SRC, 'Clientele', f);
    // Flatten any transparency onto white, then trim the white margins many source logos carry.
    const flat = 'color=white,format=rgb24[bg];[bg][0:v]scale2ref[bg2][fg];[bg2][fg]overlay=shortest=1';
    const probe = spawnSync('ffmpeg', ['-v', 'info', '-i', src, '-filter_complex', `${flat},negate,cropdetect=limit=0.12:round=2:reset=0`, '-frames:v', '1', '-f', 'null', '-'], { encoding: 'utf8' }).stderr ?? '';
    const crop = (probe.match(/crop=\d+:\d+:\d+:\d+/g) ?? []).pop();
    const pad = 'pad=w=iw+trunc(iw*0.04/2)*2:h=ih+trunc(ih*0.08/2)*2:x=-1:y=-1:color=white';
    run('ffmpeg', ['-v', 'error', '-y', '-i', src, '-filter_complex', `${flat}${crop ? `,${crop}` : ''},${pad},scale=w='min(560,iw)':h=-2`, '-frames:v', '1', '-q:v', '3', dest]);
  }
  manifest.clients.push({ file: f, src: `/media/clients/${name}` });
}

// Hero clips: a 14 s highlight of each film, muted, 1280 wide, plus a poster frame.
const CLIPS = [
  { key: 'abid-villa', match: 'Moroccan', start: 18 },
  { key: 'imagnum', match: 'Corporate', start: 6 },
  { key: 'pep-and-lip', match: 'Pep&Lip', start: 6 },
  { key: 'madurai-kannappar', match: 'Kanappar', start: 5 },
  { key: 'dinesh-residence', match: 'Apartment', start: 12 },
];
const LEN = 14;
mkdirSync(join(OUT, 'hero'), { recursive: true });
const videos = readdirSync(join(SRC, 'herosection-videos')).filter((f) => f.endsWith('.mp4'));
for (const c of CLIPS) {
  const f = videos.find((v) => v.includes(c.match));
  if (!f) { console.warn(`hero     missing video for ${c.key}`); continue; }
  const src = join(SRC, 'herosection-videos', f);
  const mp4 = join(OUT, 'hero', `${c.key}.mp4`);
  const poster = join(OUT, 'hero', `${c.key}.jpg`);
  if (FORCE || !existsSync(mp4)) {
    run('ffmpeg', ['-v', 'error', '-y', '-ss', String(c.start), '-i', src, '-t', String(LEN), '-an', '-vf', 'scale=1280:-2,fps=30', '-c:v', 'libx264', '-preset', 'slow', '-crf', '25', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-movflags', '+faststart', mp4]);
  }
  if (FORCE || !existsSync(poster)) {
    run('ffmpeg', ['-v', 'error', '-y', '-ss', String(c.start + 0.2), '-i', src, '-frames:v', '1', '-vf', 'scale=1600:-2', '-q:v', '4', poster]);
  }
  manifest.hero[c.key] = { video: `/media/hero/${c.key}.mp4`, poster: `/media/hero/${c.key}.jpg`, seconds: LEN };
  console.log(`hero     ${c.key}`);
}

writeFileSync(join(ROOT, 'src/data/media.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log('wrote src/data/media.json');
