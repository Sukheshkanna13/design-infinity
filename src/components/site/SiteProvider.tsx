'use client';
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useReducedMotion } from '@/lib/hooks';
import { scrollToY } from '@/lib/scroll';
import styles from './SiteProvider.module.css';

type Phase = 'idle' | 'in' | 'out';
type SiteCtx = {
  menuOpen: boolean;
  setMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
  /** Page change behind the sliding curtain. */
  navigate: (href: string) => void;
  introDone: boolean;
  setIntroDone: (v: boolean) => void;
  reduced: boolean;
};

const Ctx = createContext<SiteCtx | null>(null);
export const useSite = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error('useSite must be used inside <SiteProvider>');
  return c;
};

const CURTAIN_MS = 720;
const SETTLE_MS = 850;

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const [phase, setPhase] = useState<Phase>('idle');
  const busy = useRef(false);
  const pushed = useRef(false);
  const target = useRef<string | null>(null);

  const navigate = useCallback(
    (href: string) => {
      if (busy.current) return;
      const current = pathname + (typeof window !== 'undefined' ? window.location.search : '');
      if (href === current) {
        setMenuOpen(false);
        scrollToY(0);
        return;
      }
      if (reduced) {
        setMenuOpen(false);
        router.push(href);
        return;
      }
      busy.current = true;
      pushed.current = false;
      const targetPath = href.split('?')[0];
      target.current = targetPath;
      setPhase('in');
      window.setTimeout(() => {
        pushed.current = true;
        setMenuOpen(false);
        router.push(href);
        if (targetPath === pathname) {
          target.current = null;
          window.setTimeout(() => setPhase('out'), 60);
        }
      }, CURTAIN_MS);
    },
    [pathname, reduced, router],
  );

  useEffect(() => {
    if (phase === 'in' && pushed.current && target.current && pathname === target.current) {
      target.current = null;
      setPhase('out');
    }
  }, [pathname, phase]);

  useEffect(() => {
    if (phase !== 'in') return;
    const fallback = setTimeout(() => {
      if (busy.current) {
        target.current = null;
        setPhase('out');
      }
    }, CURTAIN_MS + 2500);
    return () => clearTimeout(fallback);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'out') return;
    const t = setTimeout(() => {
      setPhase('idle');
      busy.current = false;
    }, SETTLE_MS);
    return () => clearTimeout(t);
  }, [phase]);

  useEffect(() => {
    document.documentElement.classList.toggle('reduced-motion', reduced);
  }, [reduced]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, []);

  return (
    <Ctx.Provider value={{ menuOpen, setMenuOpen, navigate, introDone, setIntroDone, reduced }}>
      {children}
      <div className={styles.curtain} data-phase={phase} aria-hidden>
        <span className={styles.mark}>
          <b>DESIGN</b> INFINITY
        </span>
      </div>
    </Ctx.Provider>
  );
}
