import type { Metadata } from 'next';
import Link from 'next/link';
import { BreadcrumbsBar } from '@/components/ui/BreadcrumbsBar';
import { Container } from '@/components/ui/Container';
import { buildBreadcrumbJsonLd, buildPageMetadata, type BreadcrumbItem } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';
import styles from '@/components/legal/LegalPage.module.css';

const BREADCRUMBS: readonly BreadcrumbItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Terms & Conditions' },
];

export const metadata: Metadata = buildPageMetadata({
  title: 'Terms & Conditions',
  description: `Terms and Conditions for ${SITE_CONFIG.brandName} (${SITE_CONFIG.headquarters}).`,
  path: '/terms-and-conditions',
});

export default function TermsAndConditionsPage() {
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
          <h1 className={styles.title}>Terms &amp; Conditions</h1>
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
              This document contains structured placeholders where verified commercial terms,
              payment/cancellation policies, and legal counsel approval are required before
              publication.
            </p>
          </div>

          <div className={styles.document}>
            <section className={styles.section} aria-labelledby="tc-acceptance">
              <h2 id="tc-acceptance" className={styles.sectionHeading}>
                1. Acceptance of Terms
              </h2>
              <p className={styles.paragraph}>
                These Terms &amp; Conditions govern your use of{' '}
                <Link href="/" className={styles.inlineLink}>
                  {SITE_CONFIG.siteUrl}
                </Link>{' '}
                operated by {SITE_CONFIG.brandName} ({SITE_CONFIG.headquarters}).
              </p>
              <p className={styles.paragraph}>
                Registered Entity Name:{' '}
                <span className={styles.placeholder}>[PLACEHOLDER: Legal Entity Name]</span>
                <br />
                Registered Street Address:{' '}
                <span className={styles.placeholder}>[PLACEHOLDER: Confirmed Street Address]</span>
              </p>
            </section>

            <section className={styles.section} aria-labelledby="tc-scope">
              <h2 id="tc-scope" className={styles.sectionHeading}>
                2. Products, Services &amp; Academy Enquiries
              </h2>
              <p className={styles.paragraph}>
                This website provides information about {SITE_CONFIG.brandName} cocktail syrups,
                hospitality services, and bartending academy programmes. Online checkout is not
                enabled on this website; enquiries are handled directly.
              </p>
              <p className={styles.paragraph}>
                <span className={styles.placeholder}>
                  [PLACEHOLDER: Specify how quotes, orders, consultancy engagements, event bookings,
                  and academy enrolments are confirmed in writing.]
                </span>
              </p>
            </section>

            <section className={styles.section} aria-labelledby="tc-commercial">
              <h2 id="tc-commercial" className={styles.sectionHeading}>
                3. Pricing, Payment &amp; Cancellation Terms
              </h2>
              <p className={styles.paragraph}>
                <span className={styles.placeholder}>
                  [PLACEHOLDER: Specify verified payment terms, invoicing, deposits, rescheduling,
                  and cancellation/refund policies for products, events, and academy programmes.]
                </span>
              </p>
            </section>

            <section className={styles.section} aria-labelledby="tc-ip">
              <h2 id="tc-ip" className={styles.sectionHeading}>
                4. Intellectual Property
              </h2>
              <p className={styles.paragraph}>
                <span className={styles.placeholder}>
                  [PLACEHOLDER: Specify ownership and permitted use of {SITE_CONFIG.brandName}
                  trademarks, product imagery, and website content.]
                </span>
              </p>
            </section>

            <section className={styles.section} aria-labelledby="tc-liability">
              <h2 id="tc-liability" className={styles.sectionHeading}>
                5. Limitation of Liability
              </h2>
              <p className={styles.paragraph}>
                <span className={styles.placeholder}>
                  [PLACEHOLDER: Specify standard disclaimers and limitation of liability approved by
                  legal counsel.]
                </span>
              </p>
            </section>

            <section className={styles.section} aria-labelledby="tc-governing">
              <h2 id="tc-governing" className={styles.sectionHeading}>
                6. Governing Law &amp; Contact
              </h2>
              <p className={styles.paragraph}>
                <span className={styles.placeholder}>
                  [PLACEHOLDER: Specify governing law and jurisdiction (e.g., Bengaluru, Karnataka,
                  India).]
                </span>
              </p>
              <p className={styles.paragraph}>
                For questions regarding these terms, contact{' '}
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
