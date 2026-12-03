'use client';
import { useRef, useState } from 'react';
import { useSite } from '@/components/site/SiteProvider';
import { InteriorScene } from './interiorScene';
import { ArchScene } from './archScene';
import { useFrame, useViewport } from '@/lib/hooks';
import { clamp, easeInOut } from '@/lib/motion';
import { scrollToY } from '@/lib/scroll';
import styles from './Services.module.css';

type Step = { label: string; title: string; sub: string };
type Service = { name: string; enquire: string; scope: string; scale: string; at: number[]; steps: Step[] };

/** `at` = where each step begins in that service's half of the scroll (0–1). */
export const SERVICES: Service[] = [
  {
    name: 'Architecture', enquire: 'Enquire about architecture', scope: 'Concept · Approvals · Structure · Site supervision', scale: '1:200', at: [0, 0.25, 0.52, 0.76],
    steps: [
      { label: 'Site', title: 'Read the land first.', sub: 'Orientation, setbacks, sun and wind are mapped before a single line is drawn.' },
      { label: 'Massing', title: 'Shape the volumes.', sub: 'Floors are stacked and shifted for light, privacy and the way the family moves.' },
      { label: 'Openings', title: 'Openings and structure, together.', sub: 'Glazing, shade and columns are resolved as one, so the facade works as hard as the plan.' },
      { label: 'Landscape', title: 'Settle it into the site.', sub: 'Decks, water and trees finish the plot, so the house and garden read as one place.' },
    ],
  },
  {
    name: 'Interior design', enquire: 'Enquire about interiors', scope: 'Space planning · Joinery · Materials · Lighting', scale: '1:50', at: [0, 0.2, 0.4, 0.6],
    steps: [
      { label: 'Plan', title: 'Plan for movement.', sub: 'Dining clearances, sightlines and storage walls are mapped before any joinery is fabricated.' },
      { label: 'Joinery', title: 'Built-in millwork first.', sub: 'Full-height cabinetry, islands and fluted wardrobes are sized cleanly to the structure.' },
      { label: 'Material', title: 'Touch and permanence.', sub: 'Timber, terrazzo, stone and dark metal are paired to hold up in coastal heat and monsoon air.' },
      { label: 'Light', title: 'Layered architectural light.', sub: 'Linear pendants, concealed coves and focused task beams shift smoothly from morning to night.' },
    ],
  },
];

const stepOf = (q: number, at: number[]) => at.reduce((a, v, i) => (q >= v ? i : a), 0);

/**
 * Services — one sticky scroll, two live greyscale models.
 * First half: architecture massing model. Crossfade at ~.5. Second half: interior room (mono clay).
 * Used on Home (after Proof) and /services.
 */
export default function Services() {
  const { reduced, navigate } = useSite();
  const { w: vw, h: vh } = useViewport();
  const root = useRef<HTMLElement>(null);
  const sm = useRef({ p: 0, mx: 0, my: 0, tmx: 0, tmy: 0, vis: false });
  const [s, setS] = useState({ p: 0, mx: 0, my: 0, vis: false });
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
  const aP = clamp(p / 0.5), iP = clamp((p - 0.5) / 0.5), xf = easeInOut(clamp((p - 0.46) / 0.08));
  const si = p < 0.5 ? 0 : 1, svc = SERVICES[si];
  const st = stepOf(si ? iP : aP, svc.at), g = si * 4 + st;
  const stW = narrow ? vw - 36 : vw * 0.64, stH = narrow ? Math.min(vh * 0.3, 275) : vh - 160;
  const sc = Math.max(0.28, Math.min(stW / 960, stH / 650));
  const lightFade = si === 0 ? easeInOut(clamp((aP - 0.72) / 0.22)) : easeInOut(clamp((iP - 0.58) / 0.24));

  const jump = (i: number, j: number) => {
    const el = root.current;
    if (!el) return;
    const b = el.getBoundingClientRect();
    scrollToY(scrollY + b.top + (b.height - innerHeight) * (i * 0.5 + (SERVICES[i].at[j] + 0.04) * 0.5));
  };
  const enquire = () => navigate(`/contact?service=${si ? 'interiors' : 'architecture'}`);

  return (
    <section ref={root} className={styles.svc} aria-label="Services">
      <div
        className={styles.sticky}
        onMouseMove={(e) => {
          if (narrow) return;
          sm.current.tmx = e.clientX / innerWidth - 0.5;
          sm.current.tmy = e.clientY / innerHeight - 0.5;
        }}
      >
        <div className={styles.stage} aria-hidden>
          <div className={styles.warmGlow} style={{ opacity: lightFade }} />
          <div className={styles.layer} style={{ opacity: 1 - xf, transform: `scale(${1 + 0.18 * xf})` }}>
            {s.vis && xf < 1 && <ArchScene p={aP} sc={sc} mx={s.mx} my={s.my} />}
          </div>
          <div className={styles.layer} style={{ opacity: xf, transform: `scale(${0.92 + 0.08 * xf})` }}>
            {s.vis && xf > 0 && <InteriorScene p={iP} sc={sc} mx={s.mx} my={s.my} />}
          </div>
        </div>

        <span className={`eyebrow eyebrow-rule ${styles.kicker}`}>Services</span>
        <div className={styles.hud} aria-hidden>
          <span className={styles.hudDot} />
          <span className={styles.hudLive}>Live model</span>
          <span>{svc.name} · {svc.steps[st].label} · {svc.scale}</span>
        </div>

        <div className={styles.copy}>
          <div className={styles.tabs}>
            {SERVICES.map((x, i) => (
              <button key={x.name} type="button" data-on={i === si || undefined} onClick={() => jump(i, 0)}>
                <span className={styles.tabN}>0{i + 1}</span>
                <span className={styles.tabL}>{x.name}</span>
              </button>
            ))}
          </div>
          <div className={styles.bottom}>
            <div className={styles.steps}>
              {SERVICES.flatMap((x, i) =>
                x.steps.map((stp, j) => {
                  const k = i * 4 + j;
                  return (
                    <div key={x.name + stp.label} className={styles.step} data-state={k === g ? 'on' : k < g ? 'past' : 'next'} aria-hidden={k !== g}>
                      <span className="eyebrow">0{j + 1} / 04 — {x.name} · {stp.label}</span>
                      <h3>{stp.title}</h3>
                      <p>{stp.sub}</p>
                    </div>
                  );
                }),
              )}
            </div>
            <div className={styles.actions}>
              <button type="button" className="btn btn-ghost" onClick={enquire}>
                <span className={styles.enqLong}>{svc.enquire}</span><span className={styles.enqShort}>Enquire</span> <span>→</span>
              </button>
              <span className={styles.scope}>{svc.scope}</span>
            </div>
          </div>
        </div>

        <div className={styles.rail}>
          {SERVICES.map((x, i) => (
            <div key={x.name} className={styles.railGroup} data-on={i === si || undefined}>
              <span className={styles.railHead}>0{i + 1} {x.name}</span>
              <div className={styles.railSteps}>
                {x.steps.map((stp, j) => {
                  const q = i ? iP : aP, a = x.at[j], b = x.at[j + 1] ?? 1;
                  return (
                    <button key={stp.label} type="button" aria-label={`${x.name}: ${stp.label}`} data-on={(i === si && j === st) || undefined} onClick={() => jump(i, j)}>
                      <span className={styles.railLine}><span style={{ width: `${clamp((q - a) / (b - a)) * 100}%` }} /></span>
                      <span className={styles.railLabel}>{stp.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
