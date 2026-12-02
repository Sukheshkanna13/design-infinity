import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import TLink from '@/components/site/TLink';
import Reveal from '@/components/ui/Reveal';
import Media from '@/components/ui/Media';
import ProjectGallery from '@/components/project/ProjectGallery';
import { PROJECTS, getProject, projectDetails, projectNumber } from '@/data/projects';
import styles from './project.module.css';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return { title: p.name, description: `${p.brief} ${p.type} project in ${p.city} by Design Infinity.`, openGraph: p.cover ? { images: [p.cover] } : undefined };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const d = projectDetails(p);
  const next = PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length];
  const facts = [['Location', p.city], ['Typology', p.type], ['Scope', p.size ?? d.scope], ['Status', p.stage === 'Completed' ? 'Completed' : 'Design & visualisation']];

  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroImg}><Media src={p.cover} alt={p.name} priority label="Hero photograph to come" /></div>
        <div className={styles.heroShade} />
        <TLink href="/work" className={`text-link ${styles.back}`}>← All work</TLink>
        <div className={styles.heroText}>
          <div className={styles.heroTitle}>
            <span className={styles.kicker}>Project {projectNumber(p)} / {PROJECTS.length} — {p.type}</span>
            <h1>{p.name}</h1>
          </div>
          <span className={styles.kicker}>{p.city}</span>
        </div>
      </section>

      <section className={styles.story}>
        <div className={styles.storyInner}>
          <Reveal className={styles.facts}>
            {facts.map(([k, v]) => (
              <div key={k} className={styles.fact}><span className="eyebrow">{k}</span><span>{v}</span></div>
            ))}
          </Reveal>

          <Reveal className={styles.brief}>
            <span className="eyebrow">01 — The brief</span>
            <div className={styles.briefText}>
              <p className={styles.briefLead}>{d.brief}</p>
              <p className={styles.briefBody}>{d.approach}</p>
              <ul className={styles.highlights}>
                {p.highlights.map((h) => <li key={h}>{h}</li>)}
              </ul>
            </div>
          </Reveal>

          <ProjectGallery project={p} />

          <Reveal className={styles.quote}>
            <span className="eyebrow">Studio note</span>
            <blockquote>{d.note}</blockquote>
            <span className="eyebrow">Design Infinity — {p.city}</span>
            <TLink href={`/contact?ref=${p.slug}`} className="btn btn-solid">Start a project like this <span>→</span></TLink>
          </Reveal>
        </div>
      </section>

      <TLink href={`/work/${next.slug}`} className={styles.next} data-cursor="next">
        <span className={styles.nextImg}><Media src={next.cover} alt="" /></span>
        <span className={styles.nextText}>
          <span className="eyebrow" style={{ color: 'var(--ink)' }}>Next project</span>
          <span className={styles.nextName}>{next.name}</span>
          <span className={styles.kicker}>{next.city} · {next.type}</span>
        </span>
      </TLink>
    </>
  );
}
