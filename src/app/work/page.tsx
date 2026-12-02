import type { Metadata } from 'next';
import Reveal from '@/components/ui/Reveal';
import ProjectGrid from '@/components/home/ProjectGrid';
import { PROJECTS } from '@/data/projects';
import styles from './work.module.css';

export const metadata: Metadata = { title: 'Work', description: 'Villas, apartments, restaurants, offices, spas and hospitals by Design Infinity, Chennai.' };

export default function WorkPage() {
  return (
    <section className={styles.page}>
      <div className={styles.inner}>
        <Reveal className={styles.head}>
          <span className="eyebrow">Work — {PROJECTS.length} projects</span>
          <h1 className="display">Selected interiors</h1>
        </Reveal>
        <ProjectGrid variant="work" />
      </div>
    </section>
  );
}
