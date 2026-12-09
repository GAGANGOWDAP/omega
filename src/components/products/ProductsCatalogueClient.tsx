'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Search, X } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/Button';
import { SYRUP_PRODUCTS, type SyrupProduct } from '@/data/products';
import { EDITORIAL_PHOTOS } from '@/lib/assets';
import { SITE_CONFIG } from '@/lib/site-config';
import styles from './ProductsCatalogue.module.css';

type FilterGroup = 'All' | 'Citrus' | 'Berry & Fruit' | 'Tropical' | 'Floral & Herbal' | 'Spiced & Creamy';

const FILTER_GROUPS: FilterGroup[] = [
  'All',
  'Citrus',
  'Berry & Fruit',
  'Tropical',
  'Floral & Herbal',
  'Spiced & Creamy',
];

const SLUG_TO_GROUP: Record<string, Exclude<FilterGroup, 'All'>> = {
  'jamun-syrup': 'Berry & Fruit',
  'limoncello-syrup': 'Citrus',
  'triple-sec-syrup': 'Citrus',
  'guava-chilli-syrup': 'Tropical',
  'paloma-grapefruit-syrup': 'Citrus',
  'cucumber-syrup': 'Floral & Herbal',
  'green-apple-syrup': 'Berry & Fruit',
  'raspberry-syrup': 'Berry & Fruit',
  'strawberry-syrup': 'Berry & Fruit',
  'pineapple-syrup': 'Tropical',
  'cherry-syrup': 'Berry & Fruit',
  'blue-curacao-syrup': 'Citrus',
  'pandan-syrup': 'Floral & Herbal',
  'grenadine-syrup': 'Berry & Fruit',
  'litchi-syrup': 'Floral & Herbal',
  'irish-cream-syrup': 'Spiced & Creamy',
  'watermelon-syrup': 'Berry & Fruit',
  'peach-syrup': 'Berry & Fruit',
  'cinnamon-syrup': 'Spiced & Creamy',
  'green-melon-syrup': 'Tropical',
  'coconut-syrup': 'Tropical',
};

interface FlavourTheme {
  bg: string;
  tone: 'dark' | 'light';
}

/**
 * Maps each flavour's visual identity to an existing Omega palette token in tokens.css,
 * alternating adjacent values so every selection step produces a distinct backdrop with strong contrast.
 */
const FLAVOUR_STAGE_THEME: Record<string, FlavourTheme> = {
  'jamun-syrup': { bg: 'var(--color-plum)', tone: 'dark' },
  'limoncello-syrup': { bg: 'var(--color-amber)', tone: 'light' },
  'triple-sec-syrup': { bg: 'var(--color-coral)', tone: 'light' },
  'guava-chilli-syrup': { bg: 'var(--color-plum-deep)', tone: 'dark' },
  'paloma-grapefruit-syrup': { bg: 'var(--color-coral)', tone: 'light' },
  'cucumber-syrup': { bg: 'var(--color-teal)', tone: 'dark' },
  'green-apple-syrup': { bg: 'var(--color-lime)', tone: 'light' },
  'raspberry-syrup': { bg: 'var(--color-plum)', tone: 'dark' },
  'strawberry-syrup': { bg: 'var(--color-coral)', tone: 'light' },
  'pineapple-syrup': { bg: 'var(--color-amber)', tone: 'light' },
  'cherry-syrup': { bg: 'var(--color-plum-deep)', tone: 'dark' },
  'blue-curacao-syrup': { bg: 'var(--color-teal-dark)', tone: 'dark' },
  'pandan-syrup': { bg: 'var(--color-olive-btn)', tone: 'dark' },
  'grenadine-syrup': { bg: 'var(--color-coral)', tone: 'light' },
  'litchi-syrup': { bg: 'var(--color-cream)', tone: 'light' },
  'irish-cream-syrup': { bg: 'var(--color-charcoal)', tone: 'dark' },
  'watermelon-syrup': { bg: 'var(--color-coral)', tone: 'light' },
  'peach-syrup': { bg: 'var(--color-amber)', tone: 'light' },
  'cinnamon-syrup': { bg: 'var(--color-olive-hover)', tone: 'dark' },
  'green-melon-syrup': { bg: 'var(--color-lime)', tone: 'light' },
  'coconut-syrup': { bg: 'var(--color-cream-soft)', tone: 'light' },
};

const HERO_PHOTO = EDITORIAL_PHOTOS.find((photo) => photo.id === 'dbb-10') ?? EDITORIAL_PHOTOS[4];

export function ProductsCatalogueClient() {
  const searchParams = useSearchParams();
  const requestedFlavourSlug = searchParams.get('flavour');

  const [query, setQuery] = useState('');
  const [activeGroup, setActiveGroup] = useState<FilterGroup>('All');
  const [selectedSlug, setSelectedSlug] = useState<string>(() => {
    const match = SYRUP_PRODUCTS.find((p) => p.slug === requestedFlavourSlug);
    return match ? match.slug : SYRUP_PRODUCTS[0].slug;
  });

  useEffect(() => {
    if (!requestedFlavourSlug) return;
    const match = SYRUP_PRODUCTS.find((p) => p.slug === requestedFlavourSlug);
    if (match) {
      setSelectedSlug(match.slug);
    }
  }, [requestedFlavourSlug]);

  const matchingSlugs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return new Set(
      SYRUP_PRODUCTS.filter((product) => {
        const matchesGroup =
          activeGroup === 'All' || SLUG_TO_GROUP[product.slug] === activeGroup;
        if (!matchesGroup) return false;
        if (!q) return true;
        return (
          product.name.toLowerCase().includes(q) ||
          product.tagline.toLowerCase().includes(q) ||
          product.flavourNotes.some((note) => note.toLowerCase().includes(q))
        );
      }).map((product) => product.slug)
    );
  }, [query, activeGroup]);

  useEffect(() => {
    if (matchingSlugs.size > 0 && !matchingSlugs.has(selectedSlug)) {
      const firstMatch = SYRUP_PRODUCTS.find((p) => matchingSlugs.has(p.slug));
      if (firstMatch) {
        setSelectedSlug(firstMatch.slug);
      }
    }
  }, [matchingSlugs, selectedSlug]);

  const selectedIndex = Math.max(
    0,
    SYRUP_PRODUCTS.findIndex((p) => p.slug === selectedSlug)
  );
  const selectedProduct: SyrupProduct = SYRUP_PRODUCTS[selectedIndex] ?? SYRUP_PRODUCTS[0];
  const stageTheme: FlavourTheme = FLAVOUR_STAGE_THEME[selectedProduct.slug] ?? {
    bg: 'var(--color-plum)',
    tone: 'dark',
  };

  const flavourNumberFormatted = String(selectedIndex + 1).padStart(2, '0');

  const handleSelectFlavour = (product: SyrupProduct) => {
    setSelectedSlug(product.slug);
    if (!matchingSlugs.has(product.slug)) {
      setQuery('');
      setActiveGroup('All');
    }
  };

  return (
    <>
      <section className={styles.heroBand} aria-labelledby="products-hero-title">
        <Container>
          <div className={styles.heroGrid}>
            <div className={styles.heroInner}>
              <span className={styles.eyebrow}>
                Omega Cocktails · {SITE_CONFIG.headquarters}
              </span>
              <h1 id="products-hero-title" className={styles.heroTitle}>
                Cocktail Syrup Collection
              </h1>
              <p className={styles.heroSub}>
                Explore all 21 Omega Cocktails syrup flavours in confirmed 750 ml professional packs
                for cocktails, mocktails, and hospitality beverage programmes.
              </p>
              <div className={styles.heroMeta}>
                <span>21 Syrup Flavours</span>
                <span>·</span>
                <span>750 ml Professional Pack</span>
                <span>·</span>
                <span>Enquiry Catalogue</span>
              </div>
              <div className={styles.heroActions}>
                <a href="#flavour-selector" className={styles.heroJumpBtn}>
                  <span>Explore 21 Flavours</span>
                  <span aria-hidden="true">↓</span>
                </a>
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
                  sizes="(max-width: 1024px) 88vw, 36vw"
                  className={styles.heroImg}
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.controlsBand} aria-label="Filter syrup catalogue">
        <Container>
          <div className={styles.controlsRow}>
            <div className={styles.searchWrap}>
              <Search size={17} className={styles.searchIcon} aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by flavour or note..."
                aria-label="Search syrups by flavour or tasting note"
                className={styles.searchInput}
              />
              {query && (
                <button
                  type="button"
                  className={styles.clearSearch}
                  aria-label="Clear search"
                  onClick={() => setQuery('')}
                >
                  <X size={15} aria-hidden="true" />
                </button>
              )}
            </div>

            <div className={styles.filterTabs} role="tablist" aria-label="Flavour categories">
              {FILTER_GROUPS.map((group) => (
                <button
                  key={group}
                  type="button"
                  role="tab"
                  aria-selected={activeGroup === group}
                  onClick={() => setActiveGroup(group)}
                  className={`${styles.filterBtn} ${
                    activeGroup === group ? styles.filterBtnActive : ''
                  }`}
                >
                  {group}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.countRow}>
            <p className={styles.countLine}>
              Showing {matchingSlugs.size} of {SYRUP_PRODUCTS.length} syrup flavours · Selected:{' '}
              {flavourNumberFormatted} ({selectedProduct.name})
            </p>
            {matchingSlugs.size === 0 && (
              <button
                type="button"
                className={styles.resetInlineBtn}
                onClick={() => {
                  setQuery('');
                  setActiveGroup('All');
                }}
              >
                Reset Filter
              </button>
            )}
          </div>
        </Container>
      </section>

      <section
        id="flavour-selector"
        className={styles.selectorBand}
        data-tone={stageTheme.tone}
        style={{ backgroundColor: stageTheme.bg }}
        aria-label="Interactive 21-flavour syrup selector"
      >
        <Container>
          <div className={styles.selectorShell}>
            <div className={styles.showcaseGrid}>
              <div className={styles.mediaColumn}>
                <div className={styles.bottleStage}>
                  {SYRUP_PRODUCTS.map((product) => {
                    const src = product.bottleImage ?? product.image;
                    if (!src) return null;
                    const active = product.slug === selectedProduct.slug;
                    return (
                      <Image
                        key={product.slug}
                        src={src}
                        alt={`${product.name} 750 ml bottle`}
                        width={686}
                        height={1024}
                        loading="eager"
                        aria-hidden={!active}
                        sizes="(max-width: 768px) 300px, 360px"
                        className={`${styles.bottleImage} ${
                          active ? styles.bottleImageActive : styles.bottleImageHidden
                        }`}
                      />
                    );
                  })}
                </div>
              </div>

              <div className={styles.infoColumn}>
                <div className={styles.infoMetaRow}>
                  <span className={styles.infoEyebrow}>
                    {SITE_CONFIG.brandName} · Cocktail Syrup Range
                  </span>
                  <span className={styles.flavourCountPill}>
                    FLAVOUR {flavourNumberFormatted} OF {SYRUP_PRODUCTS.length}
                  </span>
                </div>

                <h2 className={styles.flavourName}>{selectedProduct.name}</h2>
                <p className={styles.flavourTagline}>{selectedProduct.tagline}</p>
                <p className={styles.flavourDesc}>{selectedProduct.description}</p>

                <div className={styles.notesRow}>
                  {selectedProduct.flavourNotes.map((note) => (
                    <span key={note} className={styles.noteChip}>
                      {note}
                    </span>
                  ))}
                </div>

                <div className={styles.factsBar}>
                  <div className={styles.factCell}>
                    <span className={styles.factLabel}>Confirmed Pack Size</span>
                    <span className={styles.factValue}>{selectedProduct.confirmedPackSize}</span>
                  </div>
                  <div className={styles.factCell}>
                    <span className={styles.factLabel}>Location</span>
                    <span className={styles.factValue}>{SITE_CONFIG.headquarters}</span>
                  </div>
                </div>

                <div className={styles.flavourActions}>
                  <Link
                    href={`/contact?product=${selectedProduct.slug}`}
                    className={styles.enquireBtn}
                  >
                    <span>Enquire About {selectedProduct.name}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>

            <div
              className={styles.selectorBar}
              role="group"
              aria-label="Select flavour by number from 1 to 21"
            >
              {SYRUP_PRODUCTS.map((product, index) => {
                const isSelected = product.slug === selectedProduct.slug;
                const isDimmed = !matchingSlugs.has(product.slug);
                return (
                  <button
                    key={product.slug}
                    type="button"
                    aria-pressed={isSelected}
                    aria-label={`Flavour ${index + 1}: ${product.name}`}
                    title={`${index + 1}. ${product.name}`}
                    onClick={() => handleSelectFlavour(product)}
                    className={[
                      styles.numBtn,
                      isSelected ? styles.numBtnActive : '',
                      isDimmed ? styles.numBtnDimmed : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  >
                    {index + 1}
                  </button>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.ctaBand} aria-labelledby="products-enquiry-title">
        <Container>
          <div className={styles.ctaInner}>
            <h2 id="products-enquiry-title" className={styles.ctaTitle}>
              Enquire About Omega Syrups
            </h2>
            <p className={styles.ctaSub}>
              Reach our {SITE_CONFIG.headquarters} team for 750 ml syrup packs, tasting requests,
              and bar programme integration.
            </p>
            <div className={styles.ctaActions}>
              <ButtonLink href="/contact" variant="amber">
                Send Syrup Enquiry →
              </ButtonLink>
              <ButtonLink href="/services" variant="outlineOnDark">
                Explore Bar Services →
              </ButtonLink>
              <ButtonLink href="/academy" variant="outlineOnDark">
                Bartending Academy →
              </ButtonLink>
              <ButtonLink href="/faq" variant="outlineOnDark">
                Syrup FAQ →
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
