import type { Metadata } from 'next';
import Reveal from '@/components/ui/Reveal';
import PostCard from '@/components/journal/PostCard';
import { POSTS } from '@/data/posts';
import styles from './journal.module.css';

export const metadata: Metadata = { title: 'Journal', description: 'Notes from the Design Infinity studio on materials, planning, light and colour.' };

export default function JournalPage() {
  const [latest, ...rest] = POSTS;
  return (
    <section className={styles.page}>
      <div className={styles.inner}>
        <Reveal className={styles.head}>
          <span className="eyebrow">Journal — {POSTS.length} articles</span>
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
