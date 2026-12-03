import { createElement as h, type CSSProperties, type ReactNode } from 'react';
import { clamp, easeInOut as ease } from '@/lib/motion';

/**
 * CSS-3D architectural massing model used by <Services>. Greyscale clay, no colour.
 * Driven by progress p (0–1): site plan (0–.25) → volumes rise / floors stack (.25–.52)
 * → solid clay + glazing (.52–.76) → landscape: pool, trees, sun shadow (.76–1).
 */

type ABox = { id: string; x: number; y: number; w: number; d: number; h: number; z?: number; dl?: number; g?: keyof typeof GLZ; drop?: boolean; solid?: boolean };
type Rect = [string, string, string, string];

const ARCH: ABox[] = [
  { id: 'wbk', x: 0, y: 0, w: 640, d: 6, h: 30, dl: 0.3 }, { id: 'wrt', x: 634, y: 6, w: 6, d: 434, h: 30, dl: 0.3 },
  { id: 'deck', x: 140, y: 316, w: 320, d: 86, h: 4, dl: 0.1 },
  { id: 'core', x: 104, y: 166, w: 50, d: 94, h: 204, dl: 0.06, g: 'core' },
  { id: 'gf', x: 150, y: 108, w: 272, d: 192, h: 96, dl: 0, g: 'gf' },
  { id: 'col1', x: 494, y: 236, w: 6, d: 6, h: 96, dl: 0.28 }, { id: 'col2', x: 494, y: 92, w: 6, d: 6, h: 96, dl: 0.28 },
  { id: 'uf', x: 206, y: 80, w: 300, d: 168, z: 96, h: 90, dl: 0.34, g: 'uf', drop: true },
  { id: 'rf', x: 196, y: 70, w: 320, d: 188, z: 186, h: 8, dl: 0.55, drop: true },
];
const TREES: [number, number][] = [[548, 338], [588, 262], [66, 366], [56, 96], [318, 26]];
/** Glazing per face: [left, top, width, height]. Front face top = roof edge; left face x = height from ground. */
const GLZ: Record<'gf' | 'uf' | 'core', { f?: Rect[]; l?: Rect[] }> = {
  gf: { f: [['5%', '14%', '29%', '86%'], ['36%', '14%', '30%', '86%']], l: [['22%', '26%', '56%', '48%']] },
  uf: { f: [['4%', '24%', '70%', '46%']], l: [['20%', '14%', '58%', '72%']] },
  core: { f: [['40%', '8%', '20%', '84%']] },
};
const CLAY = { t: '237,237,238', f: '212,212,215', l: '184,184,188' };
const BASE = { t: '34,34,38', f: '26,26,29', l: '20,20,23' };
const TREE = { t: '170,170,174', f: '140,140,144', l: '118,118,122' };
type Tone = typeof CLAY;

const P = (s: CSSProperties): CSSProperties => ({ position: 'absolute', ...s });
const fa = (c: string, a: number) => `rgba(${c},${a.toFixed(3)})`;

export function ArchScene({ p, sc, mx = 0, my = 0 }: { p: number; sc: number; mx?: number; my?: number }) {
  const k = ease(clamp((p - 0.12) / 0.2)), rise = clamp((p - 0.24) / 0.32), s = ease(clamp((p - 0.44) / 0.16));
  const t3 = ease(clamp((p - 0.54) / 0.16)), t4 = ease(clamp((p - 0.76) / 0.18)), orbit = ease(clamp((p - 0.28) / 0.72));
  const rx = 58 * k - my * 5 * k, rz = -36 * k - 10 * orbit + mx * 8 * k, zoom = sc * (1 + 0.05 * t4), ty = 50 * k * zoom;
  const la = 0.55 * (1 - s), ld = 0.12 * s;

  const glz = (arr: Rect[] | undefined, key: string): ReactNode =>
    arr?.map((g, i) =>
      h('div', {
        key: key + i,
        style: P({
          left: g[0],
          top: g[1],
          width: g[2],
          height: g[3],
          backgroundColor: `rgba(${Math.round(16 + 210 * t4 * 0.22)},${Math.round(16 + 178 * t4 * 0.22)},${Math.round(18 + 115 * t4 * 0.22)},${t3.toFixed(3)})`,
          backgroundImage: `linear-gradient(115deg,rgba(255,255,255,0) 35%,rgba(255,214,148,${(0.24 * t3 * Math.max(0.4, t4)).toFixed(3)}) 50%,rgba(255,255,255,0) 65%)`,
          boxShadow: `inset 0 0 0 1px rgba(242,242,239,${(0.3 * t3).toFixed(3)})${t4 > 0 ? `, inset 0 0 18px rgba(255,210,140,${(0.28 * t4).toFixed(3)})` : ''}`,
        }),
      }),
    ) ?? null;

  const box = (b: ABox, kk: number, C: Tone = CLAY) => {
    const hh = b.drop ? b.h : Math.max(0, b.h * kk), z = b.drop ? (b.z || 0) + (1 - kk) * 150 : b.z || 0, op = b.drop ? kk : clamp(kk * 6);
    const ln = `inset 0 0 0 1px rgba(242,242,239,${(la * op).toFixed(3)}), inset 0 0 0 1px rgba(10,10,11,${(ld * op).toFixed(3)})`;
    const a = b.solid ? 1 : (0.05 + 0.95 * s) * op, G = b.g ? GLZ[b.g] : {};
    const kids: ReactNode[] = [h('div', { key: 't', style: P({ left: 0, top: 0, width: '100%', height: '100%', transform: `translateZ(${(hh + 0.6).toFixed(1)}px)`, background: fa(C.t, a), boxShadow: ln }) })];
    if (hh > 0.5) {
      kids.push(h('div', { key: 'f', style: P({ left: 0, top: b.d - hh, width: '100%', height: hh, transformOrigin: '50% 100%', transform: 'rotateX(-90deg)', background: fa(C.f, a), boxShadow: ln, overflow: 'hidden' }) }, glz(G.f, 'f')));
      kids.push(h('div', { key: 'l', style: P({ left: 0, top: 0, width: hh, height: '100%', transformOrigin: '0 50%', transform: 'rotateY(-90deg)', background: fa(C.l, a), boxShadow: ln, overflow: 'hidden' }) }, glz(G.l, 'l')));
    }
    return h('div', { key: b.id, style: P({ left: b.x, top: b.y, width: b.w, height: b.d, transformStyle: 'preserve-3d', transform: `translateZ(${z.toFixed(1)}px)` }) }, kids);
  };

  const planOp = 1 - k, fpOp = clamp(1 - rise * 1.8);
  const u = 1 / Math.max(0.3, sc), fs = Math.round(11.5 * u), lw = Math.max(1, u * 0.9);
  const txt: CSSProperties = { color: '#9B9B9F', fontSize: fs, fontWeight: 500, letterSpacing: '.02em', whiteSpace: 'nowrap', lineHeight: 1 };
  const outline = (x: number, y: number, w: number, d: number, dashed: boolean, key: string, label?: string) =>
    h('div', { key, style: P({ left: x, top: y, width: w, height: d, boxSizing: 'border-box', border: `${lw}px ${dashed ? 'dashed' : 'solid'} rgba(242,242,239,.7)`, opacity: fpOp, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt, fontSize: Math.round(10.5 * u) }) }, label ?? null);

  const plan = h('div', { key: 'plan', style: P({ left: 0, top: 0, width: 640, height: 440, transform: 'translateZ(1px)' }) }, [
    h('div', { key: 'gr', style: P({ inset: 0, opacity: planOp, backgroundImage: 'linear-gradient(90deg,rgba(242,242,239,.05) 1px,transparent 1px),linear-gradient(0deg,rgba(242,242,239,.05) 1px,transparent 1px)', backgroundSize: '40px 40px' }) }),
    h('div', { key: 'ct', style: P({ inset: 0, opacity: planOp, backgroundImage: 'repeating-radial-gradient(ellipse at 6% 112%,transparent 0 38px,rgba(242,242,239,.08) 38px 39px)' }) }),
    h('div', { key: 'sb', style: P({ left: 30, top: 30, right: 30, bottom: 30, border: `${lw}px dashed rgba(242,242,239,.26)`, opacity: planOp }) }),
    h('div', { key: 'sh', style: P({ inset: 0, opacity: +(0.55 * t4).toFixed(3), background: '#000000', filter: 'blur(5px)', clipPath: 'polygon(422px 108px,506px 80px,600px 150px,600px 336px,470px 336px,422px 300px)' }) }),
    outline(104, 166, 50, 94, false, 'oc', 'Stair'), outline(150, 108, 272, 192, false, 'og', 'Ground floor'), outline(140, 316, 320, 86, false, 'od', 'Pool deck'), outline(206, 80, 300, 168, true, 'ou'),
    h('div', { key: 'na', style: P({ left: 592, top: 44, width: 24, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, opacity: planOp, ...txt, color: '#F2F2EF' }) }, [h('span', { key: 'n' }, 'N'), h('span', { key: 'l', style: { width: lw, height: 30, background: '#F2F2EF' } })]),
  ]);

  const dims = [
    h('div', { key: 'tt', style: P({ left: 0, top: -34 - fs * 2, width: 640, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', opacity: planOp }) }, [
      h('span', { key: 'a', style: { fontSize: Math.round(15 * u), fontWeight: 500, color: '#F2F2EF', letterSpacing: '.2em', textTransform: 'uppercase' } }, 'Site plan'),
      h('span', { key: 'b', style: txt }, '32.0 × 22.0 m  ·  1:200'),
    ]),
    h('div', { key: 'b1', style: P({ left: 0, top: 458, width: 640, height: lw, background: '#9B9B9F', opacity: planOp }) }),
    h('div', { key: 'bt', style: P({ left: 0, top: 468, width: 640, textAlign: 'center', opacity: planOp, ...txt }) }, '32 000'),
    h('div', { key: 'l1', style: P({ left: -18, top: 0, width: lw, height: 440, background: '#9B9B9F', opacity: planOp }) }),
    h('div', { key: 'lt', style: P({ left: -24 - fs * 3.8, top: 220 - fs / 2, width: fs * 3.5, textAlign: 'right', opacity: planOp, ...txt }) }, '22 000'),
  ];

  const pool = h('div', { key: 'pool', style: P({ left: 168, top: 332, width: 232, height: 52, transform: 'translateZ(5.4px)', backgroundColor: `rgba(14,14,16,${t4.toFixed(3)})`, backgroundImage: `repeating-linear-gradient(90deg,rgba(242,242,239,${(0.08 * t4).toFixed(3)}) 0 1px,transparent 1px 14px)`, boxShadow: `inset 0 0 0 1px rgba(242,242,239,${(0.3 * t4).toFixed(3)})` }) });

  const trees: ReactNode[] = [];
  TREES.forEach(([x, y], i) => {
    const kk = ease(clamp((t4 - i * 0.08) / 0.6));
    if (kk <= 0) return;
    trees.push(box({ id: 'tk' + i, x: x - 3, y: y - 3, w: 6, d: 6, h: 38, solid: true }, kk, TREE), box({ id: 'tc' + i, x: x - 22, y: y - 22, w: 44, d: 44, z: 38, h: 36, drop: true, solid: true }, kk, TREE));
  });

  const root = h('div', { style: P({ left: '50%', top: '50%', width: 640, height: 440, marginLeft: -320, marginTop: -220, transformStyle: 'preserve-3d', transform: `translateY(${ty.toFixed(1)}px) scale(${zoom.toFixed(3)}) rotateX(${rx.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)` }) }, [
    box({ id: 'base', x: 0, y: 0, w: 640, d: 440, z: -12, h: 12, solid: true }, 1, BASE),
    plan, ...dims, pool,
    ...ARCH.map((b) => box(b, ease(clamp((rise - (b.dl || 0)) / 0.45)))),
    ...trees,
  ]);

  return h('div', { style: P({ inset: 0, perspective: '2600px', pointerEvents: 'none' }) }, root);
}
