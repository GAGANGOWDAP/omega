import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { BreadcrumbsBar } from '@/components/ui/BreadcrumbsBar';
import { Container } from '@/components/ui/Container';
import {
  ABOUT_AWARDS,
  ABOUT_CLOSING_CTA,
  ABOUT_HERO_COPY,
  ABOUT_MILESTONES,
  ABOUT_PHILOSOPHY,
  ABOUT_VISION_MISSION,
  FOUNDER_STORY,
} from '@/data/about';
import { EDITORIAL_PHOTOS } from '@/lib/assets';
import { buildPageMetadata } from '@/lib/seo';
import styles from '@/components/about/AboutPage.module.css';

export const metadata: Metadata = buildPageMetadata({
  title: 'About Us — Our Story & Founder Manoj Alphonse',
  description:
    'Discover Omega Cocktails—meet founder Manoj Alphonse, explore our decade-long hospitality journey from 2015–2023, our Vision & Mission, philosophy, and industry awards.',
  path: '/about',
  image: '/images/founder/manoj-alphonse.jpg',
});

const ABOUT_HERO_PHOTO =
  EDITORIAL_PHOTOS.find((photo) => photo.id === 'dbb-14') ?? EDITORIAL_PHOTOS[6];

export default function AboutPage() {
  return (
    <>
      <BreadcrumbsBar items={[{ label: 'Home', href: '/' }, { label: 'About Us' }]} />
      {/* ─── 1. Our Story (Hero) ─── */}
      <section className={styles.heroBand} aria-labelledby="about-hero-title">
        <Container>
          <div className={styles.heroGrid}>
            <div className={styles.heroText}>
              <span className={styles.eyebrow}>{ABOUT_HERO_COPY.eyebrow}</span>
              <h1 id="about-hero-title" className={styles.heroTitle}>
                {ABOUT_HERO_COPY.title}
              </h1>
              <p className={styles.heroLead}>{ABOUT_HERO_COPY.tagline}</p>
            </div>

            <div className={styles.heroVisualFrame}>
              <div className={styles.heroImgBox}>
                <Image
                  src={ABOUT_HERO_PHOTO.src}
                  alt={ABOUT_HERO_PHOTO.alt}
                  width={ABOUT_HERO_PHOTO.width}
                  height={ABOUT_HERO_PHOTO.height}
                  priority
                  sizes="(max-width: 1024px) 92vw, 42vw"
                  className={styles.heroImg}
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ─── 2. Founder Story: Manoj Alphonse ─── */}
      <section className={styles.founderBand} aria-labelledby="about-founder-heading">
        <Container>
          <div className={styles.founderSectionHeader}>
            <span className={styles.founderSectionEyebrow}>{FOUNDER_STORY.sectionHeading}</span>
          </div>

          <div className={styles.founderSplitGrid}>
            <div className={styles.founderPhotoCol}>
              <div className={styles.founderPhotoFrame}>
                <Image
                  src={FOUNDER_STORY.image.src}
                  alt={FOUNDER_STORY.image.alt}
                  width={FOUNDER_STORY.image.width}
                  height={FOUNDER_STORY.image.height}
                  sizes="(max-width: 1024px) 90vw, 38vw"
                  className={styles.founderPhoto}
                />
              </div>
            </div>

            <div className={styles.founderInfoCol}>
              <span className={styles.founderRoleBadge}>{FOUNDER_STORY.roleTitle}</span>
              <h2 id="about-founder-heading" className={styles.founderName}>
                {FOUNDER_STORY.name}
              </h2>
              <p className={styles.founderIntro}>{FOUNDER_STORY.intro}</p>

              <div className={styles.highlightsBlock}>
                <span className={styles.subBlockLabel}>CAREER HIGHLIGHTS</span>
                <div className={styles.highlightsGrid}>
                  {FOUNDER_STORY.highlights.map((item) => (
                    <div key={item.detail} className={styles.highlightCard}>
                      <span className={styles.highlightMetric}>{item.metric}</span>
                      <p className={styles.highlightDetail}>{item.detail}</p>
                    </div>
                  ))}
                </div>
                <p className={styles.highlightsNote}>{FOUNDER_STORY.highlightsNote}</p>
              </div>
            </div>
          </div>

          <div className={styles.founderJourneyBlock}>
            <div className={styles.founderSubHeader}>
              <span className={styles.subBlockLabel}>PROFESSIONAL JOURNEY (2006–2024)</span>
            </div>
            <ol className={styles.founderJourneyGrid}>
              {FOUNDER_STORY.journey.map((step) => (
                <li key={step.period} className={styles.founderJourneyCard}>
                  <span className={styles.founderJourneyPeriod}>{step.period}</span>
                  <p className={styles.founderJourneySummary}>{step.summary}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className={styles.founderMetaGrid}>
            <div className={styles.founderMetaPanel}>
              <h3 className={styles.founderMetaTitle}>Professional Recognition</h3>
              <ul className={styles.founderRecognitionList}>
                {FOUNDER_STORY.recognition.map((rec) => (
                  <li key={`${rec.title}-${rec.context}`} className={styles.founderRecognitionItem}>
                    <span className={styles.recTitle}>{rec.title}</span>
                    <span className={styles.recContext}>{rec.context}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.founderMetaPanel}>
              <h3 className={styles.founderMetaTitle}>Training &amp; Expertise</h3>
              <div className={styles.trainingBox}>
                <span className={styles.miniLabel}>TRAINING</span>
                <p className={styles.trainingText}>{FOUNDER_STORY.training}</p>
              </div>
              <div className={styles.expertiseBox}>
                <span className={styles.miniLabel}>EXPERTISE</span>
                <ul className={styles.expertiseChips}>
                  {FOUNDER_STORY.expertise.map((skill) => (
                    <li key={skill} className={styles.expertiseChip}>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ─── 3. The Omega Journey (2015–2023 Timeline) ─── */}
      <section
        className={`omega-hex-surface ${styles.journeyBand}`}
        aria-labelledby="about-journey-title"
      >
        <Container>
          <div className={styles.sectionHeaderCenter}>
            <span className={styles.eyebrowOnLight}>THE OMEGA JOURNEY</span>
            <h2 id="about-journey-title" className={styles.headingOnLight}>
              A Decade of Excellence
            </h2>
          </div>

          <ol className={styles.timelineList}>
            {ABOUT_MILESTONES.map((milestone, index) => {
              const isLeft = index % 2 === 0;
              return (
                <li
                  key={milestone.year}
                  className={`${styles.milestoneRow} ${isLeft ? styles.milestoneLeft : styles.milestoneRight}`}
                >
                  <div className={styles.milestoneCard}>
                    <span className={styles.milestoneYear}>{milestone.year}</span>
                    <h3 className={styles.milestoneTitle}>{milestone.title}</h3>
                    <p className={styles.milestoneDesc}>{milestone.desc}</p>
                  </div>
                  <span className={styles.milestoneMarker} aria-hidden="true" />
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      {/* ─── 4. Our Vision & Mission ─── */}
      <section className={styles.visionBand} aria-label="Our Vision and Mission">
        <Container>
          <div className={styles.visionGrid}>
            {ABOUT_VISION_MISSION.map((item) => (
              <article key={item.key} className={styles.visionCard}>
                <span className={styles.visionIcon} aria-hidden="true">
                  {item.symbol}
                </span>
                <h2 className={styles.visionTitle}>{item.title}</h2>
                <p className={styles.visionStatement}>{item.statement}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* ─── 5. Our Philosophy ─── */}
      <section className={styles.philosophyBand} aria-labelledby="about-philosophy-title">
        <Container>
          <div className={styles.sectionHeaderCenter}>
            <span className={styles.eyebrowOnLight}>WHAT WE BELIEVE</span>
            <h2 id="about-philosophy-title" className={styles.headingOnLight}>
              Our Philosophy
            </h2>
          </div>

          <div className={styles.principlesGrid}>
            {ABOUT_PHILOSOPHY.map((principle) => (
              <article key={principle.number} className={styles.principleCard}>
                <span className={styles.principleNum}>{principle.number}</span>
                <h3 className={styles.principleTitle}>{principle.title}</h3>
                <div className={styles.principleLine} aria-hidden="true" />
                <p className={styles.principleDesc}>{principle.desc}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* ─── 6. Awards & Certifications ─── */}
      <section className={styles.awardsBand} aria-labelledby="about-awards-title">
        <Container>
          <div className={styles.sectionHeaderCenter}>
            <span className={styles.eyebrowOnDark}>RECOGNITION</span>
            <h2 id="about-awards-title" className={styles.headingOnDark}>
              Awards &amp; Certifications
            </h2>
          </div>

          <div className={styles.awardsList}>
            {ABOUT_AWARDS.map((award) => (
              <article key={`${award.year}-${award.title}`} className={styles.awardCard}>
                <span className={styles.awardYear}>{award.year}</span>
                <div className={styles.awardMeta}>
                  <h3 className={styles.awardTitle}>{award.title}</h3>
                  <p className={styles.awardOrg}>{award.org}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* ─── 7. Final CTA: Ready to Work with Us? ─── */}
      <section className={styles.ctaBand} aria-labelledby="about-cta-title">
        <Container>
          <div className={styles.ctaInner}>
            <h2 id="about-cta-title" className={styles.ctaTitle}>
              {ABOUT_CLOSING_CTA.title}
            </h2>
            <p className={styles.ctaSub}>{ABOUT_CLOSING_CTA.description}</p>
            <div className={styles.ctaActions}>
              <Link href="/contact" className={styles.btnDark}>
                <span>Get in Touch</span>
                <span aria-hidden="true">→</span>
              </Link>
              <Link href="/services" className={styles.btnOutlineDark}>
                <span>Our Services</span>
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
