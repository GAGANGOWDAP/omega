import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { EDITORIAL_PHOTOS } from '@/lib/assets';
import styles from './VisualShowcaseSection.module.css';

const SHOWCASE_IDS = ['dbb-1', 'dbb-11', 'dbb-10', 'dbb-16'] as const;

export function VisualShowcaseSection() {
  const photos = SHOWCASE_IDS.map((id) => EDITORIAL_PHOTOS.find((p) => p.id === id)).filter(
    (item): item is NonNullable<typeof item> => Boolean(item)
  );

  return (
    <section
      id="visual-showcase"
      className={styles.section}
      aria-labelledby="visual-showcase-title"
    >
      <Container>
        <Reveal>
          <div className={styles.headerRow}>
          <div>
            <h2 id="visual-showcase-title" className={styles.heading}>
              Behind the Bar
            </h2>
            <p className={styles.sub}>
              Genuine Omega Cocktails craft photography across pours, garnishes, and serves.
            </p>
          </div>
          <ButtonLink href="/services" variant="dark">
            Explore Services →
          </ButtonLink>
        </div>

        <div className={styles.galleryGrid}>
          {photos.map((photo) => (
            <figure key={photo.id} className={styles.tile}>
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                className={styles.tileImg}
                sizes="(max-width: 1024px) 46vw, 23vw"
              />
            </figure>
          ))}
        </div>
        </Reveal>
      </Container>
    </section>
  );
}
