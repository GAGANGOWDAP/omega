import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BreadcrumbsBar } from '@/components/ui/BreadcrumbsBar';
import { Container } from '@/components/ui/Container';
import { CORE_SERVICES } from '@/data/services';
import { BRAND_PRINCIPLES } from '@/data/academy';
import { EDITORIAL_PHOTOS } from '@/lib/assets';
import { buildPageMetadata } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';
import { getServiceVisual, type ServiceAccentTone } from '@/lib/services';
import styles from '@/components/services/ServicesPage.module.css';

export const metadata: Metadata = buildPageMetadata({
  title: 'Bartending Services & Event Bartending Services — Bengaluru, India',
  description:
    'Explore Omega Cocktails bartending services and event bartending services from Bengaluru, Karnataka, India: Bar Consultancy, Bar Setup & Design, Brewery & Taproom Setup, Event Organisation, and Staff Training.',
  path: '/services',
  image: '/images/editorial/dbb-5.webp',
});

const HERO_PHOTO = EDITORIAL_PHOTOS.find((p) => p.id === 'dbb-5') ?? EDITORIAL_PHOTOS[2];

const FRAME_CLASSES: Record<ServiceAccentTone, string> = {
  lime: styles.frameLime,
  amber: styles.frameAmber,
  teal: styles.frameTeal,
  coral: styles.frameCoral,
  plum: styles.framePlum,
};

export default function ServicesPage() {

  return (
    <>
      <BreadcrumbsBar items={[{ label: 'Home', href: '/' }, { label: 'Hospitality Services' }]} />
      <section className={styles.heroBand} aria-labelledby="services-hero-title">
        <Container>
          <div className={styles.heroGrid}>
            <div className={styles.heroText}>
              <span className={styles.eyebrow}>
                {SITE_CONFIG.brandName} · {SITE_CONFIG.headquarters}
              </span>
              <h1 id="services-hero-title" className={styles.heroTitle}>
                Hospitality Services
              </h1>
              <p className={styles.heroLead}>
                Giving bar hospitality equal prominence alongside our 21 cocktail syrups — from
                venue strategy, bar design, and taproom launches to live event bartending and
                in-house staff training.
              </p>
              <div className={styles.heroMeta}>
                <span>6 Service Disciplines</span>
                <span>·</span>
                <span>Bar Strategy to Live Pour</span>
                <span>·</span>
                <span>Bengaluru Based</span>
              </div>
              <div className={styles.heroActions}>
                <Link
                  href="/contact?pillar=services"
                  prefetch={false}
                  className={styles.btnPrimary}
                >
                  <span>Enquire About Services</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <a href="#six-services" className={styles.btnOutlineOnDark}>
                  <span>Browse 6 Services</span>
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
                  sizes="(max-width: 1024px) 92vw, 44vw"
                  className={styles.heroImg}
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.statementBand} aria-labelledby="hospitality-statement-heading">
        <Container>
          <div className={styles.statementInner}>
            <span className={styles.statementEyebrow}>Consultancy · Design · Execution</span>
            <h2 id="hospitality-statement-heading" className={styles.statementTitle}>
              Built For Working Bars, Taprooms &amp; Events
            </h2>
            <p className={styles.statementCopy}>
              Whether launching a new beverage programme, planning station layouts behind the bar,
              preparing a taproom, or staffing a celebration, Omega Cocktails delivers disciplined
              execution shaped around speed of service and flavour balance.
            </p>
          </div>
        </Container>
      </section>

      <section
        id="six-services"
        className={`omega-hex-surface ${styles.servicesSection}`}
        aria-labelledby="services-grid-heading"
      >
        <Container>
          <div className={styles.sectionHeader}>
            <div>
              <h2 id="services-grid-heading" className={styles.sectionTitle}>
                Six Hospitality Service Categories
              </h2>
              <p className={styles.sectionSub}>
                Explore our complete hospitality capabilities across consultancy, physical bar
                build, event execution, and bar team readiness.
              </p>
            </div>
          </div>

          <div className={styles.serviceGrid}>
            {CORE_SERVICES.map((service) => {
              const { photo, tone } = getServiceVisual(service.slug);
              const frameClass = FRAME_CLASSES[tone];

              return (
                <article key={service.id} className={styles.serviceCard}>
                  {photo && (
                    <div className={`${styles.colorFrame} ${frameClass}`}>
                      <span className={styles.numberBadge}>{service.number}</span>
                      <div className={styles.photoBox}>
                        <Image
                          src={photo.src}
                          alt={`${service.name} — ${photo.alt}`}
                          width={photo.width}
                          height={photo.height}
                          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
                          className={styles.cardImg}
                        />
                      </div>
                    </div>
                  )}

                  <div className={styles.cardBody}>
                    <div>
                      <h3 className={styles.cardTitle}>{service.name}</h3>
                      <p className={styles.cardDesc}>{service.shortDesc}</p>

                      <div className={styles.featureRow} aria-label={`${service.name} focus areas`}>
                        {service.features.map((feature) => (
                          <span key={feature} className={styles.featureChip}>
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>

                    <Link href={`/services/${service.slug}`} className={styles.detailsLink}>
                      <span>View Details</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <section className={styles.expertiseBand} aria-labelledby="expertise-heading">
        <Container>
          <div className={styles.expertiseHeader}>
            <div>
              <h2 id="expertise-heading" className={styles.expertiseTitle}>
                Our Hospitality Approach
              </h2>
              <p className={styles.expertiseSub}>
                Every consultation, venue plan, and live bar deployment follows the three standards
                that anchor {SITE_CONFIG.brandName}.
              </p>
            </div>
          </div>

          <div className={styles.pillarsGrid}>
            {BRAND_PRINCIPLES.map((principle) => (
              <div key={principle.number} className={styles.pillarCard}>
                <span className={styles.pillarNum}>{principle.number}</span>
                <h3 className={styles.pillarTitle}>{principle.title}</h3>
                <p className={styles.pillarDesc}>{principle.desc}</p>
              </div>
            ))}
          </div>

          <div className={styles.academyCallout}>
            <p className={styles.academyText}>
              Interested in hands-on bartending education and training programmes? Explore our
              dedicated Omega Academy.
            </p>
            <Link href="/academy" prefetch={false} className={styles.academyLink}>
              <span>Visit Omega Academy</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>

      <section className={styles.ctaBand} aria-labelledby="services-enquiry-heading">
        <Container>
          <div className={styles.ctaInner}>
            <h2 id="services-enquiry-heading" className={styles.ctaTitle}>
              Plan Your Bar or Event Programme
            </h2>
            <p className={styles.ctaSub}>
              Reach our {SITE_CONFIG.headquarters} team for hospitality consultancy, bar setup,
              taproom launch support, event bartending, or staff training enquiries.
            </p>
            <div className={styles.ctaActions}>
              <Link
                href="/contact?pillar=services"
                prefetch={false}
                className={styles.btnPrimary}
              >
                <span>Send Service Enquiry</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/products" className={styles.btnDark}>
                <span>Explore 21 Syrups</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
