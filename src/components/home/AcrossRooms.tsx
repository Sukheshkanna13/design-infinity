'use client';
import { useRef } from 'react';
import { useSite } from '@/components/site/SiteProvider';
import TLink from '@/components/site/TLink';
import Media from '@/components/ui/Media';
import { FEATURED_SLUG, PROJECTS, getProject, projectNumber } from '@/data/projects';
import { useFrame, useViewport } from '@/lib/hooks';
import { clamp, easeInOut, easeOut } from '@/lib/motion';
import styles from './AcrossRooms.module.css';

const featured = getProject(FEATURED_SLUG)!;
// Photographed projects lead; upcoming ones follow in the same fixed frames.
const ORDER = [...PROJECTS.filter((p) => p.cover), ...PROJECTS.filter((p) => !p.cover)];

/**
 * Sticky scroll scene: featured photo grows to full bleed → caption →
 * panel rises → two-row strip of fixed 4:3 frames slides sideways.
 */
export default function AcrossRooms() {
  const { reduced } = useSite();
  const { w: vw, h: vh } = useViewport();
  const root = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLDivElement>(null);
  const l1 = useRef<HTMLDivElement>(null);
  const l2 = useRef<HTMLDivElement>(null);
  const cap = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const y = useRef(0);

  // Fixed frame size from the viewport so two rows + captions always fit.
  const narrow = vw < 760;
  const gap = narrow ? 14 : 28;
  const pad = Math.max(20, Math.min(56, vw * 0.04));
  const cw = Math.round(narrow ? Math.max(150, Math.min(vw * 0.58, ((vh - 230) / 2 - 34) / 0.75)) : Math.max(200, Math.min(vw * 0.22, ((vh - 250) / 2 - 38) / 0.75)));
  const ch = Math.round(cw * 0.75);
  const off = Math.round((cw + gap) / 2);
  const cols = Math.ceil(ORDER.length / 2);
  const travel = Math.max(0, cols * (cw + gap) - gap + off + pad * 2 - vw);
  const intro = vh * 2.2;
  const slide = Math.max(vh * 0.6, travel / 1.5);
  const height = vh + intro + slide + vh * 0.1;

  useFrame(() => {
    const el = root.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const H = innerHeight;
    if (r.bottom < -H || r.top > H * 2) return;
    const raw = clamp(-r.top, 0, intro + slide + H * 0.1);
    y.current += reduced ? raw - y.current : (raw - y.current) * 0.085;
    const Y = y.current;

    const a = easeOut(clamp(Y / (intro * 0.55)));
    const iy = ((narrow ? 26 : 21) * (1 - a)).toFixed(2), ix = ((narrow ? 10 : 31) * (1 - a)).toFixed(2);
    if (frame.current) frame.current.style.clipPath = `inset(${iy}% ${ix}% ${iy}% ${ix}%)`;
    if (img.current) img.current.style.transform = `scale(${1.3 - 0.3 * a})`;
    const lo = clamp(1 - a * 1.3), lb = a * 12;
    for (const [node, dir] of [[l1.current, -1], [l2.current, 1]] as const) {
      if (!node) continue;
      node.style.transform = `translate3d(${dir * a * 14}vw,0,0)`;
      node.style.opacity = String(lo);
      node.style.filter = `blur(${lb}px)`;
    }
    const c = easeOut(clamp((Y - intro * 0.5) / (intro * 0.18)));
    if (cap.current) { cap.current.style.opacity = String(c); cap.current.style.transform = `translate3d(0,${(1 - c) * 28}px,0)`; }
    const pn = easeInOut(clamp((Y - intro * 0.76) / (intro * 0.24)));
    if (panel.current) panel.current.style.transform = `translate3d(0,${(1 - pn) * 100}%,0)`;
    const t = clamp((Y - intro) / slide);
    if (track.current) track.current.style.transform = `translate3d(${-t * travel}px,0,0)`;
    if (bar.current) bar.current.style.transform = `scaleX(${t})`;
  });

  return (
    <section ref={root} className={styles.section} style={{ height }} aria-label="Across rooms">
      <div className={styles.sticky}>
        <div ref={frame} className={styles.frame}>
          <TLink href={`/work/${featured.slug}`} className={styles.frameLink} data-cursor="view" aria-label={`Open ${featured.name}`}>
            <div ref={img} className={styles.frameImg}><Media src={featured.cover} alt={featured.name} /></div>
            <span className={styles.shade} />
          </TLink>
        </div>
        <div ref={l1} className={`${styles.line} ${styles.l1}`} aria-hidden>Rooms that</div>
        <div ref={l2} className={`${styles.line} ${styles.l2}`} aria-hidden>hold a life.</div>
        <div ref={cap} className={styles.caption}>
          <div className={styles.captionTitle}>
            <span className={styles.captionKicker}>Featured residence · {featured.city}</span>
            <strong>{featured.name}</strong>
          </div>
          <span className={styles.captionKicker}>Keep scrolling</span>
        </div>

        <div ref={panel} className={styles.panel}>
          <div className={styles.head}>
            <span className="eyebrow">Across rooms</span>
            <div className={styles.rule}><div ref={bar} className={styles.bar} /></div>
            <span className="eyebrow">{PROJECTS.length} projects</span>
          </div>
          <div ref={track} className={styles.track} style={{ gridAutoColumns: `${cw}px`, columnGap: gap }}>
            {ORDER.map((p, k) => (
              <TLink
                key={p.slug}
                href={`/work/${p.slug}`}
                className={styles.item}
                data-cursor="view"
                style={k % 2 ? { transform: `translate3d(${off}px,0,0)` } : undefined}
              >
                <span className={styles.thumb} style={{ width: cw, height: ch }}>
                  <Media src={p.cover} alt={p.name} sizes={`${cw}px`} />
                </span>
                <span className={styles.cap}>
                  <span data-empty={!p.cover || undefined}>{p.name}</span>
                  <span>{projectNumber(p)}</span>
                </span>
              </TLink>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
