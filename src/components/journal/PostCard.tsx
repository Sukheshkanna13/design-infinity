import TLink from '@/components/site/TLink';
import Media from '@/components/ui/Media';
import type { Post } from '@/data/posts';
import styles from './PostCard.module.css';

export default function PostCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  return (
    <TLink href={`/journal/${post.slug}`} className={featured ? styles.feature : styles.card} data-cursor="view">
      <span className={styles.media}>
        <span className={styles.mediaInner}>
          <Media src={post.cover} alt={post.title} sizes={featured ? '(max-width: 900px) 100vw, 50vw' : '(max-width: 700px) 100vw, 33vw'} label="Article image to come" />
        </span>
      </span>
      <span className={styles.body}>
        {featured ? (
          <span className={styles.meta}>Latest · {post.category} · {post.date}</span>
        ) : (
          <span className={styles.metaRow}><span>{post.category}</span><span>{post.date}</span></span>
        )}
        <span className={featured ? styles.featureTitle : styles.title}>{post.title}</span>
        {featured && <span className={styles.lede}>{post.lede}</span>}
        <span className={styles.read}><span className={styles.readLine} />Read · {post.readTime}</span>
      </span>
    </TLink>
  );
}
