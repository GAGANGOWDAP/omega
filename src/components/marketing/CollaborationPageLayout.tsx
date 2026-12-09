import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import type { CollaborationEntry } from '@/data/collaborations';
import { buildBreadcrumbJsonLd } from '@/lib/seo';
import { CollaborationGallery } from './CollaborationGallery';
import styles from './CollaborationPageLayout.module.css';

interface CollaborationPageLayoutProps {
  collaboration: CollaborationEntry;
  otherCollaboration?: CollaborationEntry;
}

export function CollaborationPageLayout({
  collaboration,
  otherCollaboration,
}: CollaborationPageLayoutProps) {
  const badgeTone =
    collaboration.accent === 'lime' ? styles.categoryLime : styles.categoryAmber;

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { label: 'Home', href: '/' },
    { label: 'Omega Marketing', href: '/#omega-marketing' },
    { label: collaboration.title },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <section className={styles.topBar} aria-label="Omega Marketing breadcrumb">
        <Container>
          <div className={styles.topBarInner}>
            <Link href="/#omega-marketing" className={styles.backLink}>
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to Omega Marketing</span>
            </Link>

            <nav className={styles.breadcrumbTrail} aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span className={styles.breadcrumbSep} aria-hidden="true">
                /
              </span>
              <Link href="/#omega-marketing">Omega Marketing</Link>
              <span className={styles.breadcrumbSep} aria-hidden="true">
                /
              </span>
              <span className={styles.breadcrumbCurrent} aria-current="page">
                {collaboration.title}
              </span>
            </nav>
          </div>
        </Container>
      </section>

      <section
        className={`omega-hex-surface ${styles.heroBand}`}
        aria-labelledby="collaboration-page-title"
      >
        <Container>
          <div className={styles.heroGrid}>
            <div className={styles.heroContent}>
              <div className={styles.metaRow}>
                <span className={`${styles.categoryBadge} ${badgeTone}`}>
                  {collaboration.category}
                </span>
                <span className={styles.editionChip}>COLLABORATION {collaboration.indexLabel}</span>
              </div>

              <p className={styles.partnership}>{collaboration.collaboration}</p>
              <h1 id="collaboration-page-title" className={styles.title}>
                {collaboration.title}
              </h1>
              <p className={styles.intro}>{collaboration.description}</p>
            </div>

            {collaboration.coverImage && (
              <div className={styles.heroMediaWrap}>
                <div className={styles.heroMediaCard}>
                  <Image
                    src={collaboration.coverImage.src}
                    alt={collaboration.coverImage.alt}
                    width={collaboration.coverImage.width}
                    height={collaboration.coverImage.height}
                    priority
                    sizes="(max-width: 680px) 92vw, 42vw"
                    className={styles.heroMediaImg}
                  />
                </div>
              </div>
            )}
          </div>
        </Container>
      </section>

      {collaboration.gallery.length > 0 ? (
        <CollaborationGallery
          items={collaboration.gallery}
          collaborationTitle={collaboration.title}
        />
      ) : (
        <section className={styles.overviewBand} aria-labelledby="campaign-overview-title">
          <Container>
            <div className={styles.overviewHeader}>
              <span className={styles.overviewEyebrow}>OMEGA MARKETING · CREATIVE COLLABORATION</span>
              <h2 id="campaign-overview-title" className={styles.overviewHeading}>
                Campaign Overview
              </h2>
              <p className={styles.overviewIntro}>{collaboration.overviewIntro}</p>
            </div>

            <div className={styles.overviewGrid}>
              {collaboration.overviewPoints.map((point) => (
                <div key={point.number} className={styles.overviewCard}>
                  <div className={styles.cardHeader}>
                    <span className={styles.pointNum}>{point.number}</span>
                    <span className={styles.pointLabel}>{point.label}</span>
                  </div>
                  <h3 className={styles.pointTitle}>{point.title}</h3>
                  <p className={styles.pointDetail}>{point.detail}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className={styles.bottomNavBand} aria-label="Collaboration navigation">
        <Container>
          <div className={styles.bottomNavGrid}>
            <Link href="/#omega-marketing" className={styles.bottomBackCard}>
              <span className={styles.bottomKicker}>OMEGA MARKETING</span>
              <span className={styles.bottomLinkTitle}>
                <ArrowLeft size={18} aria-hidden="true" />
                <span>Back to Omega Marketing</span>
              </span>
            </Link>

            {otherCollaboration && (
              <Link
                href={`/collaborations/${otherCollaboration.slug}`}
                className={styles.bottomNextCard}
              >
                <span className={styles.bottomKicker}>
                  NEXT COLLABORATION · {otherCollaboration.category}
                </span>
                <span className={styles.bottomLinkTitle}>
                  <span>{otherCollaboration.title}</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </span>
              </Link>
            )}
          </div>
        </Container>
      </section>
    </>
  );
}
