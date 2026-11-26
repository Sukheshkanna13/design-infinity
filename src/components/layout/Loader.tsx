'use client';
import { useEffect, useRef, useState } from 'react';
import { useSite } from '@/components/site/SiteProvider';
import { clamp, easeOut } from '@/lib/motion';
import styles from './Loader.module.css';

const DURATION = 2000;

/** Count-up intro. Plays once per browser session. */
export default function Loader() {
  const { setIntroDone, reduced } = useSite();
  const [mounted, setMounted] = useState(true);
  const [done, setDone] = useState(false);
  const num = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced || sessionStorage.getItem('di-intro')) {
      setMounted(false);
      setIntroDone(true);
      return;
    }
    const timers: number[] = [];
    const t0 = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const k = clamp((t - t0) / DURATION), v = easeOut(k);
      if (num.current) num.current.textContent = String(Math.round(v * 100)).padStart(3, '0');
      if (bar.current) bar.current.style.transform = `scaleX(${v})`;
      if (k < 1) { raf = requestAnimationFrame(step); return; }
      timers.push(window.setTimeout(() => {
        setDone(true);
        sessionStorage.setItem('di-intro', '1');
        timers.push(window.setTimeout(() => setIntroDone(true), 380));
        timers.push(window.setTimeout(() => setMounted(false), 1400));
      }, 260));
    };
    raf = requestAnimationFrame(step);
    return () => { cancelAnimationFrame(raf); timers.forEach(clearTimeout); };
  }, [reduced, setIntroDone]);

  if (!mounted) return null;
  return (
    <div className={styles.loader} data-done={done || undefined} aria-hidden>
      <div className={styles.row}>
        <span className="eyebrow">Interior studio</span>
        <span className="eyebrow">Chennai · Since 2014</span>
      </div>
      <div className={styles.mark}><b>DESIGN</b><span>INFINITY</span></div>
      <div className={styles.foot}>
        <div className={styles.row}>
          <span className="eyebrow">Loading the portfolio</span>
          <span ref={num} className={styles.num}>000</span>
        </div>
        <div className={styles.track}><div ref={bar} className={styles.bar} /></div>
      </div>
    </div>
  );
}
