import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BreadcrumbsBar } from '@/components/ui/BreadcrumbsBar';
import { Container } from '@/components/ui/Container';
import { BRAND_PRINCIPLES } from '@/data/academy';
import { EDITORIAL_PHOTOS } from '@/lib/assets';
import { getAcademyProgrammes, type AcademyAccentTone } from '@/lib/academy';
import { buildPageMetadata } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';
import styles from '@/components/academy/AcademyPage.module.css';

export const metadata: Metadata = buildPageMetadata({
  title: 'Bartending Academy in India — Courses & Workshops | Bengaluru',
  description:
    'Omega Bartending Academy in Bengaluru, Karnataka, India — Structured Bartending Courses, Weekend Mixology Workshops, and Practical Assessments grounded in craft and Indian flavour philosophy.',
  path: '/academy',
  image: '/images/editorial/dbb-11.webp',
});

const HERO_PHOTO = EDITORIAL_PHOTOS.find((p) => p.id === 'dbb-11') ?? EDITORIAL_PHOTOS[5];

const FRAME_CLASSES: Record<AcademyAccentTone, string> = {
  coral: styles.frameCoral,
  lime: styles.frameLime,
  amber: styles.frameAmber,
};

export default function AcademyPage() {
  const programmes = getAcademyProgrammes();

  return (
    <>
      <BreadcrumbsBar
        items={[{ label: 'Home', href: '/' }, { label: 'Omega Bartending Academy' }]}
      />
      <section className={styles.heroBand} aria-labelledby="academy-hero-title">
        <Container>
          <div className={styles.heroGrid}>
            <div className={styles.heroText}>
              <span className={styles.eyebrow}>
                {SITE_CONFIG.brandName} · {SITE_CONFIG.headquarters}
              </span>
              <h1 id="academy-hero-title" className={styles.heroTitle}>
                Omega Bartending Academy
              </h1>
              <p className={styles.heroLead}>
                Hands-on bartending education in {SITE_CONFIG.headquarters} combining classical
                technique, Indian flavour philosophy, and practical bar-floor readiness through
                structured courses, weekend workshops, and assessments.
              </p>
              <div className={styles.heroMeta}>
                <span>3 Academy Pillars</span>
                <span>·</span>
                <span>Technique &amp; Bar-Floor Readiness</span>
                <span>·</span>
                <span>Bengaluru Based</span>
              </div>
              <div className={styles.heroActions}>
                <a href="#training-programmes" className={styles.btnPrimary}>
                  <span>Explore Training Programmes</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
                <Link
                  href="/contact?pillar=academy"
                  prefetch={false}
                  className={styles.btnOutlineOnDark}
                >
                  <span>Academy Enquiry</span>
                </Link>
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

      <section className={styles.introBand} aria-labelledby="academy-intro-heading">
        <Container>
          <div className={styles.introInner}>
            <span className={styles.introEyebrow}>Beverage Education · Bengaluru</span>
            <h2 id="academy-intro-heading" className={styles.introTitle}>
              Disciplined Training For The Counter
            </h2>
            <p className={styles.introCopy}>
              Omega Bartending Academy brings together six progressive course tracks, focused
              half-day workshops for enthusiasts and working professionals, and hands-on practical
              assessments shaped for real service conditions.
            </p>
          </div>
        </Container>
      </section>

      <section
        id="training-programmes"
        className={`omega-hex-surface ${styles.programmesSection}`}
        aria-labelledby="training-programmes-heading"
      >
        <Container>
          <div className={styles.sectionHeader}>
            <h2 id="training-programmes-heading" className={styles.sectionTitle}>
              Training Programmes
            </h2>
            <p className={styles.sectionSub}>
              Verified learning formats available through {SITE_CONFIG.brandName} in{' '}
              {SITE_CONFIG.headquarters}.
            </p>
          </div>

          <div className={styles.programmesGrid}>
            {programmes.map((programme) => {
              const frameClass = FRAME_CLASSES[programme.tone];

              return (
                <article key={programme.slug} className={styles.programmeCard}>
                  {programme.photo && (
                    <div className={`${styles.colorFrame} ${frameClass}`}>
                      <span className={styles.numberBadge}>{programme.number}</span>
                      <div className={styles.photoBox}>
                        <Image
                          src={programme.photo.src}
                          alt={`${programme.pillar.title} — ${programme.photo.alt}`}
                          width={programme.photo.width}
                          height={programme.photo.height}
                          sizes="(max-width: 1024px) 92vw, 30vw"
                          className={styles.cardImg}
                        />
                      </div>
                    </div>
                  )}

                  <div className={styles.cardBody}>
                    <div>
                      <h3 className={styles.cardTitle}>{programme.pillar.title}</h3>
                      <p className={styles.cardDesc}>{programme.pillar.desc}</p>
                    </div>
                    <Link href={`/academy/${programme.slug}`} className={styles.detailsLink}>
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

      <section className={styles.philosophyBand} aria-labelledby="training-philosophy-heading">
        <Container>
          <div className={styles.philosophyHeader}>
            <h2 id="training-philosophy-heading" className={styles.philosophyTitle}>
              Training Philosophy
            </h2>
            <p className={styles.philosophySub}>
              Three foundational principles guiding every session inside the Omega Bartending
              Academy.
            </p>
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

      <section className={styles.ctaBand} aria-labelledby="academy-enquiry-heading">
        <Container>
          <div className={styles.ctaInner}>
            <h2 id="academy-enquiry-heading" className={styles.ctaTitle}>
              Enquire About Omega Academy
            </h2>
            <p className={styles.ctaSub}>
              Reach our {SITE_CONFIG.headquarters} team for admissions information, upcoming
              workshop batches, or hospitality staff training consultations.
            </p>
            <div className={styles.ctaActions}>
              <Link
                href="/contact?pillar=academy"
                prefetch={false}
                className={styles.btnPrimary}
              >
                <span>Send Academy Enquiry</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/services" className={styles.btnDark}>
                <span>Explore Hospitality Services</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
