import { Suspense } from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { ArrowDown } from 'lucide-react';
import { BreadcrumbsBar } from '@/components/ui/BreadcrumbsBar';
import { Container } from '@/components/ui/Container';
import { EDITORIAL_PHOTOS } from '@/lib/assets';
import { buildPageMetadata } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';
import { ContactComposerClient } from '@/components/contact/ContactComposerClient';
import styles from '@/components/contact/ContactPage.module.css';

export const metadata: Metadata = buildPageMetadata({
  title: "Let's Talk — Contact Omega Cocktails",
  description:
    'Prepare an enquiry for Omega Cocktails in Bengaluru, Karnataka, India across 750 ml cocktail syrups, hospitality services, and bartending academy programmes.',
  path: '/contact',
  image: '/images/editorial/dbb-10.webp',
});

const HERO_PHOTO = EDITORIAL_PHOTOS.find((p) => p.id === 'dbb-10') ?? EDITORIAL_PHOTOS[4];

export default function ContactPage() {
  return (
    <>
      <BreadcrumbsBar items={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} />
      <section className={styles.heroBand} aria-labelledby="contact-hero-title">
        <Container>
          <div className={styles.heroGrid}>
            <div className={styles.heroText}>
              <span className={styles.eyebrow}>
                {SITE_CONFIG.brandName} · {SITE_CONFIG.headquarters}
              </span>
              <h1 id="contact-hero-title" className={styles.heroTitle}>
                Let&apos;s Talk
              </h1>
              <p className={styles.heroLead}>
                Prepare an enquiry with our {SITE_CONFIG.headquarters} team for 750 ml cocktail
                syrups, bar consultancy and hospitality services, or academy programmes.
              </p>
              <div className={styles.heroMeta}>
                <span>Cocktail Syrups</span>
                <span>·</span>
                <span>Hospitality Services</span>
                <span>·</span>
                <span>Bartending Academy</span>
              </div>
              <div className={styles.heroActions}>
                <a href="#enquiry-form" className={styles.scrollCta}>
                  <span>Go to Enquiry Form</span>
                  <ArrowDown size={16} aria-hidden="true" />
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
        id="enquiry-form"
        className={`omega-hex-surface ${styles.workspaceSection}`}
        aria-label="Enquiry composer and contact details"
      >
        <Container>
          <Suspense fallback={<div className={styles.formCard}>Loading enquiry composer...</div>}>
            <ContactComposerClient />
          </Suspense>
        </Container>
      </section>
    </>
  );
}
