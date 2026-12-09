import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { CORE_SERVICES } from '@/data/services';
import { withBasePath } from '@/lib/site-config';
import styles from './HospitalityShowcaseSection.module.css';

const SPOTLIGHT_PILLARS = [
  {
    title: 'Bar Consultancy & Setup',
    desc: 'Menu design, layout planning, vendor sourcing, and taproom launches built for service flow.',
    href: '/services/bar-consultancy',
    image: withBasePath('/images/editorial/dbb-14.webp'),
    alt: 'Emerald cocktail served in a classic coupe glass on dark slate',
    frameClass: styles.frameLime,
    chips: ['Bar Consultancy', 'Bar & Taproom Setup'],
  },
  {
    title: 'Events & Bartending',
    desc: 'Live cocktail stations, corporate gatherings, weddings, and dedicated bar teams.',
    href: '/services/event-organisation',
    image: withBasePath('/images/editorial/dbb-4.webp'),
    alt: 'Amber sour cocktail in a ribbed coupe glass garnished with dried citrus',
    frameClass: styles.frameCoral,
    chips: ['Event Organisation', 'Bartending Teams'],
  },
  {
    title: 'Omega Bartending Academy',
    desc: 'Six structured courses, weekend workshops, and hands-on beverage training.',
    href: '/academy',
    image: withBasePath('/images/editorial/dbb-5.webp'),
    alt: 'Botanical purple cocktail served in a sculptural glass vessel',
    frameClass: styles.frameTeal,
    chips: ['6 Courses', 'Weekend Workshops'],
  },
];

export function HospitalityShowcaseSection() {
  return (
    <section
      id="services"
      className={styles.section}
      aria-labelledby="hospitality-showcase-title"
    >
      <svg
        viewBox="0 0 1200 32"
        preserveAspectRatio="none"
        className={styles.topCurve}
        aria-hidden="true"
      >
        <path
          d="M 0,4 Q 600,32 1200,4"
          fill="none"
          stroke="#50283a"
          strokeWidth="3"
        />
      </svg>

      <Container>
        <Reveal>
          <div className={styles.headingWrap}>
          <h2 id="hospitality-showcase-title" className={styles.heading}>
            Consultancy, Events &amp; Academy
          </h2>
          <p className={styles.sub}>
            Equal to our syrup collection, Omega Cocktails designs bars, runs event beverage
            programmes, and trains bartending talent.
          </p>
        </div>

        <div className={styles.cardGrid}>
          {SPOTLIGHT_PILLARS.map((card) => (
            <Link key={card.title} href={card.href} className={styles.featureCard}>
              <div className={`${styles.colorFrame} ${card.frameClass}`}>
                <div className={styles.photoBox}>
                  <Image
                    src={card.image}
                    alt={card.alt}
                    width={1600}
                    height={2400}
                    className={styles.photo}
                    sizes="(max-width: 960px) 90vw, 28vw"
                  />
                </div>
              </div>

              <div className={styles.cardTray}>
                <h3 className={styles.cardTitle}>{card.title}</h3>
                <p className={styles.cardDesc}>{card.desc}</p>
                <div className={styles.chipRow}>
                  {card.chips.map((chip) => (
                    <span key={chip} className={styles.chip}>
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className={styles.serviceStrip} aria-label="All hospitality services">
          {CORE_SERVICES.map((service) => (
            <Link
              key={service.id}
              href={`/services/${service.slug}`}
              className={styles.serviceTile}
            >
              <span className={styles.serviceName}>{service.name}</span>
              <span className={styles.serviceNum}>{service.number}</span>
            </Link>
          ))}
        </div>

        <div className={styles.ctaWrap}>
          <ButtonLink href="/services" variant="primary">
            All Services →
          </ButtonLink>
          <ButtonLink href="/academy" variant="dark">
            Explore Academy →
          </ButtonLink>
        </div>
        </Reveal>
      </Container>
    </section>
  );
}
