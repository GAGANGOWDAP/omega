import { withBasePath } from '@/lib/site-config';
export interface CollaborationGalleryItem {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface CollaborationCoverImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** 'contain' preserves full emblem artwork without cropping text; 'cover' fills full-bleed photos. */
  fit?: 'cover' | 'contain';
}

export interface CollaborationOverviewPoint {
  number: string;
  label: string;
  title: string;
  detail: string;
}

export type CollaborationAccent = 'lime' | 'amber';

export interface CollaborationEntry {
  slug: string;
  indexLabel: string;
  title: string;
  collaboration: string;
  category: string;
  description: string;
  accent: CollaborationAccent;
  /** Optional homepage card image; omitted until genuine artwork/photography is supplied. */
  coverImage?: CollaborationCoverImage;
  overviewIntro: string;
  overviewPoints: readonly CollaborationOverviewPoint[];
  gallery: readonly CollaborationGalleryItem[];
}

export const OMEGA_MARKETING_SECTION_COPY = {
  eyebrow: 'CREATIVE WORK BY OMEGA COCKTAILS',
  heading: 'OMEGA MARKETING.',
  subheading: 'BRANDS. CAMPAIGNS. VISUAL STORIES.',
  description:
    'Explore the creative collaborations, marketing campaigns and visual storytelling behind Omega Cocktails.',
} as const;

export const COLLABORATIONS: readonly CollaborationEntry[] = [
  {
    slug: 'sake-mom-india',
    indexLabel: '01',
    title: 'SAKE MOM INDIA',
    collaboration: 'Sake Mom India × Omega Cocktails',
    category: 'EVENT PHOTOGRAPHY',
    description:
      'A collaborative food and cocktail showcase bringing bold Asian flavours and handcrafted drinks together through vibrant event photography.',
    accent: 'lime',
    coverImage: {
      src: withBasePath('/images/collaborations/sake-mom-india.jpg'),
      alt: 'Sake Mom India × Omega Cocktails collaboration visual',
      width: 1024,
      height: 1024,
      fit: 'contain',
    },
    overviewIntro:
      'A creative partnership pairing bold Asian culinary expression with Omega Cocktails craft mixology, documented through vibrant event photography.',
    overviewPoints: [
      {
        number: '01',
        label: 'COLLABORATION',
        title: 'Sake Mom India × Omega Cocktails',
        detail:
          'Created as a joint culinary and cocktail experience uniting bold Asian flavours with handcrafted pours.',
      },
      {
        number: '02',
        label: 'DISCIPLINE',
        title: 'Event Photography',
        detail:
          'Visual storytelling focused on capturing the atmosphere, plated pairings, and live drink presentation in a vibrant editorial frame.',
      },
      {
        number: '03',
        label: 'CREATIVE FOCUS',
        title: 'Flavour & Visual Craft',
        detail:
          'Designed to showcase how kitchen creativity and curated cocktail craft complement one another in live hospitality moments.',
      },
    ],
    gallery: [
      {
        src: withBasePath('/images/collaborations/sake-mom-india/01.jpg'),
        alt: 'Sake Mom India × Omega Cocktails event portrait with handcrafted cocktail',
        width: 819,
        height: 1024,
      },
      {
        src: withBasePath('/images/collaborations/sake-mom-india/02.jpg'),
        alt: 'Sake Mom India × Omega Cocktails kimono showcase at the bar',
        width: 819,
        height: 1024,
      },
      {
        src: withBasePath('/images/collaborations/sake-mom-india/03.jpg'),
        alt: 'Sake Mom India × Omega Cocktails sake table pour and guest experience',
        width: 1024,
        height: 682,
      },
      {
        src: withBasePath('/images/collaborations/sake-mom-india/04.jpg'),
        alt: 'Sake Mom India × Omega Cocktails Asian papaya salad culinary dish',
        width: 819,
        height: 1024,
      },
      {
        src: withBasePath('/images/collaborations/sake-mom-india/05.jpg'),
        alt: 'Sake Mom India × Omega Cocktails plated Asian noodle and vegetable pairing',
        width: 819,
        height: 1024,
      },
      {
        src: withBasePath('/images/collaborations/sake-mom-india/06.jpg'),
        alt: 'Sake Mom India × Omega Cocktails sake bottles paired with Pandan and Coconut syrups',
        width: 819,
        height: 1024,
      },
      {
        src: withBasePath('/images/collaborations/sake-mom-india/07.jpg'),
        alt: 'Sake Mom India × Omega Cocktails steamed bao buns culinary pairing',
        width: 819,
        height: 1024,
      },
      {
        src: withBasePath('/images/collaborations/sake-mom-india/08.jpg'),
        alt: 'Sake Mom India × Omega Cocktails traditional sake and shochu bottles paired with Litchi syrup',
        width: 819,
        height: 1024,
      },
      {
        src: withBasePath('/images/collaborations/sake-mom-india/09.jpg'),
        alt: 'Sake Mom India × Omega Cocktails grapefruit shochu cocktail prepared with Paloma syrup',
        width: 819,
        height: 1024,
      },
      {
        src: withBasePath('/images/collaborations/sake-mom-india/10.jpg'),
        alt: 'Sake Mom India showcase booth with kimono host and Japanese sake banner',
        width: 1024,
        height: 682,
      },
      {
        src: withBasePath('/images/collaborations/sake-mom-india/11.jpg'),
        alt: 'Sake Mom India × Omega Cocktails sake presentation with Japanese brewers',
        width: 1024,
        height: 682,
      },
      {
        src: withBasePath('/images/collaborations/sake-mom-india/12.jpg'),
        alt: 'Sake Mom India host presenting craft sake bottles during tasting event',
        width: 682,
        height: 1024,
      },
      {
        src: withBasePath('/images/collaborations/sake-mom-india/13.jpg'),
        alt: 'Omega Cocktails × Sake Mom India hosts welcoming guests at showcase stand',
        width: 682,
        height: 1024,
      },
      {
        src: withBasePath('/images/collaborations/sake-mom-india/14.jpg'),
        alt: 'Omega Cocktails bartender and Sake Mom India host celebrating live event collaboration',
        width: 1024,
        height: 682,
      },
      {
        src: withBasePath('/images/collaborations/sake-mom-india/15.jpg'),
        alt: 'Full hospitality team and brewers group portrait at Sake Mom India × Omega Cocktails event',
        width: 1024,
        height: 682,
      },
    ],
  },
  {
    slug: 'flamingo',
    indexLabel: '02',
    title: 'FLAMINGO',
    collaboration: 'Omega Cocktails × Flamingo',
    category: 'PRODUCT PHOTOGRAPHY',
    description:
      'Product and lifestyle photography for Flamingo, capturing its range of artisanal syrups and cocktail mixers with a premium, vibrant aesthetic.',
    accent: 'amber',
    coverImage: {
      src: withBasePath('/images/collaborations/flamingo.png'),
      alt: 'Omega Cocktails × Flamingo collaboration visual',
      width: 1024,
      height: 1024,
      fit: 'contain',
    },
    overviewIntro:
      'Visual campaign production spotlighting Flamingo artisanal syrups and cocktail mixers through clean product framing and lifestyle storytelling.',
    overviewPoints: [
      {
        number: '01',
        label: 'COLLABORATION',
        title: 'Omega Cocktails × Flamingo',
        detail:
          'A dedicated creative collaboration highlighting Flamingo across beverage-led visual storytelling.',
      },
      {
        number: '02',
        label: 'DISCIPLINE',
        title: 'Product Photography',
        detail:
          'Studio and lifestyle photography crafted to showcase bottle forms, artisanal syrup textures, and cocktail mixer versatility.',
      },
      {
        number: '03',
        label: 'CREATIVE FOCUS',
        title: 'Premium, Vibrant Aesthetic',
        detail:
          'Art direction built to express colour, craft detail, and contemporary appeal across the syrup and mixer collection.',
      },
    ],
    gallery: [
      {
        src: withBasePath('/images/collaborations/flamingo/01.jpg'),
        alt: 'Flamingo Green Melon, Litchi, Jamun, and Triple Sec syrups photographed on dark bar counter',
        width: 682,
        height: 1024,
      },
      {
        src: withBasePath('/images/collaborations/flamingo/02.jpg'),
        alt: 'Flamingo Jamun, Triple Sec, Green Melon, and Litchi syrup bottles displayed outdoors',
        width: 1024,
        height: 682,
      },
      {
        src: withBasePath('/images/collaborations/flamingo/03.jpg'),
        alt: 'Handcrafted Flamingo grapefruit cocktail served alongside culinary pairing',
        width: 1024,
        height: 682,
      },
      {
        src: withBasePath('/images/collaborations/flamingo/04.jpg'),
        alt: 'Creamy signature cocktail garnished with edible magenta flower on slate surface',
        width: 1024,
        height: 682,
      },
      {
        src: withBasePath('/images/collaborations/flamingo/05.jpg'),
        alt: 'Bartender pouring Flamingo Litchi syrup into glass pitcher behind the bar',
        width: 682,
        height: 1024,
      },
      {
        src: withBasePath('/images/collaborations/flamingo/06.jpg'),
        alt: 'Omega Cocktails bartenders preparing cocktails with Flamingo syrup behind the bar',
        width: 1024,
        height: 682,
      },
      {
        src: withBasePath('/images/collaborations/flamingo/07.jpg'),
        alt: 'Live beverage showcase presenting purple cocktail mixed with Flamingo syrup',
        width: 1024,
        height: 682,
      },
      {
        src: withBasePath('/images/collaborations/flamingo/08.jpg'),
        alt: 'Flamingo Green Melon, Litchi, Jamun, and Triple Sec bottles styled in warm bar light',
        width: 1024,
        height: 682,
      },
      {
        src: withBasePath('/images/collaborations/flamingo/09.jpg'),
        alt: 'Flamingo citrus cooler served with fresh salad on wooden table',
        width: 1024,
        height: 682,
      },
    ],
  },
] as const;

export function getCollaborationBySlug(slug: string): CollaborationEntry | undefined {
  return COLLABORATIONS.find((entry) => entry.slug === slug);
}

export function getOtherCollaboration(slug: string): CollaborationEntry | undefined {
  return COLLABORATIONS.find((entry) => entry.slug !== slug);
}
