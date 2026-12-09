import Image from 'next/image';
import Link from 'next/link';
import { Mail, MapPin } from 'lucide-react';
import { BRAND_ASSETS } from '@/lib/assets';
import { SITE_CONFIG } from '@/lib/site-config';
import styles from './SiteFooter.module.css';

const LEFT_LINKS = [
  { label: 'Products (21)', href: '/products' },
  { label: 'Services (6)', href: '/services' },
  { label: 'Academy (3)', href: '/academy' },
  { label: 'Structured Courses', href: '/academy/courses' },
  { label: 'Sake Mom India', href: '/collaborations/sake-mom-india' },
  { label: 'Flamingo', href: '/collaborations/flamingo' },
];

const RIGHT_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Bar Consultancy', href: '/services/bar-consultancy' },
  { label: 'Bartending Services', href: '/services/bartending-services' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms & Conditions', href: '/terms-and-conditions' },
];

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="omega-container">
        <div className={styles.topBar}>
          <div className={styles.enquiryGroup}>
            <span className={styles.enquiryHeading}>Start a Conversation</span>
            <div className={styles.enquiryBox}>
              <a href={`mailto:${SITE_CONFIG.contactEmail}`} className={styles.enquiryValue}>
                <Mail size={15} aria-hidden="true" />
                <span>{SITE_CONFIG.contactEmail}</span>
              </a>
              <Link href="/contact" className={styles.enquiryCta}>
                Enquire →
              </Link>
            </div>
          </div>

          <div className={styles.locationPill}>
            <MapPin size={15} aria-hidden="true" />
            <span>{SITE_CONFIG.headquarters}</span>
          </div>
        </div>

        <div className={styles.rule} aria-hidden="true" />

        <div className={styles.giantWordmark} aria-hidden="true">
          Omega Cocktails
        </div>

        <div className={styles.linkRow}>
          <nav className={styles.linkCluster} aria-label="Footer pillars navigation">
            {LEFT_LINKS.map((item) => (
              <Link key={item.href} href={item.href} className={styles.navLink}>
                {item.label}
              </Link>
            ))}
          </nav>

          <nav className={styles.linkCluster} aria-label="Footer company navigation">
            {RIGHT_LINKS.map((item) => (
              <Link key={item.href} href={item.href} className={styles.navLink}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className={styles.colophon}>
          <div className={styles.colophonBrand}>
            <Image
              src={BRAND_ASSETS.logo}
              alt={`${SITE_CONFIG.brandName} emblem`}
              width={24}
              height={24}
              className={styles.colophonLogo}
            />
            <span>
              © {year} {SITE_CONFIG.brandName} · {SITE_CONFIG.headquarters}
            </span>
          </div>
          <span>
            Marketing Partner{' '}
            <a
              href="https://www.coreforgeindia.com/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.partnerLink}
            >
              CoreForge
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
