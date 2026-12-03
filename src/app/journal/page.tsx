import type { Metadata } from 'next';
import Reveal from '@/components/ui/Reveal';
import PostCard from '@/components/journal/PostCard';
import { POSTS } from '@/data/posts';
import styles from './journal.module.css';

export const metadata: Metadata = {
  title: 'Journal — Chennai Architecture & Interior Design Insights',
  description: 'Architecture, luxury villa planning, commercial office workspaces, hospitality interiors and climate-smart material guides across Chennai and South India.',
  keywords: ['interior designers Chennai', 'architects South India', 'luxury villa architecture Chennai', 'commercial turnkey interiors Tamil Nadu'],
};

export default function JournalPage() {
  const [latest, ...rest] = POSTS;
  return (
    <section className={styles.page}>
      <div className={styles.inner}>
        <Reveal className={styles.head}>
          <span className="eyebrow">Journal — Architecture & interiors</span>
          <h1 className="display">Notes from the studio</h1>
        </Reveal>
        <Reveal className={styles.feature}>
          <PostCard post={latest} featured />
        </Reveal>
        <div className={styles.grid}>
          {rest.map((p, k) => (
            <Reveal key={p.slug} delay={(k % 3) * 120}>
              <PostCard post={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
