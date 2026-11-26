'use client';
import { useRef, useState } from 'react';
import TLink from '@/components/site/TLink';
import { useSite } from '@/components/site/SiteProvider';
import { RoomScene, PALETTES } from './roomScene';
import { SITE } from '@/data/site';
import { useFrame, useViewport } from '@/lib/hooks';
import { clamp, easeInOut, mixHex } from '@/lib/motion';
import { scrollToY } from '@/lib/scroll';
import styles from './RoomCta.module.css';

const STAGES = [
  { label: 'Plan', title: 'Every room begins with a plan.', sub: 'Measured to the millimetre. Furniture placed for the way you live, before anything is bought.' },
  { label: 'Volume', title: 'Proportion, before colour.', sub: 'Walls, joinery and furniture take their true size, so scale is settled first.' },
  { label: 'Material', title: 'Then, material.', sub: 'Oak, linen, stone and metal, chosen together. Try a palette.' },
  { label: 'Light', title: 'Light finishes it.', sub: 'Daylight by day, layered lamps by night. Every room is lit three ways.' },
  { label: 'Yours', title: 'Your room is next.', sub: 'Tell us about the space. A designer replies on WhatsApp within one working day.' },
];

/**
 * Closing 3D-room scroll section. Reused at the bottom of Home and Contact.
 * variant="contact" swaps the final CTA to scroll back up to the form.
 */
export default function RoomCta({ variant = 'home' }: { variant?: 'home' | 'contact' }) {
  const { reduced } = useSite();
  const { w: vw, h: vh } = useViewport();
  const root = useRef<HTMLElement>(null);
  const sm = useRef({ p: 0, mx: 0, my: 0, tmx: 0, tmy: 0, vis: false });
  const [s, setS] = useState({ p: 0, mx: 0, my: 0, vis: false });
  const [pal, setPal] = useState(0);
  const narrow = vw < 760;

  useFrame(() => {
    const el = root.current;
    if (!el) return;
    const r = el.getBoundingClientRect(), H = innerHeight;
    const vis = r.top < H * 1.6 && r.bottom > -H * 0.6;
    const m = sm.current;
    if (vis !== m.vis) { m.vis = vis; setS((v) => ({ ...v, vis })); }
    if (!vis) return;
    const raw = clamp(-r.top / Math.max(1, r.height - H));
    m.p += reduced ? raw - m.p : (raw - m.p) * 0.075;
    const k = reduced ? 1 : 0.06;
    m.mx += (m.tmx - m.mx) * k;
    m.my += (m.tmy - m.my) * k;
    setS((v) => (Math.abs(m.p - v.p) > 0.0006 || Math.abs(m.mx - v.mx) > 0.002 || Math.abs(m.my - v.my) > 0.002 ? { ...v, p: m.p, mx: m.mx, my: m.my } : v));
  });

  const p = s.p;
  const stage = Math.min(4, Math.floor(p * 5 + 1e-4));
  const t4 = easeInOut(clamp((p - 0.6) / 0.15));
  const stW = narrow ? vw : vw * 0.66, stH = narrow ? vh * 0.46 : vh - 150;
  const sc = Math.max(0.3, Math.min(stW / 860, stH / 660));

  const jump = (i: number) => {
    const el = root.current;
    if (!el) return;
    const b = el.getBoundingClientRect();
    scrollToY(scrollY + b.top + (b.height - innerHeight) * (i * 0.2 + 0.1));
  };

  return (
    <section ref={root} className={styles.cta} aria-label="Start your project">
      <div
        className={styles.sticky}
        style={{ backgroundColor: mixHex('#0A0A0B', '#15110C', t4) }}
        onMouseMove={(e) => {
          if (narrow) return;
          sm.current.tmx = e.clientX / innerWidth - 0.5;
          sm.current.tmy = e.clientY / innerHeight - 0.5;
        }}
      >
        <div className={styles.glow} style={{ opacity: t4 }} />
        <div className={styles.stage} aria-hidden>
          {s.vis && <RoomScene p={p} pal={PALETTES[pal]} sc={sc} mx={s.mx} my={s.my} />}
        </div>
        <span className={`eyebrow eyebrow-rule ${styles.kicker}`}>Start your project</span>

        <div className={styles.copy}>
          <div className={styles.stages}>
            {STAGES.map((st, i) => (
              <div key={st.label} className={styles.stageText} data-state={i === stage ? 'on' : i < stage ? 'past' : 'next'} aria-hidden={i !== stage}>
                <span className="eyebrow">0{i + 1} — {st.label}</span>
                <h2>{st.title}</h2>
                <p>{st.sub}</p>
              </div>
            ))}
          </div>
          {stage === 2 && (
            <div className={styles.chips}>
              {PALETTES.map((x, i) => (
                <button key={x.name} type="button" className={styles.chip} data-on={pal === i || undefined} onClick={() => setPal(i)}>
                  <span className={styles.swatches}>
                    <span style={{ background: x.wall }} />
                    <span style={{ background: x.sofa }} />
                    <span style={{ background: x.chair }} />
                  </span>
                  {x.name}
                </button>
              ))}
            </div>
          )}
          {stage === 4 && (
            <div className={styles.actions}>
              {variant === 'contact' ? (
                <button type="button" className="btn btn-solid" onClick={() => scrollToY(0)}>Back to the form <span>↑</span></button>
              ) : (
                <TLink href="/contact" className="btn btn-solid">Book a consultation <span>→</span></TLink>
              )}
              <a href={SITE.whatsapp} target="_blank" rel="noreferrer" className="btn btn-ghost">WhatsApp ↗</a>
            </div>
          )}
        </div>

        <div className={styles.rail}>
          {STAGES.map((st, i) => (
            <button key={st.label} type="button" data-on={i === stage || undefined} onClick={() => jump(i)}>
              <span className={styles.railLine}><span style={{ width: `${clamp(p * 5 - i) * 100}%` }} /></span>
              <span className={styles.railLabel}>{st.label}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
