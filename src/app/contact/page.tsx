import type { Metadata } from 'next';
import { Suspense } from 'react';
import Reveal from '@/components/ui/Reveal';
import ContactForm from '@/components/contact/ContactForm';
import CareersSection from '@/components/careers/CareersSection';
import RoomCta from '@/components/cta/RoomCta';
import { SITE } from '@/data/site';
import styles from './contact.module.css';

export const metadata: Metadata = { title: 'Contact', description: 'Tell us about your space. A designer replies on WhatsApp within one working day.' };

export default function ContactPage() {
  return (
    <>
      <section className={styles.page}>
        <div className={styles.grid}>
          <Reveal className={styles.left}>
            <span className="eyebrow">Contact</span>
            <h1 className={styles.title}>Let’s design your space.</h1>
            <p className={styles.lede}>Share your layout or project scope below — a principal designer responds the same working day via WhatsApp or phone.</p>
            <dl className={styles.details}>
              <dt className="eyebrow">Studio</dt><dd>{SITE.address}</dd>
              <dt className="eyebrow">Phone</dt><dd><a href={SITE.phoneHref}>{SITE.phone}</a></dd>
              <dt className="eyebrow">Email</dt><dd><a href={`mailto:${SITE.email}`}>{SITE.email}</a></dd>
              <dt className="eyebrow">WhatsApp</dt><dd><a href={SITE.whatsappDefaultUrl} target="_blank" rel="noreferrer">Message the studio ↗</a></dd>
            </dl>
          </Reveal>
          <Reveal delay={150}>
            <Suspense fallback={null}>
              <ContactForm />
            </Suspense>
          </Reveal>
        </div>
      </section>
      <CareersSection />
      {/* Same 3D-room scroll section as Home, final CTA returns to the form. */}
      <RoomCta variant="contact" />
    </>
  );
}
