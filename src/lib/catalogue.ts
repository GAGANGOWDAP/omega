import { SYRUP_PRODUCTS, type SyrupProduct } from '@/data/products';

/**
 * Canonical 21-flavour catalogue display sequence.
 * All 21 syrups have transparent bottle images under public/images/products/bottles-transparent/.
 */
export const CATALOGUE_SLUGS_ORDERED = [
  'jamun-syrup',
  'green-apple-syrup',
  'blue-curacao-syrup',
  'pandan-syrup',
  'grenadine-syrup',
  'litchi-syrup',
  'irish-cream-syrup',
  'peach-syrup',
  'cinnamon-syrup',
  'coconut-syrup',
  'limoncello-syrup',
  'triple-sec-syrup',
  'guava-chilli-syrup',
  'paloma-grapefruit-syrup',
  'cucumber-syrup',
  'raspberry-syrup',
  'strawberry-syrup',
  'pineapple-syrup',
  'cherry-syrup',
  'watermelon-syrup',
  'green-melon-syrup',
] as const;

/**
 * Returns all 21 syrup products in the canonical catalogue order.
 */
export function getOrderedSyrups(): SyrupProduct[] {
  const bySlug = new Map(SYRUP_PRODUCTS.map((product) => [product.slug, product]));
  return CATALOGUE_SLUGS_ORDERED.map((slug) => bySlug.get(slug)).filter(
    (item): item is SyrupProduct => Boolean(item)
  );
}

/**
 * Finds a single syrup product by URL slug from the single source of truth.
 */
export function getSyrupBySlug(slug: string): SyrupProduct | undefined {
  return SYRUP_PRODUCTS.find((product) => product.slug === slug);
}

/**
 * Returns the 1-based catalogue position and wrap-around previous/next syrups.
 */
export function getSyrupNavigation(slug: string): {
  catalogueNumber: string;
  previous: SyrupProduct;
  next: SyrupProduct;
} {
  const ordered = getOrderedSyrups();
  const idx = Math.max(
    0,
    ordered.findIndex((item) => item.slug === slug)
  );
  const previous = ordered[(idx - 1 + ordered.length) % ordered.length];
  const next = ordered[(idx + 1) % ordered.length];

  return {
    catalogueNumber: String(idx + 1).padStart(2, '0'),
    previous,
    next,
  };
}
