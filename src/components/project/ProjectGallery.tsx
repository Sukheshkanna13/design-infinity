'use client';
import { useEffect, useState } from 'react';
import Reveal from '@/components/ui/Reveal';
import Media from '@/components/ui/Media';
import type { Project } from '@/data/projects';
import styles from './ProjectGallery.module.css';

/** 02 Plan · 03 Renders · 04 Photographs (with lightbox for real photos). */
export default function ProjectGallery({ project }: { project: Project }) {
  const photos = [
    { src: project.cover, label: 'Hero photograph', ar: '16 / 9', span: 'full' },
    { src: project.gallery?.[0], label: 'Living room photograph', ar: '4 / 5', span: 'five' },
    { src: project.gallery?.[1], label: 'Detail photograph', ar: '4 / 3', span: 'seven', offset: 160 },
    { src: project.gallery?.[2], label: 'Bedroom photograph', ar: '4 / 3', span: 'seven' },
    { src: project.gallery?.[3], label: 'Evening view', ar: '4 / 5', span: 'five', offset: 120 },
  ];
  const real = photos.filter((x) => x.src) as { src: string }[];
  const [open, setOpen] = useState(-1);

  useEffect(() => {
    if (open < 0) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(-1);
      if (e.key === 'ArrowRight') setOpen((v) => (v + 1) % real.length);
      if (e.key === 'ArrowLeft') setOpen((v) => (v - 1 + real.length) % real.length);
    };
    addEventListener('keydown', onKey);
    window.__lenis?.stop();
    return () => { removeEventListener('keydown', onKey); window.__lenis?.start(); };
  }, [open, real.length]);

  return (
    <>
      <div className={styles.block}>
        <Reveal as="span" className="eyebrow">02 — The plan</Reveal>
        <Reveal className={styles.frame} style={{ aspectRatio: '16 / 9' }}>
          <Media src={project.plan} label="Furniture layout plan" />
        </Reveal>
      </div>

      <div className={styles.block}>
        <Reveal as="span" className="eyebrow">03 — Renders</Reveal>
        <div className={styles.renders}>
          {[0, 1].map((i) => (
            <Reveal key={i} delay={i * 150} className={styles.frame} style={{ aspectRatio: '4 / 5' }}>
              <Media src={project.renders?.[i]} label={i ? '3D render — detail' : '3D render — living'} />
            </Reveal>
          ))}
        </div>
      </div>

      <div className={styles.block}>
        <Reveal as="span" className="eyebrow">04 — Photographs</Reveal>
        <div className={styles.photos}>
          {photos.map((x, i) => {
            const ri = x.src ? real.findIndex((r) => r.src === x.src) : -1;
            return (
              <Reveal key={i} className={styles.photo} data-span={x.span} style={{ aspectRatio: x.ar, '--offset': `${x.offset ?? 0}px` } as React.CSSProperties}>
                {ri >= 0 ? (
                  <button type="button" className={styles.photoBtn} data-cursor="open" onClick={() => setOpen(ri)} aria-label={`Open ${x.label}`}>
                    <Media src={x.src} alt={`${project.name} — ${x.label}`} sizes="(max-width: 760px) 100vw, 60vw" />
                  </button>
                ) : (
                  <Media label={x.label} />
                )}
              </Reveal>
            );
          })}
        </div>
      </div>

      {open >= 0 && (
        <div className={styles.lightbox} role="dialog" aria-modal="true" aria-label="Photograph viewer">
          <div className={styles.lbImg} style={{ backgroundImage: `url("${real[open].src}")` }} />
          {real.length > 1 && (
            <>
              <button type="button" className={styles.lbPrev} data-cursor="prev" aria-label="Previous image" onClick={() => setOpen((v) => (v - 1 + real.length) % real.length)} />
              <button type="button" className={styles.lbNext} data-cursor="next" aria-label="Next image" onClick={() => setOpen((v) => (v + 1) % real.length)} />
            </>
          )}
          <button type="button" className={styles.lbClose} onClick={() => setOpen(-1)}>Close ✕</button>
          <span className={styles.lbCount}>{open + 1} / {real.length}</span>
        </div>
      )}
    </>
  );
}
