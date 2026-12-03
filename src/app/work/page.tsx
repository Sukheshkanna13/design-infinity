import type { Metadata } from 'next';
import Reveal from '@/components/ui/Reveal';
import ProjectGrid from '@/components/home/ProjectGrid';
import styles from './work.module.css';

export const metadata: Metadata = { title: 'Work', description: 'Villas, apartments, restaurants, offices, spas and hospitals designed across Chennai and South India by Design Infinity.' };

export default function WorkPage() {
  return (
    <section className={styles.page}>
      <div className={styles.inner}>
        <Reveal className={styles.head}>
          <span className="eyebrow">Work — Architecture & interiors</span>
          <h1 className="display">Selected projects</h1>
        </Reveal>
        <ProjectGrid variant="work" />
      </div>
    </section>
  );
}
