'use client';
import { useRef } from 'react';
import Image from 'next/image';
import TLink from '@/components/site/TLink';
import Reveal from '@/components/ui/Reveal';
import { useSite } from '@/components/site/SiteProvider';
import { CLIENTS, type Client } from '@/data/clients';
import { useFrame } from '@/lib/hooks';
import styles from './ClientMarquee.module.css';

const half = Math.ceil(CLIENTS.length / 2);
const ROWS = [CLIENTS.slice(0, half), CLIENTS.slice(half)];
/** px per second at rest. Page scroll speed is added on top, so the rows surge as you scroll. */
const BASE = 38;

/**
 * Two rows of client logos drifting in opposite directions. Each row is the list twice,
 * wrapped at half its width, so the loop never shows a seam. Scrolling the page pushes
 * the rows faster (and flips with scroll direction); hovering a row lets it ease to a stop.
 */
export default function ClientMarquee() {
  const { reduced } = useSite();
  const root = useRef<HTMLElement>(null);
  const tracks = useRef<(HTMLDivElement | null)[]>([]);
  const state = useRef(ROWS.map(() => ({ x: 0, speed: 1, hover: false })));
  const lastY = useRef<number | null>(null);
  const boost = useRef(0);

  useFrame((dt) => {
    if (reduced) return;
    const el = root.current;
    if (!el) return;
    const y = scrollY;
    const dy = lastY.current == null ? 0 : y - lastY.current;
    lastY.current = y;
    const r = el.getBoundingClientRect();
    if (r.bottom < -200 || r.top > innerHeight + 200) return;
    // Scroll velocity in px/s, smoothed; signed so the flow follows scroll direction.
    boost.current += ((dy / Math.max(dt, 1)) * 1000 * 0.35 - boost.current) * 0.08;
    tracks.current.forEach((t, k) => {
      if (!t) return;
      const s = state.current[k];
      s.speed += ((s.hover ? 0 : 1) - s.speed) * 0.06;
      const dir = k % 2 ? 1 : -1;
      const w = t.scrollWidth / 2;
      if (!w) return;
      s.x += dir * (BASE * s.speed + boost.current * (s.hover ? 0.15 : 1)) * (dt / 1000);
      s.x = ((s.x % w) - w) % w; // keep in [-w, 0)
      t.style.transform = `translate3d(${s.x.toFixed(2)}px,0,0)`;
    });
  });

  return (
    <section ref={root} className={styles.section} aria-label="Clients">
      <Reveal className={styles.head}>
        <span className="eyebrow eyebrow-rule">Clientele — Hospitality, Healthcare & Workplaces</span>
        <h2 className="h2">Trusted by the brands<br />we build for.</h2>
        <p className={styles.lede}>Hospitality groups, hospitals, corporate offices and wellness studios across Chennai, Hosur and Pondicherry.</p>
      </Reveal>

      <div className={styles.rows} data-static={reduced || undefined}>
        {ROWS.map((row, k) => (
          <div
            key={k}
            className={styles.row}
            onMouseEnter={() => { state.current[k].hover = true; }}
            onMouseLeave={() => { state.current[k].hover = false; }}
          >
            <div ref={(el) => { tracks.current[k] = el; }} className={styles.track}>
              {(reduced ? row : [...row, ...row]).map((c, i) => (
                <Logo key={`${c.name}-${i}`} c={c} hidden={i >= row.length} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Logo({ c, hidden }: { c: Client; hidden: boolean }) {
  const inner = (
    <>
      <span className={styles.logo}>
        <Image src={c.logo} alt={hidden ? '' : c.name} fill sizes="200px" loading="eager" className={styles.img} />
      </span>
      <span className={styles.caption}>
        <span>{c.name}</span>
        <span className={styles.sector}>{c.sector}{c.project ? ' ↗' : ''}</span>
      </span>
    </>
  );
  return c.project ? (
    <TLink href={`/work/${c.project}`} className={styles.card} data-cursor="view" aria-hidden={hidden || undefined} tabIndex={hidden ? -1 : undefined}>{inner}</TLink>
  ) : (
    <div className={styles.card} aria-hidden={hidden || undefined}>{inner}</div>
  );
}
