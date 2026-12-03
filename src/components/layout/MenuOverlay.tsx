'use client';
import { useState, type CSSProperties } from 'react';
import { usePathname } from 'next/navigation';
import { useSite } from '@/components/site/SiteProvider';
import TLink from '@/components/site/TLink';
import { RoomScene, PALETTES } from '@/components/cta/roomScene';
import { ArchScene } from '@/components/services/archScene';
import { InteriorScene } from '@/components/services/interiorScene';
import { useChennaiClock } from '@/lib/hooks';
import { NAV, SITE } from '@/data/site';
import styles from './MenuOverlay.module.css';

export default function MenuOverlay() {
  const { menuOpen } = useSite();
  const pathname = usePathname();
  const time = useChennaiClock();
  const [hov, setHov] = useState(0);

  return (
    <div
      id="site-menu"
      className={styles.menu}
      data-open={menuOpen || undefined}
      data-lenis-prevent
      aria-hidden={!menuOpen}
      inert={!menuOpen}
    >
      <div className={styles.scrollInner}>
        <div className={styles.metaBar}>
          <span className="eyebrow">{time ? `Chennai · ${time} IST` : 'Chennai Studio · IST'}</span>
          <span className="eyebrow">Architecture & Interior Design</span>
        </div>

        <div className={styles.grid}>
          <nav className={styles.nav} aria-label="Main">
            {NAV.map((n, i) => (
              <TLink
                key={n.href}
                href={n.href}
                className={styles.item}
                style={{ '--d': `${320 + i * 70}ms` } as CSSProperties}
                data-active={hov === i || undefined}
                aria-current={pathname === n.href ? 'page' : undefined}
                onMouseEnter={() => setHov(i)}
                onFocus={() => setHov(i)}
              >
                <span className={styles.num}>0{i + 1}</span>
                <span className={styles.word}>{n.label}</span>
              </TLink>
            ))}
          </nav>

          {/* Static architectural 3D scene switcher — no scroll animation */}
          <div className={styles.preview} aria-hidden>
            {menuOpen && (
              <>
                <div className={styles.model} data-on={NAV[hov]?.scene === 'room' || undefined}>
                  <RoomScene p={0.94} pal={PALETTES[0]} sc={0.48} />
                </div>
                <div className={styles.model} data-on={NAV[hov]?.scene === 'interior' || undefined}>
                  <InteriorScene p={0.94} sc={0.48} />
                </div>
                <div className={styles.model} data-on={NAV[hov]?.scene === 'arch' || undefined}>
                  <ArchScene p={0.96} sc={0.48} />
                </div>
              </>
            )}
          </div>
        </div>

        <div className={styles.foot}>
          <span>{SITE.address}</span>
          <div className={styles.links}>
            <a href={SITE.phoneHref}>{SITE.phone}</a>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <a href={SITE.whatsappDefaultUrl} target="_blank" rel="noreferrer">WhatsApp ↗</a>
          </div>
        </div>
      </div>
    </div>
  );
}
