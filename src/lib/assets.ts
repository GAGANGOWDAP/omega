import { withBasePath } from '@/lib/site-config';
/**
 * Verified local Omega Cocktails brand and editorial image assets.
 * Only genuine assets from omega-cocktails-master are included.
 * Zero picsum.photos, Unsplash, Pexels, AI-generated, or placeholder URLs.
 */

export const BRAND_ASSETS = {
  logo: withBasePath('/images/brand/logo.webp'),
  faviconPng: withBasePath('/images/brand/fav.png'),
  faviconSvg: '/favicon.svg',
} as const;

export interface EditorialAsset {
  id: string;
  src: string;
  width: number;
  height: number;
  orientation: 'portrait' | 'landscape';
  alt: string;
}

/**
 * All 9 genuine Omega Cocktails editorial photographs preserved from source.
 */
export const EDITORIAL_PHOTOS: EditorialAsset[] = [
  {
    id: 'dbb-1',
    src: withBasePath('/images/editorial/dbb-1.webp'),
    width: 1600,
    height: 2400,
    orientation: 'portrait',
    alt: 'Ruby-red signature cocktail served over clear ice with cherry garnish',
  },
  {
    id: 'dbb-4',
    src: withBasePath('/images/editorial/dbb-4.webp'),
    width: 1600,
    height: 2400,
    orientation: 'portrait',
    alt: 'Amber sour cocktail in a ribbed coupe glass garnished with dried citrus',
  },
  {
    id: 'dbb-5',
    src: withBasePath('/images/editorial/dbb-5.webp'),
    width: 1600,
    height: 2400,
    orientation: 'portrait',
    alt: 'Botanical purple cocktail served in a sculptural glass vessel',
  },
  {
    id: 'dbb-7',
    src: withBasePath('/images/editorial/dbb-7.webp'),
    width: 1600,
    height: 2400,
    orientation: 'portrait',
    alt: 'Smoked amber cocktail presented over clear ice in dark bar lighting',
  },
  {
    id: 'dbb-10',
    src: withBasePath('/images/editorial/dbb-10.webp'),
    width: 1600,
    height: 2400,
    orientation: 'portrait',
    alt: 'Tall botanical highball cocktail with crisp citrus garnish',
  },
  {
    id: 'dbb-11',
    src: withBasePath('/images/editorial/dbb-11.webp'),
    width: 1600,
    height: 2400,
    orientation: 'portrait',
    alt: 'Craft tiki cocktail garnished with fresh mint and berries',
  },
  {
    id: 'dbb-14',
    src: withBasePath('/images/editorial/dbb-14.webp'),
    width: 1600,
    height: 2400,
    orientation: 'portrait',
    alt: 'Emerald cocktail served in a classic coupe glass on dark slate',
  },
  {
    id: 'dbb-16',
    src: withBasePath('/images/editorial/dbb-16.webp'),
    width: 1600,
    height: 2400,
    orientation: 'portrait',
    alt: 'Vibrant green craft cocktail garnished with citrus wheel',
  },
  {
    id: 'nis-3648',
    src: withBasePath('/images/editorial/nis-3648.webp'),
    width: 1920,
    height: 1280,
    orientation: 'landscape',
    alt: 'Smoked cocktail presentation with floral garnish in dramatic lighting',
  },
];
