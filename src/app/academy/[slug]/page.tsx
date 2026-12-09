import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Mail } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { BRAND_PRINCIPLES } from '@/data/academy';
import { buildBreadcrumbJsonLd, buildPageMetadata, canonicalUrl } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';
import {
  getAcademyProgrammeBySlug,
  getAcademyProgrammes,
  getAdjacentAcademyProgrammes,
  type AcademyAccentTone,
} from '@/lib/academy';
import styles from '@/components/academy/AcademyDetail.module.css';

interface AcademyProgrammePageProps {
  params: Promise<{ slug: string }>;
}

const FRAME_CLASSES: Record<AcademyAccentTone, string> = {
  coral: styles.frameCoral,
  lime: styles.frameLime,
  amber: styles.frameAmber,
};

export const dynamicParams = false;

export async function generateStaticParams() {
  return getAcademyProgrammes().map((programme) => ({
    slug: programme.slug,
  }));
}

export async function generateMetadata({
  params,
}: AcademyProgrammePageProps): Promise<Metadata> {
  const { slug } = await params;
  const programme = getAcademyProgrammeBySlug(slug);

  if (!programme) {
    return {
      title: 'Programme Not Found',
    };
  }

  return buildPageMetadata({
    title: `${programme.pillar.title} — Omega Bartending Academy`,
    description: `${programme.pillar.title} at Omega Bartending Academy (${SITE_CONFIG.headquarters}). ${programme.pillar.desc}`,
    path: `/academy/${programme.slug}`,
    image: programme.photo?.src,
  });
}

export default async function AcademyProgrammeDetailPage({
  params,
}: AcademyProgrammePageProps) {
  const { slug } = await params;
  const programme = getAcademyProgrammeBySlug(slug);

  if (!programme) {
    notFound();
  }

  const frameClass = FRAME_CLASSES[programme.tone];
  const { previous, next } = getAdjacentAcademyProgrammes(programme.slug);

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { label: 'Home', href: '/' },
    { label: 'Omega Bartending Academy', href: '/academy' },
    { label: programme.pillar.title },
  ]);

  const courseSchema = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: `${programme.pillar.title} — Omega Bartending Academy`,
    description: programme.pillar.desc,
    url: canonicalUrl(`/academy/${programme.slug}`),
    provider: {
      '@type': 'Organization',
      name: SITE_CONFIG.brandName,
      url: SITE_CONFIG.siteUrl,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }}
      />
      <section className={styles.topBar} aria-label="Academy breadcrumb">
        <Container>
          <div className={styles.topBarInner}>
            <Link href="/academy" className={styles.backLink}>
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to Academy</span>
            </Link>

            <nav className={styles.breadcrumbTrail} aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span className={styles.breadcrumbSep} aria-hidden="true">
                /
              </span>
              <Link href="/academy">Omega Bartending Academy</Link>
              <span className={styles.breadcrumbSep} aria-hidden="true">
                /
              </span>
              <span className={styles.breadcrumbCurrent} aria-current="page">
                {programme.pillar.title}
              </span>
            </nav>
          </div>
        </Container>
      </section>

      <section
        className={`omega-hex-surface ${styles.heroSection}`}
        aria-labelledby="programme-hero-title"
      >
        <Container>
          <div className={styles.heroGrid}>
            <div>
              {programme.photo && (
                <div className={`${styles.colorFrame} ${frameClass}`}>
                  <span className={styles.numberBadge}>{programme.number}</span>
                  <div className={styles.photoBox}>
                    <Image
                      src={programme.photo.src}
                      alt={`${programme.pillar.title} — ${programme.photo.alt}`}
                      width={programme.photo.width}
                      height={programme.photo.height}
                      priority
                      sizes="(max-width: 900px) 92vw, 42vw"
                      className={styles.programmeImg}
                    />
                  </div>
                </div>
              )}
            </div>

            <div className={styles.infoColumn}>
              <div className={styles.eyebrowRow}>
                <span className={styles.eyebrow}>
                  {SITE_CONFIG.brandName} · Bartending Academy
                </span>
                <span className={styles.trackPill}>Programme {programme.number} of 03</span>
              </div>

              <h1 id="programme-hero-title" className={styles.programmeTitle}>
                {programme.pillar.title}
              </h1>

              <p className={styles.programmeDesc}>{programme.pillar.desc}</p>

              <div className={styles.factsGrid}>
                <div className={styles.factItem}>
                  <span className={styles.factLabel}>Programme</span>
                  <span className={styles.factValue}>{programme.pillar.title}</span>
                </div>
                <div className={styles.factItem}>
                  <span className={styles.factLabel}>Academy Location</span>
                  <span className={styles.factValue}>{SITE_CONFIG.headquarters}</span>
                </div>
              </div>

              <div className={styles.ctaRow}>
                <Link
                  href={`/contact?programme=${programme.slug}`}
                  prefetch={false}
                  className={styles.primaryCta}
                >
                  <span>Send Programme Enquiry</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>

                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
                    `Academy Programme Enquiry: ${programme.pillar.title}`
                  )}`}
                  className={styles.secondaryCta}
                >
                  <Mail size={16} aria-hidden="true" />
                  <span>{SITE_CONFIG.contactEmail}</span>
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.overviewBand} aria-labelledby="programme-overview-heading">
        <Container>
          <div className={styles.overviewHeader}>
            <h2 id="programme-overview-heading" className={styles.overviewTitle}>
              {programme.overviewHeading}
            </h2>
            <p className={styles.overviewSub}>{programme.overviewSub}</p>
          </div>

          <div className={styles.focusGrid}>
            {programme.verifiedFocusItems.map((item, idx) => (
              <div key={item} className={styles.focusCard}>
                <span className={styles.focusIndex}>{String(idx + 1).padStart(2, '0')}</span>
                <h3 className={styles.focusName}>{item}</h3>
                <p className={styles.focusNote}>
                  Covered within {programme.pillar.title} at {SITE_CONFIG.brandName}.
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className={styles.philosophyBand} aria-labelledby="programme-philosophy-heading">
        <Container>
          <div className={styles.philosophyHeader}>
            <h2 id="programme-philosophy-heading" className={styles.philosophyTitle}>
              Training Philosophy
            </h2>
          </div>

          <div className={styles.principlesGrid}>
            {BRAND_PRINCIPLES.map((principle) => (
              <div key={principle.number} className={styles.principleCard}>
                <span className={styles.principleNum}>{principle.number}</span>
                <h3 className={styles.principleTitle}>{principle.title}</h3>
                <p className={styles.principleDesc}>{principle.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className={styles.discoveryBand} aria-labelledby="adjacent-programmes-heading">
        <Container>
          <div className={styles.discoveryHeader}>
            <h2 id="adjacent-programmes-heading" className={styles.discoveryHeading}>
              Browse Academy Programmes
            </h2>
            <Link href="/academy" className={styles.allProgrammesLink}>
              <span>Back to All Academy Programmes</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className={styles.adjacentGrid}>
            <Link href={`/academy/${previous.slug}`} className={styles.adjacentCard}>
              <span className={styles.adjacentDirection}>
                <ArrowLeft size={15} aria-hidden="true" />
                <span>Previous Programme · {previous.number}</span>
              </span>
              <span className={styles.adjacentName}>{previous.pillar.title}</span>
              <span className={styles.adjacentDesc}>{previous.pillar.desc}</span>
            </Link>

            <Link href={`/academy/${next.slug}`} className={styles.adjacentCard}>
              <span className={styles.adjacentDirection}>
                <span>Next Programme · {next.number}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </span>
              <span className={styles.adjacentName}>{next.pillar.title}</span>
              <span className={styles.adjacentDesc}>{next.pillar.desc}</span>
            </Link>
          </div>
        </Container>
      </section>

      <section className={styles.enquiryBand} aria-labelledby="programme-enquiry-heading">
        <Container>
          <div className={styles.enquiryInner}>
            <h2 id="programme-enquiry-heading" className={styles.enquiryTitle}>
              Enquire About {programme.pillar.title}
            </h2>
            <p className={styles.enquirySub}>
              Reach our {SITE_CONFIG.headquarters} team for information on{' '}
              {programme.pillar.title.toLowerCase()} at Omega Bartending Academy.
            </p>
            <div className={styles.enquiryActions}>
              <Link
                href={`/contact?programme=${programme.slug}`}
                prefetch={false}
                className={styles.enquiryPrimary}
              >
                <span>Send Programme Enquiry</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/academy" className={styles.enquirySecondary}>
                <ArrowLeft size={16} aria-hidden="true" />
                <span>Back to Academy</span>
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
