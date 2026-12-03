import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import TLink from '@/components/site/TLink';
import Reveal from '@/components/ui/Reveal';
import Media from '@/components/ui/Media';
import { POSTS, getPost } from '@/data/posts';
import styles from '../journal.module.css';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  return post
    ? {
        title: post.title,
        description: post.lede,
        keywords: post.keywords,
        openGraph: { title: post.title, description: post.lede, images: [post.cover] },
      }
    : {};
}

export default async function PostPage({ params }: Params) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const next = POSTS[(POSTS.indexOf(post) + 1) % POSTS.length];

  return (
    <>
      <article className={styles.article}>
        <div className={styles.articleInner}>
          <Reveal className={styles.articleHead}>
            <TLink href="/journal" className="text-link">← Journal</TLink>
            <span className={styles.meta}>{post.category} · {post.date} · {post.readTime}</span>
            <h1 className={styles.title}>{post.title}</h1>
            <p className={styles.lede}>{post.lede}</p>
          </Reveal>
          <Reveal className={styles.cover}>
            <Media src={post.cover} alt={post.title} priority label="Article image to come" />
          </Reveal>
          <div className={styles.bodyGrid}>
            <Reveal className={styles.byline}>
              <span className="eyebrow">Written by</span>
              <span>Design Infinity studio</span>
            </Reveal>
            <div className={styles.body}>
              {post.body.map((para, i) => (
                <Reveal as="p" key={i}>{para}</Reveal>
              ))}
            </div>
          </div>
        </div>
      </article>

      <TLink href={`/journal/${next.slug}`} className={styles.next} data-cursor="next">
        <span className="eyebrow">Next article</span>
        <span className={styles.nextTitle}>{next.title}</span>
        <span className={styles.meta}>{next.category} · {next.readTime}</span>
      </TLink>
    </>
  );
}
