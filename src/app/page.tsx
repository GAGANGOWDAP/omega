import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { HeroSection } from '@/components/home/HeroSection';
import { PlumManifestoSection } from '@/components/home/PlumManifestoSection';
import { ProductsShowcaseSection } from '@/components/home/ProductsShowcaseSection';
import { HospitalityShowcaseSection } from '@/components/home/HospitalityShowcaseSection';
import { VisualShowcaseSection } from '@/components/home/VisualShowcaseSection';
import { OmegaMarketingSection } from '@/components/marketing/OmegaMarketingSection';
import { PresenceCtaSection } from '@/components/home/PresenceCtaSection';

export const metadata: Metadata = buildPageMetadata({
  absoluteTitle: 'Omega Cocktails | Bartending Services in India, Syrups & Bar Consultancy',
  description:
    'Omega Cocktails in Bengaluru, Karnataka, India — hire a bartender, book event bartending services, explore 21 cocktail syrups in 750 ml packs, bar consultancy, and academy programmes.',
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PlumManifestoSection />
      <ProductsShowcaseSection />
      <HospitalityShowcaseSection />
      <VisualShowcaseSection />
      <OmegaMarketingSection />
      <PresenceCtaSection />
    </>
  );
}
