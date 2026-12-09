import type { Metadata } from 'next';
import Link from 'next/link';
import { BreadcrumbsBar } from '@/components/ui/BreadcrumbsBar';
import { Container } from '@/components/ui/Container';
import { buildBreadcrumbJsonLd, buildPageMetadata, type BreadcrumbItem } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';
import styles from '@/components/legal/LegalPage.module.css';

const BREADCRUMBS: readonly BreadcrumbItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Privacy Policy' },
];

export const metadata: Metadata = buildPageMetadata({
  title: 'Privacy Policy',
  description: `Privacy Policy for ${SITE_CONFIG.brandName} (${SITE_CONFIG.headquarters}).`,
  path: '/privacy-policy',
});

export default function PrivacyPolicyPage() {
  const breadcrumbSchema = buildBreadcrumbJsonLd(BREADCRUMBS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <BreadcrumbsBar items={BREADCRUMBS} />

      <section className={styles.pageHero}>
        <Container narrow>
          <span className={styles.eyebrow}>Legal</span>
          <h1 className={styles.title}>Privacy Policy</h1>
          <p className={styles.meta}>
            Last Updated: <span className={styles.placeholder}>[PLACEHOLDER: Effective Date]</span>
          </p>
        </Container>
      </section>

      <section className={styles.documentSection}>
        <Container narrow>
          <div className={styles.noticeBanner} role="note">
            <p className={styles.noticeTitle}>Pending Legal Review</p>
            <p className={styles.noticeText}>
              This document contains structured placeholders where verified business details, data
              handling practices, and legal counsel approval are required before publication.
            </p>
          </div>

          <div className={styles.document}>
            <section className={styles.section} aria-labelledby="pp-overview">
              <h2 id="pp-overview" className={styles.sectionHeading}>
                1. Overview &amp; Data Controller
              </h2>
              <p className={styles.paragraph}>
                This Privacy Policy describes how {SITE_CONFIG.brandName}, based in{' '}
                {SITE_CONFIG.headquarters}, handles information collected through{' '}
                <Link href="/" className={styles.inlineLink}>
                  {SITE_CONFIG.siteUrl}
                </Link>
                .
              </p>
              <p className={styles.paragraph}>
                Registered Entity Name:{' '}
                <span className={styles.placeholder}>[PLACEHOLDER: Legal Entity Name]</span>
                <br />
                Registered Street Address:{' '}
                <span className={styles.placeholder}>[PLACEHOLDER: Confirmed Street Address]</span>
                <br />
                Privacy Contact:{' '}
                <a href={`mailto:${SITE_CONFIG.contactEmail}`} className={styles.inlineLink}>
                  {SITE_CONFIG.contactEmail}
                </a>
              </p>
            </section>

            <section className={styles.section} aria-labelledby="pp-collection">
              <h2 id="pp-collection" className={styles.sectionHeading}>
                2. Information We Collect
              </h2>
              <p className={styles.paragraph}>
                <span className={styles.placeholder}>
                  [PLACEHOLDER: Specify exact personal data collected via the contact form, email
                  enquiries, or other channels, and whether any server-side storage is used.]
                </span>
              </p>
              <ul className={styles.list}>
                <li className={styles.listItem}>
                  <span className={styles.placeholder}>
                    [PLACEHOLDER: Contact details submitted voluntarily (e.g., name, email, phone,
                    enquiry details)]
                  </span>
                </li>
                <li className={styles.listItem}>
                  <span className={styles.placeholder}>
                    [PLACEHOLDER: Technical or server log data, if applicable]
                  </span>
                </li>
              </ul>
            </section>

            <section className={styles.section} aria-labelledby="pp-use">
              <h2 id="pp-use" className={styles.sectionHeading}>
                3. How Information Is Used
              </h2>
              <p className={styles.paragraph}>
                <span className={styles.placeholder}>
                  [PLACEHOLDER: Specify the exact purposes for processing enquiry data, such as
                  responding to product, hospitality service, or academy requests.]
                </span>
              </p>
            </section>

            <section className={styles.section} aria-labelledby="pp-cookies">
              <h2 id="pp-cookies" className={styles.sectionHeading}>
                4. Cookies &amp; Analytics
              </h2>
              <p className={styles.paragraph}>
                <span className={styles.placeholder}>
                  [PLACEHOLDER: Confirm whether any cookies, analytics tools, or third-party scripts
                  are active on the website and how users can manage preferences.]
                </span>
              </p>
            </section>

            <section className={styles.section} aria-labelledby="pp-sharing">
              <h2 id="pp-sharing" className={styles.sectionHeading}>
                5. Data Sharing &amp; Retention
              </h2>
              <p className={styles.paragraph}>
                <span className={styles.placeholder}>
                  [PLACEHOLDER: Specify third-party service providers, if any, and the retention
                  period for enquiry records.]
                </span>
              </p>
            </section>

            <section className={styles.section} aria-labelledby="pp-rights">
              <h2 id="pp-rights" className={styles.sectionHeading}>
                6. Your Rights &amp; Contact
              </h2>
              <p className={styles.paragraph}>
                <span className={styles.placeholder}>
                  [PLACEHOLDER: Specify applicable user rights under Indian law (including the
                  Digital Personal Data Protection Act, if applicable) and how to submit requests.]
                </span>
              </p>
              <p className={styles.paragraph}>
                For privacy-related questions, contact{' '}
                <a href={`mailto:${SITE_CONFIG.contactEmail}`} className={styles.inlineLink}>
                  {SITE_CONFIG.contactEmail}
                </a>
                .
              </p>
            </section>
          </div>
        </Container>
      </section>
    </>
  );
}
