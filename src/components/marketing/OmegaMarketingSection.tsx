import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { COLLABORATIONS, OMEGA_MARKETING_SECTION_COPY } from '@/data/collaborations';
import { CollaborationCard } from './CollaborationCard';
import styles from './OmegaMarketingSection.module.css';

export function OmegaMarketingSection() {
  return (
    <section
      id="omega-marketing"
      className={styles.section}
      aria-labelledby="omega-marketing-title"
    >
      <Container>
        <Reveal>
          <div className={styles.headerBlock}>
            <span className={styles.eyebrow}>{OMEGA_MARKETING_SECTION_COPY.eyebrow}</span>
            <h2 id="omega-marketing-title" className={styles.heading}>
              {OMEGA_MARKETING_SECTION_COPY.heading}
            </h2>
            <p className={styles.subheading}>{OMEGA_MARKETING_SECTION_COPY.subheading}</p>
            <p className={styles.description}>{OMEGA_MARKETING_SECTION_COPY.description}</p>
          </div>

          <div className={styles.cardGrid}>
            {COLLABORATIONS.map((item) => (
              <CollaborationCard key={item.slug} item={item} />
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
