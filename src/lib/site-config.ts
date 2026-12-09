export interface NavLinkItem {
  label: string;
  href: string;
}

export interface NavGroup {
  label: string;
  href: string;
  pillar: 'products' | 'services' | 'brand';
  items: NavLinkItem[];
}

/**
 * Confirmed business scope & brand configuration for Omega Cocktails.
 * - Official HQ: Bengaluru, Karnataka, India (street address & coordinates unresolved).
 * - Equal importance for Products (syrups) and Services (consultancy, setup, events, academy).
 * - No shopping cart, Add to Cart, or checkout.
 * - No Wholesale page.
 * - No Blog page.
 * - Recipes strictly gated until verified Omega recipes are supplied and approved.
 */
export const BASE_PATH = '/omega';

export function withBasePath(path: string): string {
  if (!path || path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:')) {
    return path;
  }
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (normalized === BASE_PATH || normalized.startsWith(`${BASE_PATH}/`)) {
    return normalized;
  }
  return `${BASE_PATH}${normalized}`;
}

export const SITE_CONFIG = {
  brandName: 'Omega Cocktails',
  siteUrl: 'https://omegacocktails.com',
  brandWordmarkPrimary: 'Omega',
  brandWordmarkSecondary: 'Cocktails',
  tagline: 'Cocktail Syrups & Bar Consultancy',
  headquarters: 'Bengaluru, Karnataka, India',
  /** Unresolved items preserved explicitly so no fake placeholders are published */
  unresolved: {
    streetAddressConfirmed: false,
    coordinatesConfirmed: false,
    phoneConfirmed: false,
    socialsConfirmed: false,
    recipesApproved: false,
    backendFormsConfigured: false,
  },
  features: {
    shoppingCartEnabled: false,
    wholesalePageEnabled: false,
    blogPageEnabled: false,
    recipesEnabled: false,
  },
  contactEmail: 'mj@omegacocktails.com',
} as const;

/**
 * Top-level navigation groups giving equal prominence to both pillars:
 * 1) Products (Cocktail Syrups)
 * 2) Services (Bar Consultancy, Bar Setup, Brewery Setup, Events, Bartending, Training)
 * Plus Academy, Projects, Our Story, Contact, and Book a Bartender CTA.
 */
export const LEADING_NAV_LINK: NavLinkItem = {
  label: 'Products',
  href: '/products',
};

export const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Services',
    href: '/services',
    pillar: 'services',
    items: [
      { label: 'All Services', href: '/services' },
      { label: 'Bar Consultancy', href: '/services/bar-consultancy' },
      { label: 'Bar Setup & Design', href: '/services/bar-setup-design' },
      { label: 'Brewery & Taproom Setup', href: '/services/brewery-taproom-setup' },
      { label: 'Event Organisation', href: '/services/event-organisation' },
      { label: 'Bartending Services', href: '/services/bartending-services' },
      { label: 'Staff Training', href: '/services/staff-training' },
    ],
  },
  {
    label: 'Academy',
    href: '/academy',
    pillar: 'services',
    items: [
      { label: 'Academy Overview', href: '/academy' },
      { label: 'Courses', href: '/academy/courses' },
      { label: 'Workshops', href: '/academy/workshops' },
      { label: 'Practical Assessments', href: '/academy/assessments' },
    ],
  },
];

export const DIRECT_NAV_LINKS: NavLinkItem[] = [
  { label: 'About', href: '/about' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
];

export const PRIMARY_CTA: NavLinkItem = {
  label: 'MAKE AN ENQUIRY',
  href: '/contact?service=bartending-services',
};

export const FOOTER_COLUMNS = {
  productsAndAcademy: {
    title: 'Products & Academy',
    links: [
      { label: 'Cocktail Syrups (21)', href: '/products' },
      { label: 'Academy Overview', href: '/academy' },
      { label: 'Structured Courses', href: '/academy/courses' },
      { label: 'Weekend Workshops', href: '/academy/workshops' },
      { label: 'Practical Assessments', href: '/academy/assessments' },
    ],
  },
  servicesAndCompany: {
    title: 'Services & Enquiries',
    links: [
      { label: 'All Services', href: '/services' },
      { label: 'Bar Consultancy', href: '/services/bar-consultancy' },
      { label: 'Bar Setup & Design', href: '/services/bar-setup-design' },
      { label: 'Event Organisation', href: '/services/event-organisation' },
      { label: 'Bartending Services', href: '/services/bartending-services' },
      { label: 'About', href: '/about' },
      { label: 'FAQ', href: '/faq' },
      { label: 'Contact', href: '/contact' },
    ],
  },
} as const;
