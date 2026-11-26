'use client';
import TLink from '@/components/site/TLink';
import { useChennaiClock } from '@/lib/hooks';
import MenuButton from './MenuButton';
import styles from './Header.module.css';

export default function Header() {
  const time = useChennaiClock();
  return (
    <header className={styles.header}>
      <div className={styles.clock}>{time && `Chennai ${time} IST`}</div>
      <TLink href="/" className={styles.logo} aria-label="Design Infinity home">
        <b>DESIGN</b>
        <span>INFINITY</span>
      </TLink>
      <div className={styles.right}>
        <MenuButton />
      </div>
    </header>
  );
}
