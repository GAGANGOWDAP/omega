import type { Metadata } from 'next';
import { SITE_CONFIG } from './site-config';

export const SITE_URL = SITE_CONFIG.siteUrl;
export const DEFAULT_OG_IMAGE = '/images/editorial/dbb-14.webp';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function canonicalUrl(path: string): string {
  if (!path || path === '/') {
    return SITE_URL;
  }
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

export function buildPageMetadata({
  title,
  absoluteTitle,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
}: {
  title?: string;
  absoluteTitle?: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const url = canonicalUrl(path);
  const resolvedTitle = absoluteTitle ?? `${title} | ${SITE_CONFIG.brandName}`;

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: resolvedTitle,
      description,
      url,
      siteName: SITE_CONFIG.brandName,
      locale: 'en_IN',
      type: 'website',
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.tagline}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: resolvedTitle,
      description,
      images: [image],
    },
  };
}

export function buildLocalBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: SITE_CONFIG.brandName,
    url: SITE_URL,
    logo: `${SITE_URL}/images/brand/logo.webp`,
    image: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
    description:
      'Omega Cocktails in Bengaluru, Karnataka, India — crafting 21 cocktail syrups in 750 ml packs alongside hospitality bar consultancy, bar setups, event bartending, and bartending education.',
    email: SITE_CONFIG.contactEmail,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bengaluru',
      addressRegion: 'Karnataka',
      addressCountry: 'IN',
    },
    areaServed: {
      '@type': 'Country',
      name: 'India',
    },
  };
}

export function buildBreadcrumbJsonLd(items: readonly BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: canonicalUrl(item.href) } : {}),
    })),
  };
}
