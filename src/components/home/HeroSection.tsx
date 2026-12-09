import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/Button';
import { withBasePath } from '@/lib/site-config';
import styles from './HeroSection.module.css';

const MARQUEE_ITEMS = [
  '21 Cocktail Syrups',
  '750 ml Professional Pack',
  'Bar Consultancy',
  'Bar Setup & Design',
  'Event Bartending',
  'Omega Academy',
];

export function HeroSection() {
  return (
    <div className={styles.heroWrap}>
      <section className={styles.hero} aria-labelledby="home-hero-title">
        <Image
          src={withBasePath('/images/editorial/dbb-7.webp')}
          alt="Smoked amber cocktail presented over clear ice in dark bar lighting"
          width={1600}
          height={2400}
          className={styles.bgImage}
          sizes="100vw"
          priority
        />
        <div className={styles.scrim} aria-hidden="true" />

        <Container className={styles.inner}>
          <div className={styles.content}>
            <h1 id="home-hero-title" className={styles.title}>
              Crafted Syrups.
              <br />
              Elevated Bars.
            </h1>

            <p className={styles.sub}>
              Omega Cocktails unites a 21-flavour cocktail syrup collection with full-spectrum bar
              consultancy, bar setup, event bartending, and academy training from Bengaluru.
            </p>

            <div className={styles.actions}>
              <ButtonLink href="/products" variant="primary">
                Explore 21 Syrups →
              </ButtonLink>
              <ButtonLink href="/services" variant="outlineOnDark">
                Bar Consultancy &amp; Services →
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      <div className={styles.marqueeBar} aria-label="Omega Cocktails highlights">
        <div className={styles.marqueeTrack}>
          <div className={styles.marqueeGroup}>
            {MARQUEE_ITEMS.map((item) => (
              <span key={`a-${item}`}>
                <span className={styles.marqueeDot} aria-hidden="true">
                  •{' '}
                </span>
                {item}
              </span>
            ))}
          </div>
          <div className={`${styles.marqueeGroup} ${styles.marqueeDuplicate}`} aria-hidden="true">
            {MARQUEE_ITEMS.map((item) => (
              <span key={`b-${item}`}>
                <span className={styles.marqueeDot}>• </span>
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
