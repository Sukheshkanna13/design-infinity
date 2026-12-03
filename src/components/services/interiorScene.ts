import { createElement as h, type CSSProperties, type ReactNode } from 'react';
import { clamp, easeInOut as ease, mixHex as mix } from '@/lib/motion';

/**
 * Distinct CSS-3D Interior Millwork & Dining Suite model for <Services>.
 * Greyscale architectural scale-model language matching <ArchScene>, distinct from <RoomCta>.
 * Driven by progress p (0–1): space plan (0–.2) -> joinery & volume (.2–.4)
 * -> tonal materials (.4–.6) -> linear pendant & cove lighting (.6–1).
 */

type IBox = {
  id: string;
  x: number;
  y: number;
  w: number;
  d: number;
  h: number;
  z?: number;
  m: keyof typeof MAT;
  dl?: number;
  em?: boolean;
  fluted?: boolean;
  stone?: boolean;
};

const MAT = {
  wall: '#E2E2E5',
  wain: '#D4D4D8',
  floor: '#D8D8DC',
  timber: '#8A8A8F',
  millwork: '#B4B4B9',
  stone: '#F0F0F2',
  linen: '#C8C8CD',
  metal: '#2A2A2D',
  shade: '#F7F7F8',
  ceramic: '#9F9FA5',
};

const LINE = ['#FFFFFF', '#EFEFF1', '#DEDEE2'];

const BOXES: IBox[] = [
  // Floor runner under dining
  { id: 'runner', x: 96, y: 186, w: 300, d: 188, h: 2, m: 'linen', dl: 0 },

  // Long monolithic dining table (top slab + recessed pedestal legs)
  { id: 'dleg1', x: 148, y: 244, w: 18, d: 72, h: 66, m: 'metal', dl: 0.12 },
  { id: 'dleg2', x: 316, y: 244, w: 18, d: 72, h: 66, m: 'metal', dl: 0.12 },
  { id: 'dtop', x: 118, y: 230, w: 246, d: 100, z: 66, h: 8, m: 'timber', dl: 0.16 },

  // 6 sculpted dining chairs (3 top, 3 bottom)
  { id: 'dc1', x: 138, y: 184, w: 40, d: 38, h: 38, m: 'linen', dl: 0.2 },
  { id: 'dc1b', x: 138, y: 178, w: 40, d: 10, z: 38, h: 34, m: 'timber', dl: 0.22 },
  { id: 'dc2', x: 220, y: 184, w: 40, d: 38, h: 38, m: 'linen', dl: 0.22 },
  { id: 'dc2b', x: 220, y: 178, w: 40, d: 10, z: 38, h: 34, m: 'timber', dl: 0.24 },
  { id: 'dc3', x: 302, y: 184, w: 40, d: 38, h: 38, m: 'linen', dl: 0.24 },
  { id: 'dc3b', x: 302, y: 178, w: 40, d: 10, z: 38, h: 34, m: 'timber', dl: 0.26 },

  { id: 'dc4', x: 138, y: 338, w: 40, d: 38, h: 38, m: 'linen', dl: 0.2 },
  { id: 'dc4b', x: 138, y: 370, w: 40, d: 10, z: 38, h: 34, m: 'timber', dl: 0.22 },
  { id: 'dc5', x: 220, y: 338, w: 40, d: 38, h: 38, m: 'linen', dl: 0.22 },
  { id: 'dc5b', x: 220, y: 370, w: 40, d: 10, z: 38, h: 34, m: 'timber', dl: 0.24 },
  { id: 'dc6', x: 302, y: 338, w: 40, d: 38, h: 38, m: 'linen', dl: 0.24 },
  { id: 'dc6b', x: 302, y: 370, w: 40, d: 10, z: 38, h: 34, m: 'timber', dl: 0.26 },

  // Architectural kitchen / bar island monolith + waterfall stone counter (right zone)
  { id: 'isl', x: 472, y: 162, w: 88, d: 214, h: 78, m: 'millwork', dl: 0.08, fluted: true },
  { id: 'itop', x: 464, y: 156, w: 104, d: 226, z: 78, h: 8, m: 'stone', dl: 0.14, stone: true },

  // Two minimalist island counter stools
  { id: 'st1l', x: 432, y: 208, w: 24, d: 24, h: 52, m: 'metal', dl: 0.28 },
  { id: 'st1t', x: 428, y: 204, w: 32, d: 32, z: 52, h: 8, m: 'linen', dl: 0.3 },
  { id: 'st2l', x: 432, y: 298, w: 24, d: 24, h: 52, m: 'metal', dl: 0.3 },
  { id: 'st2t', x: 428, y: 294, w: 32, d: 32, z: 52, h: 8, m: 'linen', dl: 0.32 },

  // Full-height bespoke cabinetry / wardrobe wall along back wall
  { id: 'cabL', x: 22, y: 12, w: 152, d: 54, h: 256, m: 'millwork', dl: 0.04, fluted: true },
  { id: 'cabC', x: 178, y: 12, w: 184, d: 46, h: 74, m: 'millwork', dl: 0.06 },
  { id: 'cabCn', x: 178, y: 12, w: 184, d: 46, z: 196, h: 72, m: 'millwork', dl: 0.14 },
  { id: 'cabR', x: 366, y: 12, w: 150, d: 54, h: 256, m: 'millwork', dl: 0.04, fluted: true },
  { id: 'artC', x: 230, y: 20, w: 80, d: 18, z: 74, h: 48, m: 'ceramic', dl: 0.34 },

  // Linear suspended architectural light over dining table
  { id: 'pr1', x: 172, y: 279, w: 2, d: 2, z: 220, h: 74, m: 'metal', dl: 0.38 },
  { id: 'pr2', x: 308, y: 279, w: 2, d: 2, z: 220, h: 74, m: 'metal', dl: 0.38 },
  { id: 'lin', x: 146, y: 274, w: 190, d: 12, z: 210, h: 10, m: 'shade', dl: 0.4, em: true },

  // Recessed LED strip inside open display niche + under-island cove
  { id: 'nicheL', x: 184, y: 46, w: 172, d: 8, z: 188, h: 5, m: 'shade', dl: 0.42, em: true },
];

const LABELS: [string, number, number][] = [
  ['Full-height joinery', 270, 42],
  ['Open niche', 270, 102],
  ['Dining · 2460', 240, 280],
  ['Island monolith', 516, 268],
  ['Counter stools', 432, 184],
];

const P = (s: CSSProperties): CSSProperties => ({ position: 'absolute', ...s });

export function InteriorScene({ p, sc, mx = 0, my = 0 }: { p: number; sc: number; mx?: number; my?: number }) {
  const t2r = clamp((p - 0.18) / 0.2), t3 = ease(clamp((p - 0.4) / 0.18)), t4 = ease(clamp((p - 0.62) / 0.22));
  const k = ease(clamp((p - 0.08) / 0.24)), orbit = ease(clamp((p - 0.3) / 0.7));
  const rx = 55 * k - my * 5 * k;
  const rz = -34 * k - 11 * orbit + mx * 8 * k;
  const zoom = sc * (1 + 0.05 * t4);
  const ty = 54 * k * zoom;

  const col = (key: keyof typeof MAT, s: number, em?: boolean) => {
    let b = MAT[key];
    if (s) b = mix(b, '#000000', s === 1 ? 0.08 : 0.17);
    const c = mix(LINE[s], b, t3);
    if (em) return mix(c, '#FFDF9E', 0.85 * t4);
    return c;
  };

  const la = ((0.5 * (1 - t3) + 0.08 * t3) * (1 - 0.55 * t4)).toFixed(3);
  const line = `inset 0 0 0 1px rgba(29,29,31,${la})`;
  const hk = (dl: number) => ease(clamp((t2r - dl) / 0.58));
  const glow = (a: number) => (t4 > 0 ? `, 0 0 42px 12px rgba(255,204,128,${(a * t4).toFixed(2)})` : '');

  const box = (b: IBox, force?: number, extraFront?: ReactNode, extraLeft?: ReactNode) => {
    const kk = force ?? hk(b.dl || 0);
    const hh = Math.max(0, b.h * kk);
    const z = (b.z || 0) * kk;
    let ts = line + (b.em ? glow(0.85) : '');
    let timg = 'none';
    if (b.stone) {
      timg = `linear-gradient(125deg,rgba(255,255,255,0) 32%,rgba(29,29,31,${(0.06 * t3).toFixed(3)}) 44%,rgba(255,255,255,0) 56%)`;
    }
    const fimg = b.fluted
      ? `repeating-linear-gradient(90deg,rgba(29,29,31,${(0.08 * t3).toFixed(3)}) 0 2px,transparent 2px 9px)`
      : 'none';

    const kids: ReactNode[] = [
      h('div', {
        key: 't',
        style: P({
          left: 0,
          top: 0,
          width: '100%',
          height: '100%',
          transform: `translateZ(${(hh + 0.6).toFixed(1)}px)`,
          backgroundColor: col(b.m, 0, b.em),
          backgroundImage: timg,
          boxShadow: ts,
        }),
      }),
    ];

    if (hh > 0.5) {
      kids.push(
        h(
          'div',
          {
            key: 'f',
            style: P({
              left: 0,
              top: b.d - hh,
              width: '100%',
              height: hh,
              transformOrigin: '50% 100%',
              transform: 'rotateX(-90deg)',
              backgroundColor: col(b.m, 1, b.em),
              backgroundImage: fimg,
              boxShadow: line,
              overflow: 'hidden',
            }),
          },
          extraFront ?? null,
        ),
      );
      kids.push(
        h(
          'div',
          {
            key: 'l',
            style: P({
              left: 0,
              top: 0,
              width: hh,
              height: '100%',
              transformOrigin: '0 50%',
              transform: 'rotateY(-90deg)',
              backgroundColor: col(b.m, 2, b.em),
              boxShadow: line,
              overflow: 'hidden',
            }),
          },
          extraLeft ?? null,
        ),
      );
    }
    return h('div', { key: b.id, style: P({ left: b.x, top: b.y, width: b.w, height: b.d, transformStyle: 'preserve-3d', transform: `translateZ(${z.toFixed(1)}px)` }) }, kids);
  };

  const wk = hk(0);
  const frame = mix('#D6D6DB', '#2A2A2D', t3);
  const glass = mix(mix('#FFFFFF', '#E2E2E5', t3), '#FFF4DE', 0.45 * t4);

  const wallA = [
    h('div', { key: 'batten', style: P({ left: 530, top: '8%', width: 96, height: '84%', backgroundImage: `repeating-linear-gradient(90deg,rgba(29,29,31,${(0.11 * t3).toFixed(3)}) 0 2px,transparent 2px 10px)`, boxShadow: line }) }),
    h('div', { key: 'cove', style: P({ left: 178, top: '6%', width: 184, height: 6, background: col('shade', 0, true), boxShadow: line + glow(0.75) }) }),
  ];

  const wallB = [
    h('div', { key: 'sk', style: P({ left: 0, top: 0, width: '4%', height: '100%', background: col('wain', 2), boxShadow: line }) }),
    h('div', { key: 'slit', style: P({ left: '14%', width: '74%', top: 70, height: 290, border: `2px solid ${frame}`, background: glass, boxSizing: 'border-box', boxShadow: line }) }, [
      h('div', { key: 'v1', style: P({ left: '50%', top: 0, bottom: 0, width: 2, background: frame }) }),
    ]),
  ];

  const floor = h('div', { key: 'floor', style: P({ left: 0, top: 0, width: 640, height: 440, backgroundColor: mix('#FFFFFF', MAT.floor, t3), boxShadow: `inset 0 0 0 1.5px rgba(29,29,31,${(+la + 0.1).toFixed(3)})`, overflow: 'hidden' }) }, [
    h('div', { key: 'grid', style: P({ inset: 0, opacity: 1 - t3, backgroundImage: 'linear-gradient(90deg,rgba(29,29,31,.05) 1px,transparent 1px),linear-gradient(0deg,rgba(29,29,31,.05) 1px,transparent 1px)', backgroundSize: '40px 40px' }) }),
    h('div', { key: 'terrazzo', style: P({ inset: 0, opacity: t3, backgroundImage: 'repeating-linear-gradient(90deg,transparent 0 79px,rgba(0,0,0,.06) 79px 80px),repeating-linear-gradient(0deg,transparent 0 79px,rgba(0,0,0,.06) 79px 80px)' }) }),
    h('div', {
      key: 'pool',
      style: P({
        inset: 0,
        opacity: 0.72 * t4,
        background:
          'radial-gradient(ellipse at 240px 280px,rgba(255,208,136,.36),transparent 185px),radial-gradient(ellipse at 516px 268px,rgba(255,208,136,.24),transparent 150px),radial-gradient(ellipse at 270px 44px,rgba(255,204,128,.32),transparent 140px)',
      }),
    }),
  ]);

  const dimOp = 1 - k;
  const u = 1 / Math.max(0.28, sc);
  const fs = Math.round(11 * u);
  const lw = Math.max(1, u * 0.9);
  const txt: CSSProperties = { color: '#9B9B9F', fontSize: fs, fontWeight: 500, letterSpacing: '.02em', whiteSpace: 'nowrap', lineHeight: 1 };
  const tick = (l: number, t: number, w: number, hh: number, key: string) => h('div', { key, style: P({ left: l, top: t, width: w, height: hh, background: '#9B9B9F', opacity: dimOp }) });
  const dims = [
    h('div', { key: 'dim-head', style: P({ left: 0, top: -28 - fs * 1.5, width: 640, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 16, opacity: dimOp }) }, [
      h('span', { key: 'a', style: { fontSize: Math.round(13.5 * u), fontWeight: 500, color: '#F2F2EF', letterSpacing: '.16em', textTransform: 'uppercase', whiteSpace: 'nowrap' } }, 'Dining & joinery'),
      h('span', { key: 'b', style: txt }, '36.0 m²  ·  Plan 1:50'),
    ]),
    tick(0, 458, 640, lw, 'b1'), tick(0, 452, lw, 13, 'b2'), tick(640 - lw, 452, lw, 13, 'b3'),
    h('div', { key: 'bt', style: P({ left: 0, top: 468, width: 640, textAlign: 'center', opacity: dimOp, ...txt }) }, '6400'),
    tick(-18, 0, lw, 440, 'l1'), tick(-24, 0, 13, lw, 'l2'), tick(-24, 440 - lw, 13, lw, 'l3'),
    h('div', { key: 'lt', style: P({ left: -26 - fs * 3.4, top: 220 - fs / 2, width: fs * 3.2, textAlign: 'right', opacity: dimOp, ...txt }) }, '4400'),
    ...LABELS.map(([t, x, y], i) => h('div', { key: 'lb' + i, style: P({ left: x - 110, top: y - fs / 2, width: 220, textAlign: 'center', opacity: dimOp, transform: 'translateZ(3px)', ...txt, color: '#78787D', fontSize: Math.round(10 * u) }) }, t)),
    h('div', { key: 'door', style: P({ left: 32, top: 364, width: 76, height: 76, borderTopRightRadius: 76, boxShadow: 'inset -1px 1px 0 rgba(134,134,139,.8)', opacity: dimOp, transform: 'translateZ(3px)' }) }),
  ];

  const root = h('div', { style: P({ left: '50%', top: '50%', width: 640, height: 440, marginLeft: -320, marginTop: -220, transformStyle: 'preserve-3d', transform: `translateY(${ty.toFixed(1)}px) scale(${zoom.toFixed(3)}) rotateX(${rx.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)` }) }, [
    floor,
    ...dims,
    box({ id: 'wa', x: -10, y: -10, w: 650, d: 10, h: 280, m: 'wall' }, wk, wallA),
    box({ id: 'wb', x: 640, y: -10, w: 10, d: 450, h: 280, m: 'wall' }, wk, null, wallB),
    ...BOXES.map((b) => box(b)),
  ]);

  return h('div', { style: P({ inset: 0, perspective: '2600px', pointerEvents: 'none' }) }, root);
}
