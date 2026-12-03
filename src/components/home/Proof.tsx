import Reveal from '@/components/ui/Reveal';
import CountUp from '@/components/ui/CountUp';
import Media from '@/components/ui/Media';
import { SITE } from '@/data/site';
import styles from './Proof.module.css';

export default function Proof() {
  return (
    <section className={styles.section} aria-label="The studio">
      <div className={styles.grid}>
        <div className={styles.left}>
          <Reveal className={styles.intro}>
            <span className="eyebrow eyebrow-rule">The studio — since 2014</span>
            <h2 className="h2">Real rooms. Real impact.</h2>
            <p className={styles.quote}>“{SITE.quote}”</p>
          </Reveal>
          <Reveal delay={150} className={styles.stats}>
            {SITE.stats.map((s) => (
              <div key={s.label} className={styles.stat}>
                <span className="eyebrow">{s.label}</span>
                <span className={styles.value}>
                  <CountUp to={s.value} decimals={s.decimals ?? 0} suffix={s.suffix ?? ''} delay={150} />
                </span>
                {s.note && <span className={styles.note}>{s.note}</span>}
              </div>
            ))}
          </Reveal>
          <Reveal delay={250} className={styles.founder}>
            <span className="eyebrow">{SITE.founder.role}</span>
            <span className={styles.founderName}>{SITE.founder.name}</span>
            <p className={styles.founderBio}>{SITE.founder.bio}</p>
          </Reveal>
        </div>
        <Reveal delay={200} className={styles.portraitWrap}>
          <span className={styles.corner} data-pos="tl" />
          <span className={styles.corner} data-pos="tr" />
          <span className={styles.corner} data-pos="bl" />
          <span className={styles.corner} data-pos="br" />
          <div className={styles.portrait}>
            <Media src={SITE.founder.photo} alt={SITE.founder.name} sizes="(max-width: 900px) 100vw, 45vw" label="Founder portrait to come" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
