'use client';
import { useEffect } from 'react';
import Lenis from 'lenis';
import { usePathname } from 'next/navigation';
import { useSite } from '@/components/site/SiteProvider';
import { scrollToY } from '@/lib/scroll';

export default function SmoothScroll() {
  const { reduced, menuOpen, introDone } = useSite();
  const pathname = usePathname();

  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({ lerp: 0.085 });
    window.__lenis = lenis;
    let raf = requestAnimationFrame(function loop(t) {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    });
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, [reduced]);

  useEffect(() => {
    const lenis = window.__lenis;
    if (!lenis) return;
    if (menuOpen || !introDone) lenis.stop();
    else lenis.start();
  }, [menuOpen, introDone]);

  useEffect(() => scrollToY(0, true), [pathname]);

  return null;
}
