'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { SYRUP_PRODUCTS, type SyrupProduct } from '@/data/products';
import styles from './ProductsShowcaseSection.module.css';

export function ProductsShowcaseSection() {
  const bottles = SYRUP_PRODUCTS.filter(
    (p): p is SyrupProduct & { bottleImage: string } => p.bottleImage !== null
  );
  const [activeIndex, setActiveIndex] = useState(0);

  const count = bottles.length;
  const getItem = (offset: number) => bottles[((activeIndex + offset) % count + count) % count];

  const slots = [
    { offset: -2, role: 'outer' as const },
    { offset: -1, role: 'side' as const },
    { offset: 0, role: 'active' as const },
    { offset: 1, role: 'side' as const },
    { offset: 2, role: 'outer' as const },
  ];

  const activeItem = getItem(0);

  function handleCarouselKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + count) % count);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % count);
    }
  }

  return (
    <section
      id="products"
      className={`omega-hex-surface ${styles.section}`}
      aria-labelledby="syrup-collection-title"
    >
      <Container>
        <Reveal>
          <div className={styles.headingWrap}>
            <h2 id="syrup-collection-title" className={styles.heading}>
              Meet the Syrup Collection
            </h2>
            <p className={styles.sub}>
              21 cocktail &amp; mocktail syrup flavours in 750 ml professional packs — enquiry
              catalogue without online checkout.
            </p>
          </div>

          <div
            className={styles.carouselRow}
            onKeyDown={handleCarouselKeyDown}
          >
          <button
            type="button"
            className={styles.arrowBtn}
            aria-label="Previous syrup bottle"
            onClick={() => setActiveIndex((prev) => (prev - 1 + count) % count)}
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>

          <div className={styles.stage} role="region" aria-label="Syrup bottle lineup">
            {slots.map((slot) => {
              const item = getItem(slot.offset);
              const isCenter = slot.role === 'active';
              const isOuter = slot.role === 'outer';

              return (
                <Link
                  key={`${slot.offset}-${item.slug}`}
                  href={`/products?flavour=${item.slug}#flavour-selector`}
                  className={[
                    styles.bottleSlot,
                    isCenter
                      ? styles.bottleActive
                      : isOuter
                        ? styles.bottleOuter
                        : styles.bottleSide,
                  ].join(' ')}
                >
                  <Image
                    src={item.bottleImage}
                    alt={`${item.name} 750 ml bottle`}
                    width={686}
                    height={1024}
                    loading="eager"
                    className={styles.bottleImg}
                    sizes="(max-width: 640px) 240px, (max-width: 1024px) 220px, 230px"
                  />
                </Link>
              );
            })}
          </div>

          <button
            type="button"
            className={styles.arrowBtn}
            aria-label="Next syrup bottle"
            onClick={() => setActiveIndex((prev) => (prev + 1) % count)}
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>

          <div key={activeItem.slug} className={styles.activeSpotlight}>
            <Link href={`/products?flavour=${activeItem.slug}#flavour-selector`} className={styles.activeTitle}>
              {activeItem.name}
            </Link>
            <span className={styles.activeMeta}>
              {activeItem.tagline} · {activeItem.confirmedPackSize}
            </span>
          </div>

          <div className={styles.ctaWrap}>
            <ButtonLink href="/products" variant="primary">
              Explore All 21 Syrups →
            </ButtonLink>
            <p className={styles.flavourSummaryLine}>
              21 Flavours in Collection: Jamun · Limoncello · Triple Sec · Guava Chilli · Paloma
              (Grapefruit) · Cucumber · Green Apple · Raspberry · Strawberry · Pineapple · Cherry ·
              Blue Curaçao · Pandan · Grenadine · Litchi · Irish Cream · Watermelon · Peach · Cinnamon
              · Green Melon · Coconut
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
