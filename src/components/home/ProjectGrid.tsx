'use client';
import { useRef, useState } from 'react';
import TLink from '@/components/site/TLink';
import Reveal from '@/components/ui/Reveal';
import Media from '@/components/ui/Media';
import { useSite } from '@/components/site/SiteProvider';
import { FILTERS, PROJECTS, projectNumber, type Filter, type Project } from '@/data/projects';
import { useFrame } from '@/lib/hooks';
import styles from './ProjectGrid.module.css';

type Props = {
  /** 'home' = 8 tiles + "view all"; 'work' = full index with Grid/Index toggle. */
  variant?: 'home' | 'work';
  limit?: number;
  /** Gallery hover: monochrome → colour (default) or always colour. */
  mono?: boolean;
};

export default function ProjectGrid({ variant = 'home', limit, mono = true }: Props) {
  const [filter, setFilter] = useState<Filter>('All');
  const [view, setView] = useState<'grid' | 'index'>('grid');
  const list = PROJECTS.filter((p) => filter === 'All' || p.type === filter);
  const shown = limit ? list.slice(0, limit) : list;

  const filters = (
    <div className={styles.filters} role="tablist" aria-label="Filter projects">
      {FILTERS.map((f) => (
        <button key={f} type="button" role="tab" aria-selected={filter === f} className={styles.filter} data-on={filter === f || undefined} onClick={() => setFilter(f)}>
          {f.toLowerCase()}
        </button>
      ))}
    </div>
  );

  return (
    <div className={styles.wrap}>
      {variant === 'home' ? (
        <>
          <Reveal className={styles.headRow}>
            <span className="eyebrow">Index — {PROJECTS.length} projects</span>
            <span className={styles.rule} />
            <TLink href="/work" className="text-link">View all ↗</TLink>
          </Reveal>
          <Reveal delay={100}>{filters}</Reveal>
        </>
      ) : (
        <Reveal delay={120} className={styles.toolbar}>
          {filters}
          <div className={styles.toggle}>
            {(['grid', 'index'] as const).map((v) => (
              <button key={v} type="button" data-on={view === v || undefined} onClick={() => setView(v)}>{v}</button>
            ))}
          </div>
        </Reveal>
      )}

      {view === 'grid' ? (
        <div className={styles.grid} data-mono={mono || undefined}>
          {shown.map((p, k) => (
            <Reveal key={filter + p.slug} delay={(k % 4) * 80}>
              <Tile p={p} />
            </Reveal>
          ))}
        </div>
      ) : (
        <IndexList list={shown} />
      )}

      {variant === 'home' && (
        <Reveal className={styles.more}>
          <TLink href="/work" className="btn btn-ghost">Explore all {PROJECTS.length} projects <span>→</span></TLink>
        </Reveal>
      )}
    </div>
  );
}

function Tile({ p }: { p: Project }) {
  return (
    <TLink href={`/work/${p.slug}`} className={styles.tile} data-cursor="view">
      <span className={styles.tileImg}><Media src={p.cover} alt={p.name} sizes="(max-width: 700px) 100vw, 33vw" label={p.name} /></span>
      <span className={styles.tileShade} />
      <span className={styles.tileArrow} aria-hidden>↗</span>
      <span className={styles.tileText}>
        <span className={styles.tileCat}>{p.sector} · {p.type}</span>
        <span className={styles.tileName}>{p.name}</span>
      </span>
    </TLink>
  );
}

function IndexList({ list }: { list: Project[] }) {
  const { reduced } = useSite();
  const [hov, setHov] = useState<Project | null>(null);
  const preview = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0, tx: 0, ty: 0 });

  useFrame(() => {
    const el = preview.current;
    if (!el) return;
    const p = pos.current, k = reduced ? 1 : 0.12;
    p.x += (p.tx - p.x) * k;
    p.y += (p.ty - p.y) * k;
    el.style.transform = `translate3d(${Math.min(p.x + 32, innerWidth - 340)}px,${p.y - 120}px,0)`;
  });

  return (
    <div className={styles.rows} onMouseMove={(e) => { pos.current.tx = e.clientX; pos.current.ty = e.clientY; }} onMouseLeave={() => setHov(null)}>
      {list.map((p) => (
        <TLink key={p.slug} href={`/work/${p.slug}`} className={styles.row} data-cursor="view" onMouseEnter={() => setHov(p)}>
          <span className={styles.rowNum}>{projectNumber(p)}</span>
          <span className={styles.rowName}>{p.name}</span>
          <span className={styles.rowCity}>{p.city}</span>
          <span className={styles.rowType}>{p.type}</span>
          <span className={styles.rowArrow} aria-hidden>↗</span>
        </TLink>
      ))}
      <div ref={preview} className={styles.preview} data-on={hov ? true : undefined} aria-hidden>
        {hov && <Media src={hov.cover} sizes="320px" />}
      </div>
    </div>
  );
}
