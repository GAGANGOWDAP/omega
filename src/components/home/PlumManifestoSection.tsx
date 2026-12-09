import { Container } from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { BRAND_PRINCIPLES } from '@/data/academy';
import styles from './PlumManifestoSection.module.css';

export function PlumManifestoSection() {
  return (
    <section id="brand-story" className={styles.section} aria-labelledby="plum-manifesto-title">
      <Container>
        <Reveal>
        <div className={styles.ringStage}>
          <svg
            viewBox="0 0 420 420"
            className={styles.ringSvg}
            aria-hidden="true"
          >
            <defs>
              <path
                id="omega-manifesto-circle"
                d="M 210, 210 m -158, 0 a 158,158 0 1,1 316,0 a 158,158 0 1,1 -316,0"
              />
            </defs>
            <circle
              cx="210"
              cy="210"
              r="192"
              fill="none"
              stroke="rgba(246, 190, 0, 0.28)"
              strokeWidth="1.5"
              strokeDasharray="4 10"
            />
            <text className={styles.ringText}>
              <textPath href="#omega-manifesto-circle" startOffset="2%">
                21 ARTISAN SYRUPS • 750 ML PACK • BAR CONSULTANCY • BENGALURU •
              </textPath>
            </text>
          </svg>

          <div className={styles.centerLockup}>
            <h2 id="plum-manifesto-title" className={styles.centerTitle}>
              Craft &amp; Bar
              <br />
              Hospitality
            </h2>
            <p className={styles.centerSub}>
              Small-batch syrup formulation paired with real-world bar design and training.
            </p>
          </div>
        </div>

        <div className={styles.principlesGrid}>
          {BRAND_PRINCIPLES.map((item) => (
            <div key={item.number} className={styles.principleCard}>
              <span className={styles.principleNum}>{item.number}</span>
              <h3 className={styles.principleTitle}>{item.title}</h3>
              <p className={styles.principleDesc}>{item.desc}</p>
            </div>
          ))}
        </div>

        <div className={styles.ctaWrap}>
          <ButtonLink href="/faq" variant="amber">
            Explore FAQ &amp; Craft Ethos →
          </ButtonLink>
        </div>
        </Reveal>
      </Container>
    </section>
  );
}
