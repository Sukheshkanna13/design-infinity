'use client';
import { useEffect, useState } from 'react';
import Reveal from '@/components/ui/Reveal';
import Media from '@/components/ui/Media';
import type { Project } from '@/data/projects';
import styles from './ProjectGallery.module.css';

/** Editorial rhythm the views cycle through: one full-bleed, then staggered pairs. */
const PATTERN = [
  { span: 'full', ar: '16 / 9' },
  { span: 'five', ar: '4 / 5' },
  { span: 'seven', ar: '4 / 3', offset: 160 },
  { span: 'seven', ar: '4 / 3' },
  { span: 'five', ar: '4 / 5', offset: 120 },
  { span: 'six', ar: '3 / 2' },
  { span: 'six', ar: '3 / 2', offset: 90 },
] as const;
const FIRST = 14;

/** 02 Film · 03 Concept · 04 Views (photographs or renders), with a lightbox across all images. */
export default function ProjectGallery({ project }: { project: Project }) {
  // The cover already fills the page hero, so it only repeats here when it is the sole image.
  const views = project.gallery.length ? project.gallery : ([project.cover].filter(Boolean) as string[]);
  const all = [...(project.concept ?? []), ...views];
  const [open, setOpen] = useState(-1);
  const [more, setMore] = useState(false);
  const shown = more ? views : views.slice(0, FIRST);
  const label = project.stage === 'Completed' ? 'Photographs' : 'Renders';
  let n = 1;
  const num = () => String(++n).padStart(2, '0');

  useEffect(() => {
    if (open < 0) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(-1);
      if (e.key === 'ArrowRight') setOpen((v) => (v + 1) % all.length);
      if (e.key === 'ArrowLeft') setOpen((v) => (v - 1 + all.length) % all.length);
    };
    addEventListener('keydown', onKey);
    window.__lenis?.stop();
    return () => { removeEventListener('keydown', onKey); window.__lenis?.start(); };
  }, [open, all.length]);

  return (
    <>
      {project.film && (
        <div className={styles.block}>
          <Reveal as="span" className="eyebrow">{num()} — Walkthrough</Reveal>
          <Reveal className={styles.frame} style={{ aspectRatio: '16 / 9' }}>
            <video className={styles.film} src={project.film.video} poster={project.film.poster} muted loop playsInline autoPlay preload="metadata" aria-label={`${project.name} walkthrough`} />
          </Reveal>
        </div>
      )}

      {project.concept && project.concept.length > 0 && (
        <div className={styles.block}>
          <Reveal as="span" className="eyebrow">{num()} — Concept</Reveal>
          <div className={styles.concept}>
            {project.concept.map((src, i) => (
              <Reveal key={src} delay={(i % 2) * 120} className={styles.frame} style={{ aspectRatio: '4 / 3' }}>
                <button type="button" className={styles.photoBtn} data-cursor="open" onClick={() => setOpen(i)} aria-label={`Open concept sheet ${i + 1}`}>
                  <Media src={src} alt={`${project.name} — concept sheet ${i + 1}`} sizes="(max-width: 760px) 100vw, 50vw" />
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      )}

      <div className={styles.block}>
        <Reveal className={styles.blockHead}>
          <span className="eyebrow">{num()} — {label}</span>
          <span className="eyebrow">{views.length} views</span>
        </Reveal>
        <div className={styles.photos}>
          {shown.map((src, i) => {
            const p = PATTERN[i % PATTERN.length];
            const idx = (project.concept?.length ?? 0) + i;
            return (
              <Reveal key={src} className={styles.photo} data-span={p.span} style={{ aspectRatio: p.ar, '--offset': `${'offset' in p ? p.offset : 0}px` } as React.CSSProperties}>
                <button type="button" className={styles.photoBtn} data-cursor="open" onClick={() => setOpen(idx)} aria-label={`Open view ${i + 1}`}>
                  <Media src={src} alt={`${project.name} — view ${i + 1}`} sizes={p.span === 'full' ? '(max-width: 1400px) 100vw, 1400px' : '(max-width: 760px) 100vw, 60vw'} />
                </button>
              </Reveal>
            );
          })}
        </div>
        {views.length > FIRST && !more && (
          <div className={styles.moreRow}>
            <button type="button" className="btn btn-ghost" onClick={() => setMore(true)}>Show all {views.length} views <span>↓</span></button>
          </div>
        )}
      </div>

      {open >= 0 && (
        <div className={styles.lightbox} role="dialog" aria-modal="true" aria-label="Image viewer">
          <div className={styles.lbImg} style={{ backgroundImage: `url("${all[open]}")` }} />
          {all.length > 1 && (
            <>
              <button type="button" className={styles.lbPrev} data-cursor="prev" aria-label="Previous image" onClick={() => setOpen((v) => (v - 1 + all.length) % all.length)} />
              <button type="button" className={styles.lbNext} data-cursor="next" aria-label="Next image" onClick={() => setOpen((v) => (v + 1) % all.length)} />
            </>
          )}
          <button type="button" className={styles.lbClose} onClick={() => setOpen(-1)}>Close ✕</button>
          <span className={styles.lbCount}>{open + 1} / {all.length}</span>
        </div>
      )}
    </>
  );
}
