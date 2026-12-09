import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { BreadcrumbsBar } from '@/components/ui/BreadcrumbsBar';
import { Container } from '@/components/ui/Container';
import { VERIFIED_FAQS } from '@/data/faqs';
import { EDITORIAL_PHOTOS } from '@/lib/assets';
import { buildPageMetadata } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';
import { FaqClient } from '@/components/faq/FaqClient';
import styles from '@/components/faq/FaqPage.module.css';

export const metadata: Metadata = buildPageMetadata({
  title: 'Frequently Asked Questions — Syrups, Services & Academy',
  description:
    'Verified frequently asked questions about Omega Cocktails in Bengaluru, Karnataka, India — covering 750 ml syrups, hospitality services, Bartending Academy, and enquiries.',
  path: '/faq',
  image: '/images/editorial/dbb-7.webp',
});

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: VERIFIED_FAQS.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

const HERO_PHOTO = EDITORIAL_PHOTOS.find((p) => p.id === 'dbb-7') ?? EDITORIAL_PHOTOS[3];

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
      />
      <BreadcrumbsBar items={[{ label: 'Home', href: '/' }, { label: 'FAQ' }]} />
      <section className={styles.heroBand} aria-labelledby="faq-hero-title">
        <Container>
          <div className={styles.heroGrid}>
            <div className={styles.heroText}>
              <span className={styles.eyebrow}>
                {SITE_CONFIG.brandName} · {SITE_CONFIG.headquarters}
              </span>
              <h1 id="faq-hero-title" className={styles.heroTitle}>
                Frequently Asked Questions
              </h1>
              <p className={styles.heroLead}>
                Verified answers covering our 21 cocktail syrups in 750 ml packs, six hospitality
                services, Omega Bartending Academy, and enquiry workflows.
              </p>
              <div className={styles.heroMeta}>
                <span>4 Verified Topics</span>
                <span>·</span>
                <span>Bengaluru, Karnataka, India</span>
              </div>
              <div className={styles.heroActions}>
                <a href="#faq-list" className={styles.scrollCta}>
                  <span>Browse Questions</span>
                  <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>

            <div className={styles.heroVisualFrame}>
              <div className={styles.heroImgBox}>
                <Image
                  src={HERO_PHOTO.src}
                  alt={HERO_PHOTO.alt}
                  width={HERO_PHOTO.width}
                  height={HERO_PHOTO.height}
                  priority
                  sizes="(max-width: 960px) 92vw, 42vw"
                  className={styles.heroImg}
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section
        id="faq-list"
        className={`omega-hex-surface ${styles.faqSection}`}
        aria-label="Frequently asked questions accordion"
      >
        <Container>
          <FaqClient />
        </Container>
      </section>

      <section className={styles.ctaBand} aria-labelledby="faq-cta-heading">
        <Container>
          <div className={styles.ctaInner}>
            <h2 id="faq-cta-heading" className={styles.ctaTitle}>
              Still Have Questions?
            </h2>
            <p className={styles.ctaSub}>
              Reach our {SITE_CONFIG.headquarters} team via the Enquiry Composer or explore our
              product, hospitality, and academy pages directly.
            </p>
            <div className={styles.ctaActions}>
              <Link href="/contact" className={styles.btnPrimary}>
                <span>Go to Contact Page</span>
                <span aria-hidden="true">→</span>
              </Link>
              <Link href="/products" className={styles.btnDark}>
                <span>Syrups (21)</span>
              </Link>
              <Link href="/services" className={styles.btnDark}>
                <span>Services (6)</span>
              </Link>
              <Link href="/academy" className={styles.btnDark}>
                <span>Academy</span>
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
