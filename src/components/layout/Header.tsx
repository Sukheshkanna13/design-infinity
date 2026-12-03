'use client';
import TLink from '@/components/site/TLink';
import MenuButton from './MenuButton';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <span className={styles.spacer} aria-hidden />
      <TLink href="/" className={styles.logo} aria-label="Design Infinity home">
        <b>DESIGN</b>
        <span>INFINITY</span>
      </TLink>
      <div className={styles.right}>
        <TLink href="/contact" className={styles.cta}>
          <span className={styles.ctaLong}>Start a project</span>
          <span className={styles.ctaShort}>Enquire</span>
          <span aria-hidden>→</span>
        </TLink>
        <MenuButton />
      </div>
    </header>
  );
}
