import { Container } from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { PRIMARY_CTA, SITE_CONFIG } from '@/lib/site-config';
import styles from './PresenceCtaSection.module.css';

export function PresenceCtaSection() {
  return (
    <section
      id="contact-cta"
      className={styles.section}
      aria-labelledby="bengaluru-presence-title"
    >
      <Container>
        <Reveal>
          <div className={styles.inner}>
          <h2 id="bengaluru-presence-title" className={styles.heading}>
            Bengaluru &amp; Across India
          </h2>

          <p className={styles.sub}>
            Official headquarters in {SITE_CONFIG.headquarters} — connect with Omega Cocktails for
            21-flavour syrup enquiries, bar consultancy, event bartending, or academy programmes.
          </p>

          <div className={styles.actions}>
            <ButtonLink href={PRIMARY_CTA.href} variant="amber">
              {PRIMARY_CTA.label} →
            </ButtonLink>
            <ButtonLink href="/contact" variant="outlineOnDark">
              Send an Enquiry →
            </ButtonLink>
          </div>

          <div className={styles.metaRow}>
            <span>{SITE_CONFIG.headquarters}</span>
            <span>·</span>
            <a href={`mailto:${SITE_CONFIG.contactEmail}`} className={styles.metaLink}>
              {SITE_CONFIG.contactEmail}
            </a>
          </div>
        </div>
        </Reveal>
      </Container>
    </section>
  );
}
