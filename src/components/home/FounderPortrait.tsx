'use client';
import { useRef, useState } from 'react';
import Media from '@/components/ui/Media';
import styles from './Proof.module.css';

type Props = {
  src?: string;
  name: string;
};

/**
 * Founder portrait rendered in high-contrast B&W by default with an interactive
 * pointer colour-reveal lens and hover colour transition matching AcrossRooms.
 */
export default function FounderPortrait({ src, name }: Props) {
  const frame = useRef<HTMLDivElement>(null);
  const lens = useRef<HTMLDivElement>(null);
  const [tapped, setTapped] = useState(false);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const node = frame.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    node.style.setProperty('--my', `${e.clientY - rect.top}px`);
    if (lens.current) lens.current.dataset.hot = 'true';
  };

  const onLeave = () => {
    if (lens.current) delete lens.current.dataset.hot;
  };

  return (
    <div
      ref={frame}
      className={styles.portrait}
      data-cursor="open"
      data-color={tapped || undefined}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={() => setTapped((v) => !v)}
    >
      <div className={`${styles.portraitLayer} ${styles.portraitMono}`}>
        <Media src={src} alt={name} sizes="(max-width: 900px) 100vw, 45vw" label="Founder portrait to come" />
      </div>
      <div ref={lens} className={`${styles.portraitLayer} ${styles.portraitLens}`} aria-hidden>
        <Media src={src} alt="" sizes="(max-width: 900px) 100vw, 45vw" label="Founder portrait to come" />
      </div>
    </div>
  );
}
