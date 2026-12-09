import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Mail } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { CORE_SERVICES } from '@/data/services';
import { buildBreadcrumbJsonLd, buildPageMetadata, canonicalUrl } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';
import {
  getAdjacentServices,
  getServiceBySlug,
  getServiceVisual,
  type ServiceAccentTone,
} from '@/lib/services';
import styles from '@/components/services/ServiceDetail.module.css';

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

const FRAME_CLASSES: Record<ServiceAccentTone, string> = {
  lime: styles.frameLime,
  amber: styles.frameAmber,
  teal: styles.frameTeal,
  coral: styles.frameCoral,
  plum: styles.framePlum,
};

export const dynamicParams = false;

export async function generateStaticParams() {
  return CORE_SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

const SERVICE_SEO_OVERRIDES: Record<string, { title: string; description: string }> = {
  'bartending-services': {
    title: 'Event Bartending Services & Bartender for Hire — Bengaluru, India',
    description:
      'Hire a bartender or book event bartending services in Bengaluru and across India with Omega Cocktails. Trained event bartenders, flair bartenders, cocktail specialists, and full bar teams.',
  },
  'event-organisation': {
    title: 'Wedding Bartending Services, Wedding Bar Setup & Event Organisation',
    description:
      'Tailored wedding bartending services, wedding bar setup, corporate event bars, private party bartenders, and pop-up bars from Omega Cocktails in Bengaluru, India.',
  },
  'bar-consultancy': {
    title: 'Bar Consultancy & Cocktail Menu Design — Bengaluru, India',
    description:
      'End-to-end bar consultancy, cocktail menu design, vendor sourcing, and SOP creation for hospitality venues from Omega Cocktails in Bengaluru, Karnataka, India.',
  },
};

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: 'Service Not Found',
    };
  }

  const { photo } = getServiceVisual(service.slug);
  const override = SERVICE_SEO_OVERRIDES[service.slug];

  return buildPageMetadata({
    title: override?.title ?? `${service.name} — Hospitality Services`,
    description:
      override?.description ??
      `${service.name} from ${SITE_CONFIG.brandName} (${SITE_CONFIG.headquarters}). ${service.shortDesc}`,
    path: `/services/${service.slug}`,
    image: photo?.src,
  });
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const { photo, tone } = getServiceVisual(service.slug);
  const frameClass = FRAME_CLASSES[tone];
  const { previous, next } = getAdjacentServices(service.slug);

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { label: 'Home', href: '/' },
    { label: 'Hospitality Services', href: '/services' },
    { label: service.name },
  ]);

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.shortDesc,
    url: canonicalUrl(`/services/${service.slug}`),
    provider: {
      '@type': 'LocalBusiness',
      name: SITE_CONFIG.brandName,
      url: SITE_CONFIG.siteUrl,
    },
    areaServed: 'India',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <section className={styles.topBar} aria-label="Services breadcrumb">
        <Container>
          <div className={styles.topBarInner}>
            <Link href="/services" className={styles.backLink}>
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to All Services</span>
            </Link>

            <nav className={styles.breadcrumbTrail} aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span className={styles.breadcrumbSep} aria-hidden="true">
                /
              </span>
              <Link href="/services">Hospitality Services</Link>
              <span className={styles.breadcrumbSep} aria-hidden="true">
                /
              </span>
              <span className={styles.breadcrumbCurrent} aria-current="page">
                {service.name}
              </span>
            </nav>
          </div>
        </Container>
      </section>

      <section
        className={`omega-hex-surface ${styles.heroSection}`}
        aria-labelledby="service-detail-title"
      >
        <Container>
          <div className={styles.heroGrid}>
            <div>
              {photo && (
                <div className={`${styles.colorFrame} ${frameClass}`}>
                  <span className={styles.numberBadge}>{service.number}</span>
                  <div className={styles.photoBox}>
                    <Image
                      src={photo.src}
                      alt={`${service.name} — ${photo.alt}`}
                      width={photo.width}
                      height={photo.height}
                      priority
                      sizes="(max-width: 900px) 92vw, 42vw"
                      className={styles.serviceImg}
                    />
                  </div>
                </div>
              )}
            </div>

            <div className={styles.infoColumn}>
              <div className={styles.eyebrowRow}>
                <span className={styles.eyebrow}>
                  {SITE_CONFIG.brandName} · Hospitality Services
                </span>
                <span className={styles.disciplinePill}>Service {service.number} of 06</span>
              </div>

              <h1 id="service-detail-title" className={styles.serviceTitle}>
                {service.name}
              </h1>

              <p className={styles.introCopy}>{service.shortDesc}</p>

              <div className={styles.factsGrid}>
                <div className={styles.factItem}>
                  <span className={styles.factLabel}>Service Discipline</span>
                  <span className={styles.factValue}>{service.name}</span>
                </div>
                <div className={styles.factItem}>
                  <span className={styles.factLabel}>Team Location</span>
                  <span className={styles.factValue}>{SITE_CONFIG.headquarters}</span>
                </div>
              </div>

              <div className={styles.ctaRow}>
                <Link
                  href={`/contact?service=${service.slug}`}
                  prefetch={false}
                  className={styles.primaryCta}
                >
                  <span>Enquire About {service.name}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>

                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
                    `Hospitality Service Enquiry: ${service.name}`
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

      <section className={styles.scopeBand} aria-labelledby="service-scope-heading">
        <Container>
          <div className={styles.scopeHeader}>
            <h2 id="service-scope-heading" className={styles.scopeTitle}>
              What {service.name} Covers
            </h2>
            <p className={styles.scopeSub}>{service.shortDesc}</p>
          </div>

          <div className={styles.activitiesGrid}>
            {service.features.map((feature, index) => (
              <div key={feature} className={styles.activityCard}>
                <span className={styles.activityIndex}>
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className={styles.activityTitle}>{feature}</h3>
                <p className={styles.activityContext}>
                  Core activity included within Omega Cocktails {service.name.toLowerCase()}.
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className={styles.discoveryBand} aria-labelledby="adjacent-services-heading">
        <Container>
          <div className={styles.discoveryHeader}>
            <h2 id="adjacent-services-heading" className={styles.discoveryHeading}>
              Browse All Hospitality Services
            </h2>
            <Link href="/services" className={styles.allServicesLink}>
              <span>Back to All Services</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className={styles.adjacentGrid}>
            <Link href={`/services/${previous.slug}`} className={styles.adjacentCard}>
              <span className={styles.adjacentDirection}>
                <ArrowLeft size={15} aria-hidden="true" />
                <span>Previous Service · {previous.number}</span>
              </span>
              <span className={styles.adjacentName}>{previous.name}</span>
              <span className={styles.adjacentDesc}>{previous.shortDesc}</span>
            </Link>

            <Link href={`/services/${next.slug}`} className={styles.adjacentCard}>
              <span className={styles.adjacentDirection}>
                <span>Next Service · {next.number}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </span>
              <span className={styles.adjacentName}>{next.name}</span>
              <span className={styles.adjacentDesc}>{next.shortDesc}</span>
            </Link>
          </div>
        </Container>
      </section>

      <section className={styles.enquiryBand} aria-labelledby="service-enquiry-heading">
        <Container>
          <div className={styles.enquiryInner}>
            <h2 id="service-enquiry-heading" className={styles.enquiryTitle}>
              Enquire About {service.name}
            </h2>
            <p className={styles.enquirySub}>
              Reach our {SITE_CONFIG.headquarters} team to discuss {service.name.toLowerCase()}{' '}
              for your hospitality venue, taproom, or event.
            </p>
            <div className={styles.enquiryActions}>
              <Link
                href={`/contact?service=${service.slug}`}
                prefetch={false}
                className={styles.enquiryPrimary}
              >
                <span>Send Service Enquiry</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/services" className={styles.enquirySecondary}>
                <ArrowLeft size={16} aria-hidden="true" />
                <span>All 6 Hospitality Services</span>
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
