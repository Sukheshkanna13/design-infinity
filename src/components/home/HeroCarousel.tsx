'use client';
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { useSite } from '@/components/site/SiteProvider';
import TLink from '@/components/site/TLink';
import Media from '@/components/ui/Media';
import { HERO_SLUGS, getProject, type Project } from '@/data/projects';
import { useFrame } from '@/lib/hooks';
import { pad2 } from '@/lib/motion';
import styles from './HeroCarousel.module.css';

/** Auto-advance interval for the hero slideshow. */
export const HERO_MS = 2700;

const projects = HERO_SLUGS.map(getProject).filter(Boolean) as Project[];

/**
 * Full-bleed hero slideshow. Slides are stacked; the active one fades in over the
 * outgoing one (which is hidden after the fade) and settles with a slow scale-in.
 * Fixed nav sits on top; title + controls overlay the bottom of the image.
 */
export default function HeroCarousel() {
  const { introDone, menuOpen, navigate, reduced } = useSite();
  const [index, setIndex] = useState(0);
  const [entered, setEntered] = useState(false);
  const [paused, setPaused] = useState(false);
  const elapsed = useRef(0);
  const segs = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; moved: boolean } | null>(null);
  const n = projects.length;
  const active = projects[index];

  useEffect(() => {
    if (!introDone) return;
    const t = setTimeout(() => setEntered(true), reduced ? 0 : 380);
    return () => clearTimeout(t);
  }, [introDone, reduced]);

  const go = useCallback((k: number) => {
    elapsed.current = 0;
    setIndex(((k % n) + n) % n);
  }, [n]);

  useFrame((dt) => {
    if (introDone && !menuOpen && !paused && !document.hidden) {
      elapsed.current += dt;
      if (elapsed.current >= HERO_MS) {
        elapsed.current = 0;
        setIndex((v) => (v + 1) % n);
      }
    }
    segs.current?.querySelectorAll<HTMLElement>('[data-fill]').forEach((f, k) => {
      const v = k < index ? 1 : k === index ? Math.min(1, elapsed.current / HERO_MS) : 0;
      f.style.transform = `scaleX(${v})`;
    });
  });

  return (
    <section
      className={styles.hero}
      data-in={entered || undefined}
      aria-roledescription="carousel"
      aria-label="Selected projects"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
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
          navigate(`/work/${active.slug}`);
        }}
      >
        {projects.map((p, k) => (
          <div key={p.slug} className={styles.slide} data-on={k === index || undefined} aria-hidden={k !== index}>
            <span className={styles.media}><Media src={p.cover} alt={p.name} sizes="100vw" priority={k < 2} /></span>
          </div>
        ))}
        <span className={styles.scrim} />
      </div>

      <div className={styles.overlay}>
        <div className={styles.metaStack} aria-live="polite">
          {projects.map((p, k) => (
            <div key={p.slug} className={styles.meta} data-on={k === index || undefined} aria-hidden={k !== index}>
              <span className={styles.metaLine}><span className={styles.rule} />{p.type} · {p.city}</span>
              <span className={styles.nameMask}>
                <TLink href={`/work/${p.slug}`} className={styles.name} data-cursor="view" tabIndex={k === index ? 0 : -1}>{p.name}</TLink>
              </span>
              <TLink href={`/work/${p.slug}`} className={styles.view} data-cursor="link" tabIndex={k === index ? 0 : -1}>View project <span>→</span></TLink>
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
            {projects.map((p, k) => (
              <button key={p.slug} type="button" className={styles.seg} onClick={() => go(k)} aria-label={`Show project ${k + 1}: ${p.name}`}>
                <span><span data-fill /></span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
