import { withBasePath } from '@/lib/site-config';

export interface AboutMilestone {
  year: string;
  title: string;
  desc: string;
}

export interface AboutVisionMissionItem {
  key: 'vision' | 'mission';
  symbol: string;
  title: string;
  statement: string;
}

export interface FounderJourneyItem {
  period: string;
  summary: string;
}

export interface FounderHighlightMetric {
  metric: string;
  detail: string;
}

export interface FounderRecognitionItem {
  title: string;
  context: string;
}

export interface AboutAward {
  title: string;
  year: string;
  org: string;
}

export interface AboutPrinciple {
  number: string;
  title: string;
  desc: string;
}

export const ABOUT_HERO_COPY = {
  eyebrow: 'OMEGA COCKTAILS · OUR STORY',
  title: 'Our Story',
  tagline: 'Built from passion. Shaped by craft. Driven by a love for the bar.',
} as const;

export const FOUNDER_STORY = {
  sectionHeading: 'THE PERSON BEHIND OMEGA',
  name: 'MANOJ ALPHONSE',
  roleTitle: 'Founder & Beverage Connoisseur',
  image: {
    src: withBasePath('/images/founder/manoj-alphonse.jpg'),
    alt: 'Manoj Alphonse, Founder & Beverage Connoisseur at Omega Cocktails',
    width: 682,
    height: 1024,
  },
  intro:
    'Manoj Alphonse brings extensive hands-on experience in bartending, mixology and hospitality operations. Beginning his professional journey in 2006, he has worked with leading hospitality establishments, developing cocktail menus, managing beverage programmes, training bartending teams and overseeing bar operations.',
  highlights: [
    {
      metric: '300+',
      detail: 'Unique cocktails and drinks developed.',
    },
    {
      metric: '38+',
      detail: 'Phoenix bars covered through beverage programme leadership.',
    },
    {
      metric: '60',
      detail: 'Bartenders recruited, trained and managed.',
    },
    {
      metric: '11',
      detail: 'Bar outlets established from scratch within one year.',
    },
  ] as readonly FounderHighlightMetric[],
  highlightsNote: "These figures relate to his Phoenix experience, not Omega's company statistics.",
  journey: [
    {
      period: '2006–2010',
      summary: 'Taj Savoy and Holiday Inn Gem Park, Ooty.',
    },
    {
      period: '2010–2015',
      summary: 'World Cuisine Network, Love Shack, Brick Lane Grill and Shiro UB City.',
    },
    {
      period: '2015–2021',
      summary: "Sherlock's, Baithak, Gawky Goose and Iron Hill.",
    },
    {
      period: '2021–2023',
      summary: 'Gatsby, Bangalore – Beverage Head.',
    },
    {
      period: '2023–2024',
      summary: 'Phoenix, Bellona Hospitality – Beverage Head & Master Mixologist.',
    },
  ] as readonly FounderJourneyItem[],
  recognition: [
    {
      title: 'Mojito Maestro',
      context: 'Bacardi, 2022.',
    },
    {
      title: 'Long Standing Award',
      context: 'JSM, 2015.',
    },
    {
      title: 'Best Service Excellence',
      context: 'JSM, 2014.',
    },
    {
      title: 'Maximum Guest Appreciation Award',
      context: 'Holiday Inn Gem Park, 2009.',
    },
  ] as readonly FounderRecognitionItem[],
  training:
    'Master of Tequila India, Jameson Whiskey Tasters, Skyy Vodka Global Flair Challenge, Beefeater London Gin School and training with Midori Global Brand Ambassador Manuel Terron.',
  expertise: [
    'Mixology',
    'Cocktail creation',
    'Beverage programme development',
    'Bar operations',
    'Team leadership',
    'Menu development',
  ] as readonly string[],
} as const;

/**
 * NOTE (Unverified Company Claims — Pending Business-Owner Confirmation):
 * The milestones below (including 2015 Mumbai / Rohan Mehta, 2018 New Delhi,
 * 500th Event, and 5,000+ students) are retained for layout/content review
 * and have not been independently verified against Omega Cocktails records.
 */
export const ABOUT_MILESTONES: readonly AboutMilestone[] = [
  {
    year: '2015',
    title: 'Founded in Mumbai',
    desc: "Rohan Mehta launched Omega Cocktails in Bandra West, Mumbai, with a vision to professionalise India's bar industry.",
  },
  {
    year: '2016',
    title: 'First 100 Students',
    desc: 'The Omega Bartending Academy enrolled its first 100 students within the first year, proving demand for quality bartending education.',
  },
  {
    year: '2018',
    title: 'Expanded to Delhi',
    desc: "Opened our first consultancy office in New Delhi, extending services to North India's booming hospitality market.",
  },
  {
    year: '2019',
    title: 'Launched Own Product Line',
    desc: "Introduced our signature range of cocktail syrups and blends — India's first premium, bar-grade cocktail ingredient brand.",
  },
  {
    year: '2021',
    title: '500th Event',
    desc: 'Celebrated a landmark 500th event managed by the Omega Events team, across weddings, corporate galas, and brand launches.',
  },
  {
    year: '2023',
    title: 'Went Pan-India',
    desc: 'Expanded operations to 15+ cities including Bangalore, Pune, Hyderabad, Chennai, Kochi, and Goa. 5,000+ students trained.',
  },
] as const;

export const ABOUT_VISION_MISSION: readonly AboutVisionMissionItem[] = [
  {
    key: 'vision',
    symbol: '◎',
    title: 'Our Vision',
    statement:
      'To be the definitive standard of bar excellence in India — and to take Indian cocktail culture to the world.',
  },
  {
    key: 'mission',
    symbol: '◉',
    title: 'Our Mission',
    statement:
      "To transform India's bar and hospitality industry through world-class training, cutting-edge consultancy, and thoughtfully crafted products.",
  },
] as const;

/**
 * NOTE (Unverified Company Recognition — Pending Business-Owner Confirmation):
 * These five entries are retained for verification and are kept separate from
 * Manoj Alphonse's personal recognition in FOUNDER_STORY. Do not treat as
 * independently verified company awards or NSDC certification without evidence.
 */
export const ABOUT_AWARDS: readonly AboutAward[] = [
  { title: 'Best Bar Consultancy', year: '2022', org: 'Mumbai Food & Beverage Awards' },
  { title: 'Top Bartending Academy India', year: '2023', org: 'Hospitality Excellence Awards' },
  { title: 'Excellence in Bar Education', year: '2022', org: 'NSDC India' },
  { title: 'Best Event Bar Service', year: '2024', org: 'India Events Industry Awards' },
  { title: 'Innovative Product of the Year', year: '2023', org: 'Indian Wine & Food Awards' },
] as const;

export const ABOUT_PHILOSOPHY: readonly AboutPrinciple[] = [
  {
    number: '01',
    title: 'Craft Above All',
    desc: 'Every cocktail we make, every bar we build, and every person we train is held to an uncompromising standard of craft excellence.',
  },
  {
    number: '02',
    title: 'Indian Soul, Global Standard',
    desc: "We are proudly Indian. Our inspiration comes from this land's rich culinary heritage — but our execution meets the world's highest benchmarks.",
  },
  {
    number: '03',
    title: 'People First',
    desc: 'Our business is built on relationships — with our clients, our students, and our team. We invest in people before we invest in anything else.',
  },
] as const;

export const ABOUT_CLOSING_CTA = {
  title: 'Ready to Work with Us?',
  description:
    "Whether you're opening a bar, planning an event, or looking to upskill your team — we'd love to hear from you.",
} as const;
