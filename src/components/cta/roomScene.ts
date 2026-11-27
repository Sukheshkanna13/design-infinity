import { createElement as h, type CSSProperties, type ReactNode } from 'react';
import { clamp, easeInOut as ease, mixHex as mix } from '@/lib/motion';

/**
 * CSS-3D living room used by <RoomCta>. Driven by scroll progress p (0–1):
 * plan (0–.2) → walls + furniture rise (.2–.4) → materials (.4–.6) → daylight (.6–.8) → lamps (.8–1).
 * Pure function of its inputs; no state.
 */

export type Palette = { name: string; wall: string; wain: string; sofa: string; chair: string; rug: string; curtain: string; accent: string; art: string; floor: string } & Partial<Record<'wood' | 'metal' | 'marble' | 'shade' | 'pot' | 'leaf', string>>;

export const PALETTES: Palette[] = [
  { name: 'Oat and oak', wall: '#E9E4DB', wain: '#DED8CD', sofa: '#D5CCBE', chair: '#8E6C4F', rug: '#D0C9BD', curtain: '#F4F0E9', accent: '#B39A7C', art: '#B8AFA2', floor: '#E6DCCC' },
  { name: 'Stone and charcoal', wall: '#DCDAD6', wain: '#CECBC6', sofa: '#4C4C4F', chair: '#BBAA93', rug: '#A4A09A', curtain: '#EFEDE9', accent: '#867D71', art: '#3C3C3F', floor: '#D9D3CA' },
  { name: 'Sage and walnut', wall: '#D0D6CA', wain: '#C2CABC', sofa: '#EEEAE2', chair: '#6F503A', rug: '#ABB4A1', curtain: '#F4F2EC', accent: '#6F503A', art: '#8F9987', floor: '#D8CBB6' },
];

/** Greyscale clay-model palette used by the Services section (overrides fixed materials too). */
export const MONO: Palette = { name: 'Clay', wall: '#E4E4E6', wain: '#D6D6D9', sofa: '#CFCFD2', chair: '#7C7C80', rug: '#C2C2C5', curtain: '#F2F2F3', accent: '#9A9A9E', art: '#5A5A5E', floor: '#DADADD', wood: '#8E8E92', metal: '#2E2E30', marble: '#F4F4F5', shade: '#F6F6F6', pot: '#BDBDC0', leaf: '#6A6A6E' };

const FIXED: Record<string, string> = { wood: '#A5825F', metal: '#2E2E30', marble: '#F2F0EB', shade: '#F8F3EA', pot: '#CCC4B7', leaf: '#7A8A6C' };

type Box = { id: string; x: number; y: number; w: number; d: number; h: number; z?: number; m: string; dl?: number; rug?: boolean; em?: boolean };

const BOXES: Box[] = [
  { id: 'pot', x: 18, y: 22, w: 44, d: 44, h: 42, m: 'pot', dl: 0.2 }, { id: 'leaf', x: 10, y: 14, w: 60, d: 60, z: 42, h: 70, m: 'leaf', dl: 0.35 },
  { id: 'rug', x: 140, y: 150, w: 360, d: 240, h: 2, m: 'rug', dl: 0, rug: true },
  { id: 'sb', x: 180, y: 34, w: 280, d: 92, h: 38, m: 'sofa', dl: 0.08 }, { id: 'sk', x: 180, y: 14, w: 280, d: 22, h: 84, m: 'sofa', dl: 0.08 },
  { id: 'al', x: 166, y: 14, w: 16, d: 112, h: 56, m: 'sofa', dl: 0.1 }, { id: 'ar', x: 458, y: 14, w: 16, d: 112, h: 56, m: 'sofa', dl: 0.1 },
  { id: 'c1', x: 206, y: 38, w: 56, d: 14, z: 38, h: 34, m: 'accent', dl: 0.3 }, { id: 'c2', x: 378, y: 38, w: 56, d: 14, z: 38, h: 34, m: 'accent', dl: 0.3 },
  { id: 'tb', x: 296, y: 250, w: 48, d: 30, h: 30, m: 'wood', dl: 0.18 }, { id: 'tt', x: 262, y: 226, w: 116, d: 78, z: 30, h: 6, m: 'marble', dl: 0.22 },
  { id: 'lsS', x: 58, y: 228, w: 82, d: 92, h: 36, m: 'chair', dl: 0.15 }, { id: 'lsB', x: 58, y: 228, w: 16, d: 92, h: 76, m: 'chair', dl: 0.15 },
  { id: 'rsS', x: 500, y: 228, w: 82, d: 92, h: 36, m: 'chair', dl: 0.15 }, { id: 'rsB', x: 566, y: 228, w: 16, d: 92, h: 76, m: 'chair', dl: 0.15 },
  { id: 'sbd', x: 596, y: 30, w: 38, d: 124, h: 72, m: 'wood', dl: 0.12 }, { id: 'vase', x: 606, y: 64, w: 14, d: 14, z: 72, h: 30, m: 'accent', dl: 0.4 },
  { id: 'st', x: 488, y: 36, w: 30, d: 30, h: 50, m: 'wood', dl: 0.22 }, { id: 'stl', x: 490, y: 38, w: 26, d: 26, z: 50, h: 24, m: 'shade', dl: 0.32, em: true },
  { id: 'fl', x: 607, y: 358, w: 3, d: 3, h: 150, m: 'metal', dl: 0.25 }, { id: 'fls', x: 594, y: 345, w: 30, d: 30, z: 150, h: 30, m: 'shade', dl: 0.38, em: true },
  { id: 'pr', x: 319, y: 264, w: 2, d: 2, z: 236, h: 70, m: 'metal', dl: 0.4 }, { id: 'pd', x: 300, y: 246, w: 40, d: 38, z: 222, h: 14, m: 'shade', dl: 0.4, em: true },
];
const LINE = ['#FFFFFF', '#F0F0F2', '#DEDEE3'];
const LABELS: [string, number, number][] = [['Sofa · 2800', 320, 104], ['Coffee table', 320, 214], ['Lounge chair', 99, 334], ['Lounge chair', 541, 334], ['Rug 3600 × 2400', 320, 372], ['Console', 615, 166], ['Planter', 40, 80], ['Floor lamp', 609, 404]];

const P = (s: CSSProperties): CSSProperties => ({ position: 'absolute', ...s });

export function RoomScene({ p, pal, sc, mx = 0, my = 0, mono = false }: { p: number; pal: Palette; sc: number; mx?: number; my?: number; mono?: boolean }) {
  const WARM = mono ? '#FFFFFF' : '#FFE6BC', TINT = mono ? '#FFFFFF' : '#FFF1DC', GLOW = mono ? '255,255,255' : '255,200,130';
  const load = 1;
  const t2r = clamp((p - 0.2) / 0.18), t3 = ease(clamp((p - 0.4) / 0.16)), t4 = ease(clamp((p - 0.6) / 0.15)), t5 = ease(clamp((p - 0.8) / 0.15));
  const k = ease(clamp((p - 0.08) / 0.24)), orbit = ease(clamp((p - 0.3) / 0.7)), lt = clamp((p - 0.6) / 0.2);
  const rx = 56 * k - my * 5 * k, rz = -38 * k - 10 * orbit + mx * 8 * k, zoom = sc * (1 + 0.06 * t5), ty = 60 * k * zoom;

  const mat = (key: string) => (pal as Record<string, string | undefined>)[key] || FIXED[key];
  const col = (key: string, s: number, em?: boolean) => {
    let b = mat(key);
    if (s) b = mix(b, '#000000', s === 1 ? 0.07 : 0.16);
    const c = mix(LINE[s], b, t3);
    if (em) return mix(c, WARM, 0.55 * t5);
    return mix(c, TINT, 0.14 * t4 + 0.06 * t5);
  };
  const la = ((0.5 * (1 - t3) + 0.07 * t3) * (1 - 0.7 * t5)).toFixed(3);
  const line = `inset 0 0 0 1px rgba(29,29,31,${la})`;
  const hk = (dl: number) => ease(clamp((t2r - dl) / 0.6));
  const glow = (a: number) => (t5 > 0 ? `, 0 0 40px 12px rgba(${GLOW},${(a * t5).toFixed(2)})` : '');

  const box = (b: Box, fk?: ReactNode, lk?: ReactNode, force?: number) => {
    const kk = force ?? hk(b.dl || 0), hh = Math.max(0, b.h * kk), z = (b.z || 0) * kk;
    const topOp = clamp(load * 2.5 - (b.dl || 0) * 3);
    let ts = line + (b.em ? glow(0.8) : ''), timg = 'none';
    const tbg = col(b.m, 0, b.em);
    if (b.rug) {
      ts = `${line}, inset 0 0 0 10px ${mix(col('rug', 0), '#000000', 0.05 * t3)}`;
      timg = `repeating-linear-gradient(0deg,rgba(29,29,31,${(0.05 * t3).toFixed(3)}) 0 1px,transparent 1px 4px)`;
    }
    const kids: ReactNode[] = [h('div', { key: 't', style: P({ left: 0, top: 0, width: '100%', height: '100%', transform: `translateZ(${(hh + 0.6).toFixed(1)}px)`, backgroundColor: tbg, backgroundImage: timg, boxShadow: ts, opacity: topOp }) })];
    if (hh > 0.5) {
      kids.push(h('div', { key: 'f', style: P({ left: 0, top: b.d - hh, width: '100%', height: hh, transformOrigin: '50% 100%', transform: 'rotateX(-90deg)', background: col(b.m, 1, b.em), boxShadow: line, overflow: 'hidden' }) }, fk ?? null));
      kids.push(h('div', { key: 'l', style: P({ left: 0, top: 0, width: hh, height: '100%', transformOrigin: '0 50%', transform: 'rotateY(-90deg)', background: col(b.m, 2, b.em), boxShadow: line, overflow: 'hidden' }) }, lk ?? null));
    }
    return h('div', { key: b.id, style: P({ left: b.x, top: b.y, width: b.w, height: b.d, transformStyle: 'preserve-3d', transform: `translateZ(${z.toFixed(1)}px)` }) }, kids);
  };

  const wk = hk(0), frame = mix('#D6D6DB', '#2E2E30', t3);
  const glass = mono ? mix(mix('#FFFFFF', '#E2E2E4', t3), '#F6F6F6', t4) : mix(mix(mix('#FFFFFF', '#E4ECEF', t3), '#FFF6E6', t4), '#F8E9D2', t5);
  const wglow = `0 0 80px 18px rgba(255,244,222,${(0.65 * t4 * (1 - t5)).toFixed(2)})`;
  const lamp = (l: number) => h('div', { key: 's' + l, style: P({ left: l, top: '30%', width: 6, height: '7%', borderRadius: 3, background: col('shade', 1, true), boxShadow: line + glow(0.7) }) });
  const wallA = [
    h('div', { key: 'sk', style: P({ left: 0, top: '95%', width: '100%', height: '5%', background: col('wain', 1), boxShadow: line }) }),
    h('div', { key: 'a', style: P({ left: 252, top: '16%', width: 160, height: '42%', border: `2px solid ${frame}`, boxSizing: 'border-box', background: mix('#FFFFFF', '#F7F5F1', t3), boxShadow: line }) },
      h('div', { style: P({ left: 16, top: 16, right: 16, bottom: 16, background: col('art', 1), boxShadow: line }) })),
    lamp(220), lamp(438),
  ];
  const sheer = (t: number, key: string) => h('div', { key, style: P({ left: '6%', width: '90%', top: t, height: 34, backgroundColor: col('curtain', 2), backgroundImage: `repeating-linear-gradient(180deg,rgba(0,0,0,${(0.05 * t3).toFixed(3)}) 0 1px,transparent 1px 6px)`, boxShadow: line }) });
  const wallB = [
    h('div', { key: 'sk', style: P({ left: 0, top: 0, width: '5%', height: '100%', background: col('wain', 2), boxShadow: line }) }),
    h('div', { key: 'win', style: P({ left: '14%', width: '78%', top: 150, height: 170, border: `3px solid ${frame}`, background: glass, boxSizing: 'border-box', boxShadow: `${wglow}, ${line}`, overflow: 'hidden' }) }, [
      h('div', { key: 'm', style: P({ left: '62%', top: 0, height: '100%', width: 2, background: frame }) }),
      h('div', { key: 'n', style: P({ left: 0, top: '50%', width: '100%', height: 2, marginTop: -1, background: frame }) }),
    ]),
    sheer(112, 'c1'), sheer(324, 'c2'),
  ];

  const fp = clamp(load * 1.6), o2 = 40 * lt;
  const floor = h('div', { key: 'floor', style: P({ left: 0, top: 0, width: 640, height: 440, clipPath: `inset(0 ${(100 - 100 * fp).toFixed(1)}% 0 0)`, background: mix('#FFFFFF', pal.floor, t3), boxShadow: `inset 0 0 0 1.5px rgba(29,29,31,${(+la + 0.1).toFixed(3)})`, overflow: 'hidden' }) }, [
    h('div', { key: 'pl', style: P({ inset: 0, opacity: 1 - t3, backgroundImage: 'linear-gradient(90deg,rgba(29,29,31,.05) 1px,transparent 1px),linear-gradient(0deg,rgba(29,29,31,.05) 1px,transparent 1px)', backgroundSize: '40px 40px' }) }),
    h('div', { key: 'pk', style: P({ inset: 0, opacity: t3, backgroundImage: `repeating-linear-gradient(0deg,transparent 0 35px,${mono ? 'rgba(0,0,0,.07)' : 'rgba(80,55,30,.10)'} 35px 36px)` }) }),
    h('div', { key: 'sun', style: P({ inset: 0, opacity: +(0.55 * t4 * (1 - t5)).toFixed(2), background: mono ? '#FFFFFF' : 'rgba(255,246,228,1)', filter: 'blur(6px)', clipPath: `polygon(640px ${160 + o2}px,640px ${300 + o2}px,${450 - o2}px ${400 + o2 * 0.3}px,${390 - o2}px ${260 + o2 * 0.3}px)` }) }),
    h('div', { key: 'pool', style: P({ inset: 0, opacity: 0.55 * t5, background: mono
      ? 'radial-gradient(circle at 609px 360px,rgba(255,255,255,.45),transparent 150px),radial-gradient(circle at 320px 265px,rgba(255,255,255,.32),transparent 200px),radial-gradient(circle at 503px 51px,rgba(255,255,255,.32),transparent 110px)'
      : 'radial-gradient(circle at 609px 360px,rgba(255,200,130,.5),transparent 150px),radial-gradient(circle at 320px 265px,rgba(255,214,150,.38),transparent 200px),radial-gradient(circle at 503px 51px,rgba(255,200,130,.38),transparent 110px)' }) }),
  ]);

  // Plan-view dimensions, fade out as the room lifts.
  const dimOp = (1 - k) * fp;
  const u = 1 / Math.max(0.3, sc), fs = Math.round(11.5 * u), lw = Math.max(1, u * 0.9);
  const txt: CSSProperties = { color: '#9B9B9F', fontSize: fs, fontWeight: 500, letterSpacing: '.02em', whiteSpace: 'nowrap', lineHeight: 1 };
  const tick = (l: number, t: number, w: number, hh: number, key: string) => h('div', { key, style: P({ left: l, top: t, width: w, height: hh, background: '#9B9B9F', opacity: dimOp }) });
  const dims = [
    h('div', { key: 'dim-title', style: P({ left: 0, top: -28 - fs * 1.5, width: 640, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 16, opacity: dimOp }) }, [
      h('span', { key: 'a', style: { fontSize: Math.round(13.5 * u), fontWeight: 500, color: '#F2F2EF', letterSpacing: '.16em', textTransform: 'uppercase', whiteSpace: 'nowrap' } }, 'Living room'),
      h('span', { key: 'b', style: txt }, '28.2 m²  ·  Plan 1:50'),
    ]),
    tick(0, 458, 640, lw, 'b1'), tick(0, 452, lw, 13, 'b2'), tick(640 - lw, 452, lw, 13, 'b3'),
    h('div', { key: 'bt', style: P({ left: 0, top: 468, width: 640, textAlign: 'center', opacity: dimOp, ...txt }) }, '6400'),
    tick(-18, 0, lw, 440, 'l1'), tick(-24, 0, 13, lw, 'l2'), tick(-24, 440 - lw, 13, lw, 'l3'),
    h('div', { key: 'lt', style: P({ left: -26 - fs * 3.4, top: 220 - fs / 2, width: fs * 3.2, textAlign: 'right', opacity: dimOp, ...txt }) }, '4400'),
    ...LABELS.map(([t, x, y], i) => h('div', { key: 'lb' + i, style: P({ left: x - 110, top: y - fs / 2, width: 220, textAlign: 'center', opacity: dimOp, transform: 'translateZ(3px)', ...txt, color: '#6E6E73', fontSize: Math.round(10.5 * u) }) }, t)),
    h('div', { key: 'win', style: P({ left: 648, top: 186, width: 6, height: 138, background: '#86868B', opacity: dimOp * 0.6, transform: 'translateZ(3px)' }) }),
    h('div', { key: 'door', style: P({ left: 40, top: 360, width: 80, height: 80, borderTopRightRadius: 80, boxShadow: 'inset -1px 1px 0 rgba(134,134,139,.8)', opacity: dimOp, transform: 'translateZ(3px)' }) }),
  ];

  const root = h('div', { style: P({ left: '50%', top: '50%', width: 640, height: 440, marginLeft: -320, marginTop: -220, transformStyle: 'preserve-3d', transform: `translateY(${ty.toFixed(1)}px) scale(${zoom.toFixed(3)}) rotateX(${rx.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)` }) }, [
    floor,
    ...dims,
    box({ id: 'wa', x: -10, y: -10, w: 650, d: 10, h: 300, m: 'wall' }, wallA, null, wk),
    box({ id: 'wb', x: 640, y: -10, w: 10, d: 450, h: 300, m: 'wall' }, null, wallB, wk),
    ...BOXES.map((b) => box(b)),
  ]);

  return h('div', { style: P({ inset: 0, perspective: '2600px', pointerEvents: 'none' }) }, root);
}
