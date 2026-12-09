import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { anton, barlowCondensed, dmSans } from '@/lib/fonts';
import { SITE_CONFIG, withBasePath } from '@/lib/site-config';
import { buildLocalBusinessJsonLd, canonicalUrl, DEFAULT_OG_IMAGE, SITE_URL } from '@/lib/seo';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_CONFIG.brandName} | Cocktail Syrups, Bar Consultancy & Academy`,
    template: `%s | ${SITE_CONFIG.brandName}`,
  },
  description:
    'Omega Cocktails in Bengaluru, Karnataka, India — crafting 21 cocktail syrups in 750 ml packs alongside bar consultancy, bar setup, event bartending, and bartending academy programmes.',
  alternates: {
    canonical: canonicalUrl('/'),
  },
  openGraph: {
    title: `${SITE_CONFIG.brandName} | Cocktail Syrups & Bar Consultancy`,
    description:
      'Omega Cocktails in Bengaluru, Karnataka, India — 21 cocktail syrups alongside bar consultancy, bar setup, event bartending, and academy programmes.',
    url: SITE_URL,
    siteName: SITE_CONFIG.brandName,
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.brandName} — Cocktail Syrups & Bar Consultancy`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_CONFIG.brandName} | Cocktail Syrups & Bar Consultancy`,
    description:
      '21 small-batch cocktail syrups in 750 ml packs paired with bar consultancy, event bartending, and academy training in Bengaluru.',
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
    },
  },
  icons: {
    icon: [
      { url: withBasePath('/favicon.ico'), sizes: '32x32' },
      { url: withBasePath('/favicon-16x16.png'), sizes: '16x16', type: 'image/png' },
      { url: withBasePath('/favicon-32x32.png'), sizes: '32x32', type: 'image/png' },
      { url: withBasePath('/favicon.svg'), type: 'image/svg+xml' },
    ],
    apple: [
      { url: withBasePath('/apple-touch-icon.png'), sizes: '180x180', type: 'image/png' },
    ],
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const localBusinessSchema = buildLocalBusinessJsonLd();

  return (
    <html
      lang="en"
      className={`${anton.variable} ${barlowCondensed.variable} ${dmSans.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
