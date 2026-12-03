import HeroCarousel from '@/components/home/HeroCarousel';
import AcrossRooms from '@/components/home/AcrossRooms';
import Proof from '@/components/home/Proof';
import ClientMarquee from '@/components/home/ClientMarquee';
import Services from '@/components/services/Services';
import ProjectGrid from '@/components/home/ProjectGrid';
import Reviews from '@/components/home/Reviews';
import JournalTeaser from '@/components/journal/JournalTeaser';
import CareersSection from '@/components/careers/CareersSection';
import RoomCta from '@/components/cta/RoomCta';
import styles from './page.module.css';

export default function HomePage() {
  return (
    <>
      <HeroCarousel />
      <AcrossRooms />
      <Proof />
      <ClientMarquee />
      <Services />
      <section className={styles.index} aria-label="More projects">
        <div className={styles.indexInner}>
          <ProjectGrid variant="home" limit={8} />
        </div>
      </section>
      <Reviews />
      <JournalTeaser />
      <CareersSection />
      <RoomCta />
    </>
  );
}
