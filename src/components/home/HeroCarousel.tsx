'use client';
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { useSite } from '@/components/site/SiteProvider';
import TLink from '@/components/site/TLink';
import Media from '@/components/ui/Media';
import { HERO_SLIDES, getProject, type Project } from '@/data/projects';
import { useFrame } from '@/lib/hooks';
import { pad2 } from '@/lib/motion';
import styles from './HeroCarousel.module.css';

/** How long a still slide stays up. Film slides advance when their clip ends. */
export const HERO_MS = 5200;

type Slide = { key: string; project: Project; image?: string; film?: Project['film'] };

const slides: Slide[] = HERO_SLIDES.flatMap(({ slug, image }, k) => {
  const project = getProject(slug);
  if (!project) return [];
  // A slide shows the project's film unless it names a specific still.
  return [{ key: `${slug}-${k}`, project, image: image ?? project.cover, film: image ? undefined : project.film }];
});

/**
 * Full-bleed hero reel. Slides are stacked; the active one fades in over the outgoing one.
 * Film slides play a short muted clip (poster first, so the frame never flashes empty);
 * stills settle with a slow scale-in. Progress segments track clip time or the still timer.
 */
export default function HeroCarousel() {
  const { introDone, menuOpen, navigate, reduced } = useSite();
  const [index, setIndex] = useState(0);
  const [entered, setEntered] = useState(false);
  const elapsed = useRef(0);
  const segs = useRef<HTMLDivElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const drag = useRef<{ x: number; moved: boolean } | null>(null);
  const n = slides.length;
  const active = slides[index];
  const playsFilm = (s: Slide) => !!s.film && !reduced;

  useEffect(() => {
    if (!introDone) return;
    const t = setTimeout(() => setEntered(true), reduced ? 0 : 380);
    return () => clearTimeout(t);
  }, [introDone, reduced]);

  const go = useCallback((k: number) => {
    elapsed.current = 0;
    setIndex(((k % n) + n) % n);
  }, [n]);

  // Only the active film plays; the rest rewind and wait.
  useEffect(() => {
    videos.current.forEach((v, k) => {
      if (!v) return;
      if (k === index && introDone && !menuOpen && !reduced) {
        if (v.ended || v.currentTime > 0.1) v.currentTime = 0;
        v.play().catch(() => { /* autoplay blocked: poster stays, timer advances */ });
      } else {
        v.pause();
        if (k !== index) v.currentTime = 0;
      }
    });
  }, [index, introDone, menuOpen, reduced]);

  useFrame((dt) => {
    const v = videos.current[index];
    const film = playsFilm(active) && v && !v.paused && v.duration > 0;
    let progress: number;
    if (film) {
      progress = v.currentTime / v.duration;
      elapsed.current = 0;
    } else {
      if (introDone && !menuOpen && !document.hidden) elapsed.current += dt;
      // Films that could not autoplay fall back to their clip length.
      const span = playsFilm(active) ? (active.film!.seconds * 1000) : HERO_MS;
      progress = Math.min(1, elapsed.current / span);
      if (elapsed.current >= span) { go(index + 1); return; }
    }
    segs.current?.querySelectorAll<HTMLElement>('[data-fill]').forEach((f, k) => {
      const val = k < index ? 1 : k === index ? progress : 0;
      f.style.transform = `scaleX(${val})`;
    });
  });

  return (
    <section
      className={styles.hero}
      data-in={entered || undefined}
      aria-roledescription="carousel"
      aria-label="Selected projects"
    >
      <div
        className={styles.slides}
        data-cursor="view"
        onPointerDown={(e) => { drag.current = { x: e.clientX, moved: false }; }}
        onPointerUp={(e) => {
          const d = drag.current;
          if (!d) return;
          const dx = e.clientX - d.x;
          if (Math.abs(dx) > 50) { d.moved = true; go(index + (dx < 0 ? 1 : -1)); }
        }}
        onClick={() => {
          if (drag.current?.moved) { drag.current = null; return; }
          drag.current = null;
          navigate(`/work/${active.project.slug}`);
        }}
      >
        {slides.map((s, k) => {
          const near = k === index || k === (index + 1) % n;
          return (
            <div key={s.key} className={styles.slide} data-on={k === index || undefined} data-film={playsFilm(s) || undefined} aria-hidden={k !== index}>
              {playsFilm(s) ? (
                <span className={styles.media}>
                  <video
                    ref={(el) => { videos.current[k] = el; }}
                    className={styles.video}
                    src={near ? s.film!.video : undefined}
                    poster={s.film!.poster}
                    muted
                    playsInline
                    preload={near ? 'auto' : 'none'}
                    onEnded={() => { if (k === index) go(index + 1); }}
                    aria-label={`${s.project.name} — walkthrough`}
                  />
                </span>
              ) : (
                <span className={styles.media}>
                  <Media src={s.image ?? s.film?.poster} alt={s.project.name} sizes="100vw" priority={k < 2} />
                </span>
              )}
            </div>
          );
        })}
        <span className={styles.scrim} />
      </div>

      <div className={styles.overlay}>
        <div className={styles.metaStack} aria-live="polite">
          {slides.map((s, k) => (
            <div key={s.key} className={styles.meta} data-on={k === index || undefined} aria-hidden={k !== index}>
              <span className={styles.metaLine}>
                <span className={styles.rule} />{s.project.type} · {s.project.city}
                {playsFilm(s) && <span className={styles.badge}>Film</span>}
              </span>
              <span className={styles.nameMask}>
                <TLink href={`/work/${s.project.slug}`} className={styles.name} data-cursor="view" tabIndex={k === index ? 0 : -1}>{s.project.name}</TLink>
              </span>
              <TLink href={`/work/${s.project.slug}`} className={styles.view} data-cursor="link" tabIndex={k === index ? 0 : -1}>View project <span>→</span></TLink>
            </div>
          ))}
        </div>

        <div className={styles.controls}>
          <div className={styles.row}>
            <span className={styles.count}><b>{pad2(index + 1)}</b> / {pad2(n)}</span>
            <div className={styles.arrows}>
              <button type="button" className={styles.arrow} onClick={() => go(index - 1)} aria-label="Previous project">←</button>
              <button type="button" className={styles.arrow} onClick={() => go(index + 1)} aria-label="Next project">→</button>
            </div>
          </div>
          <div ref={segs} className={styles.segs} style={{ '--n': n } as CSSProperties}>
            {slides.map((s, k) => (
              <button key={s.key} type="button" className={styles.seg} onClick={() => go(k)} aria-label={`Show slide ${k + 1}: ${s.project.name}`}>
                <span><span data-fill /></span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
