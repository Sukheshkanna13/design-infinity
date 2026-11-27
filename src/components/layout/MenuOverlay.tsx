'use client';
import { useState, type CSSProperties } from 'react';
import { usePathname } from 'next/navigation';
import { useSite } from '@/components/site/SiteProvider';
import TLink from '@/components/site/TLink';
import Media from '@/components/ui/Media';
import { NAV, SITE } from '@/data/site';
import { getProject } from '@/data/projects';
import styles from './MenuOverlay.module.css';

export default function MenuOverlay() {
  const { menuOpen } = useSite();
  const pathname = usePathname();
  const [hov, setHov] = useState(0);

  return (
    <div id="site-menu" className={styles.menu} data-open={menuOpen || undefined} aria-hidden={!menuOpen} inert={!menuOpen}>
      <div className={styles.grid}>
        <nav className={styles.nav} aria-label="Main">
          {NAV.map((n, i) => (
            <TLink
              key={n.href}
              href={n.href}
              className={styles.item}
              style={{ '--d': `${380 + i * 90}ms` } as CSSProperties}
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
        <div className={styles.preview} aria-hidden>
          {NAV.map((n, i) => (
            <div key={n.href} className={styles.img} data-on={hov === i || undefined}>
              <Media src={getProject(n.image)?.cover} sizes="40vw" />
            </div>
          ))}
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
  );
}
