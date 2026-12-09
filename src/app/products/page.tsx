import type { Metadata } from 'next';
import { Suspense } from 'react';
import { BreadcrumbsBar } from '@/components/ui/BreadcrumbsBar';
import { ProductsCatalogueClient } from '@/components/products/ProductsCatalogueClient';
import { SYRUP_PRODUCTS } from '@/data/products';
import { buildPageMetadata, canonicalUrl } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Cocktail Mixers & Mocktail Syrups — 21 Bar Syrups (750 ml)',
  description:
    'Explore 21 Omega Cocktails bar syrups for cocktails and non-alcoholic cocktail mixers in 750 ml packs—including Blue Curaçao Syrup, Grenadine Syrup, Jamun, Limoncello, and Triple Sec—crafted for bars, gin and vodka serves, and mocktails.',
  path: '/products',
  image: '/images/products/bottles-transparent/limoncello.png',
});

const PRODUCTS_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Omega Cocktails Syrup Catalogue (21 Flavours)',
  url: canonicalUrl('/products'),
  mainEntity: {
    '@type': 'ItemList',
    numberOfItems: SYRUP_PRODUCTS.length,
    itemListElement: SYRUP_PRODUCTS.map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: `${product.name} (${product.confirmedPackSize})`,
      url: canonicalUrl(`/products?flavour=${product.slug}#flavour-selector`),
    })),
  },
};

export default function ProductsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PRODUCTS_SCHEMA) }}
      />
      <BreadcrumbsBar items={[{ label: 'Home', href: '/' }, { label: 'Cocktail Syrups' }]} />
      <Suspense>
        <ProductsCatalogueClient />
      </Suspense>
    </>
  );
}
