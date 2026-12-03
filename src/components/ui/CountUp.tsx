'use client';
import { useEffect, useRef } from 'react';
import { useSite } from '@/components/site/SiteProvider';
import { clamp, easeOut } from '@/lib/motion';

export default function CountUp({ to, decimals = 0, suffix = '', delay = 0 }: { to: number; decimals?: number; suffix?: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const { reduced } = useSite();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    el.textContent = (0).toFixed(decimals) + suffix;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now() + delay;
      const step = (t: number) => {
        const k = easeOut(clamp((t - t0) / 2000));
        el.textContent = (to * k).toFixed(decimals) + suffix;
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, decimals, suffix, delay, reduced]);

  return <span ref={ref}>{to.toFixed(decimals)}{suffix}</span>;
}
