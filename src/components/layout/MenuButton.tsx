'use client';
import { useSite } from '@/components/site/SiteProvider';
import styles from './MenuButton.module.css';

/**
 * Pill button: rolling Menu/Close label (fixed width, no layout jump)
 * + solid circular icon whose two lines morph into an X.
 */
export default function MenuButton() {
  const { menuOpen, setMenuOpen } = useSite();
  return (
    <button
      type="button"
      className={styles.btn}
      data-open={menuOpen || undefined}
      aria-expanded={menuOpen}
      aria-controls="site-menu"
      aria-label={menuOpen ? 'Close menu' : 'Open menu'}
      onClick={() => setMenuOpen((v) => !v)}
    >
      <span className={styles.label} aria-hidden>
        <span className={styles.roll}>
          <span>Menu</span>
          <span>Close</span>
        </span>
      </span>
      <span className={styles.icon} aria-hidden>
        <span className={styles.l1} />
        <span className={styles.l2} />
      </span>
    </button>
  );
}
