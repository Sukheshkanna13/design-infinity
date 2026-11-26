import TLink from '@/components/site/TLink';
import Reveal from '@/components/ui/Reveal';
import PostCard from './PostCard';
import { POSTS } from '@/data/posts';
import styles from './JournalTeaser.module.css';

export default function JournalTeaser() {
  return (
    <section className={styles.section} aria-label="Journal">
      <div className={styles.inner}>
        <Reveal className={styles.head}>
          <div className={styles.title}>
            <span className="eyebrow eyebrow-rule">Journal</span>
            <h2 className="h2">Notes from the studio</h2>
          </div>
          <TLink href="/journal" className="btn btn-ghost">All articles <span>→</span></TLink>
        </Reveal>
        <div className={styles.grid}>
          {POSTS.slice(0, 3).map((p, k) => (
            <Reveal key={p.slug} delay={k * 120}>
              <PostCard post={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
