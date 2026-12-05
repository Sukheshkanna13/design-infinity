'use client';
import TLink from '@/components/site/TLink';
import { SITE } from '@/data/site';
import { scrollToY } from '@/lib/scroll';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.cta}>
          <span className={styles.ask}>Visit our Chennai studio or write to begin.</span>
          <TLink href="/contact" className="btn btn-ghost">Start a project <span>→</span></TLink>
        </div>
        <div className={styles.col}>
          <span className={styles.head}>Studio</span>
          <span>{SITE.address}</span>
        </div>
        <div className={styles.col}>
          <span className={styles.head}>Contact</span>
          <a href={SITE.phoneHref}>{SITE.phone}</a>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <a href={SITE.whatsappDefaultUrl} target="_blank" rel="noreferrer">WhatsApp ↗</a>
          <TLink href="/contact#careers">Careers ↗</TLink>
        </div>
      </div>
      <div className={styles.word} aria-hidden><b>DESIGN</b><span>INFINITY</span></div>
      <div className={styles.legal}>
        <span>© {new Date().getFullYear()} Design Infinity. Chennai, India.</span>
        <button type="button" className="text-link" onClick={() => scrollToY(0)}>Back to top ↑</button>
      </div>
    </footer>
  );
}
