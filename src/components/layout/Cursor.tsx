'use client';
import { useEffect, useRef, useState } from 'react';
import { useSite } from '@/components/site/SiteProvider';
import styles from './Cursor.module.css';

/** Labels for elements with data-cursor="view|drag|next|prev|open". */
const LABELS: Record<string, string> = { view: 'View', drag: 'Drag', next: 'Next', prev: 'Prev', open: 'Open' };

export default function Cursor() {
  const { reduced } = useSite();
  const [enabled, setEnabled] = useState(false);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    root.classList.add('has-cursor');
    const c = { x: -100, y: -100, tx: -100, ty: -100, dx: -100, dy: -100, s: 1, ts: 1 };
    let mode = 'default';
    let raf = 0;

    const apply = (m: string) => {
      const R = ring.current, L = label.current, D = dot.current;
      if (!R) return;
      const big = !!LABELS[m];
      R.dataset.mode = big ? 'label' : m;
      if (L) L.textContent = LABELS[m] ?? '';
      if (D) D.style.opacity = big || m === 'text' ? '0' : '1';
    };
    const onMove = (e: MouseEvent) => {
      c.tx = e.clientX; c.ty = e.clientY;
      if (c.x < -50) { c.x = c.dx = e.clientX; c.y = c.dy = e.clientY; }
      if (ring.current) ring.current.style.opacity = mode === 'text' ? '0' : '1';
    };
    const onOver = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.('[data-cursor],a,button,input,textarea,select');
      let m = 'default';
      if (el) m = el.getAttribute('data-cursor') || (/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) ? 'text' : 'link');
      if (m !== mode) { mode = m; apply(m); }
    };
    const onDown = () => { c.ts = 0.82; };
    const onUp = () => { c.ts = 1; };
    const onOut = (e: MouseEvent) => {
      if (e.relatedTarget) return;
      if (ring.current) ring.current.style.opacity = '0';
      if (dot.current) dot.current.style.opacity = '0';
    };
    const loop = () => {
      const k = reduced ? 1 : 0.14, k2 = reduced ? 1 : 0.5;
      c.x += (c.tx - c.x) * k; c.y += (c.ty - c.y) * k;
      c.dx += (c.tx - c.dx) * k2; c.dy += (c.ty - c.dy) * k2;
      c.s += (c.ts - c.s) * 0.2;
      if (ring.current) ring.current.style.transform = `translate3d(${c.x}px,${c.y}px,0) translate(-50%,-50%) scale(${c.s})`;
      if (dot.current) dot.current.style.transform = `translate3d(${c.dx}px,${c.dy}px,0) translate(-50%,-50%)`;
      raf = requestAnimationFrame(loop);
    };

    addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseout', onOut);
    addEventListener('mousedown', onDown);
    addEventListener('mouseup', onUp);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
      removeEventListener('mousedown', onDown);
      removeEventListener('mouseup', onUp);
      root.classList.remove('has-cursor');
    };
  }, [enabled, reduced]);

  if (!enabled) return null;
  return (
    <>
      <div ref={ring} className={styles.ring} data-mode="default" aria-hidden>
        <span ref={label} className={styles.label} />
      </div>
      <div ref={dot} className={styles.dot} aria-hidden />
    </>
  );
}
