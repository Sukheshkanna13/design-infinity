'use client';
import { useRef, useState } from 'react';
import Reveal from '@/components/ui/Reveal';
import { useSite } from '@/components/site/SiteProvider';
import { REVIEWS } from '@/data/reviews';
import { SITE } from '@/data/site';
import { useFrame } from '@/lib/hooks';
import { pad2 } from '@/lib/motion';
import styles from './Reviews.module.css';

const REVIEW_MS = 7000;

export default function Reviews() {
  const { menuOpen } = useSite();
  const [index, setIndex] = useState(0);
  const elapsed = useRef(0);
  const bar = useRef<HTMLDivElement>(null);

  useFrame((dt) => {
    if (!menuOpen && !document.hidden) {
      elapsed.current += dt;
      if (elapsed.current >= REVIEW_MS) {
        elapsed.current = 0;
        setIndex((v) => (v + 1) % REVIEWS.length);
      }
    }
    if (bar.current) bar.current.style.transform = `scaleX(${elapsed.current / REVIEW_MS})`;
  });

  return (
    <section className={styles.section} aria-label="Client reviews">
      <div className={styles.inner}>
        <Reveal className={styles.head}>
          <span className="eyebrow eyebrow-rule">Client words</span>
          <a href={SITE.google} target="_blank" rel="noreferrer" className={styles.rating}>
            <span className={styles.score}>{SITE.rating}</span>
            <span className={styles.stars} aria-hidden>★★★★★</span>
            Google · {SITE.reviewCount} reviews ↗
          </a>
        </Reveal>
        <Reveal delay={120} className={styles.stack}>
          {REVIEWS.map((r, i) => (
            <figure key={i} className={styles.review} data-state={i === index ? 'on' : i < index ? 'past' : 'next'} aria-hidden={i !== index}>
              <blockquote>“{r.quote}”</blockquote>
              <figcaption className="eyebrow">{r.author} — {r.place}</figcaption>
            </figure>
          ))}
        </Reveal>
        <Reveal className={styles.controls}>
          <div className={styles.nums}>
            {REVIEWS.map((_, i) => (
              <button key={i} type="button" data-on={i === index || undefined} aria-label={`Review ${i + 1}`} onClick={() => { elapsed.current = 0; setIndex(i); }}>{pad2(i + 1)}</button>
            ))}
          </div>
          <div className={styles.track}><div ref={bar} className={styles.bar} /></div>
        </Reveal>
      </div>
    </section>
  );
}
