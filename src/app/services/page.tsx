import type { Metadata } from 'next';
import Reveal from '@/components/ui/Reveal';
import Services from '@/components/services/Services';
import styles from './services.module.css';

export const metadata: Metadata = { title: 'Services', description: 'Architecture and interior design by Design Infinity, Chennai. From the site plan to the last lamp.' };

export default function ServicesPage() {
  return (
    <>
      <section className={styles.intro}>
        <Reveal className={styles.inner}>
          <span className="eyebrow eyebrow-rule">Services — two disciplines</span>
          <h1 className="display">Architecture and interiors</h1>
          <div className={styles.row}>
            <p>One studio, from the site plan to the last lamp. Scroll to watch a project take shape: first the building, then the room inside it.</p>
            <span className="eyebrow">Scroll ↓</span>
          </div>
        </Reveal>
      </section>
      <Services />
    </>
  );
}
