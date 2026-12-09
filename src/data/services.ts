export interface ServiceSummary {
  id: string;
  slug: string;
  number: string;
  name: string;
  shortDesc: string;
  features: string[];
}

/**
 * Core hospitality & consultancy services preserved from Omega source (services.js).
 * Excludes unverified INR pricing, picsum.photos URLs, and unverified bartender profiles.
 */
export const CORE_SERVICES: ServiceSummary[] = [
  {
    id: 'bar-consultancy',
    slug: 'bar-consultancy',
    number: '01',
    name: 'Bar Consultancy',
    shortDesc:
      'End-to-end bar strategy, menu design, and operations consulting for new and existing hospitality venues.',
    features: ['Concept Development', 'Menu Design', 'Vendor Sourcing', 'SOP Creation'],
  },
  {
    id: 'bar-setup-design',
    slug: 'bar-setup-design',
    number: '02',
    name: 'Bar Setup & Design',
    shortDesc:
      'Complete bar layout planning, equipment sourcing, and installation support built for service flow.',
    features: ['Interior Planning', 'Equipment Sourcing', 'Layout Design', 'Installation Support'],
  },
  {
    id: 'brewery-taproom-setup',
    slug: 'brewery-taproom-setup',
    number: '03',
    name: 'Brewery & Taproom Setup',
    shortDesc:
      'Taproom planning, equipment selection, recipe development, and operational launch support.',
    features: ['Equipment Selection', 'Recipe Development', 'Taproom Design', 'Launch Support'],
  },
  {
    id: 'event-organisation',
    slug: 'event-organisation',
    number: '04',
    name: 'Event Organisation',
    shortDesc:
      'Tailored bar experiences for corporate events, weddings, private celebrations, and brand activations.',
    features: ['Corporate Events', 'Weddings', 'Private Parties', 'Pop-up Bars'],
  },
  {
    id: 'bartending-services',
    slug: 'bartending-services',
    number: '05',
    name: 'Bartending Services',
    shortDesc:
      'Trained bartenders, cocktail specialists, and bar teams available for events and ongoing operations.',
    features: ['Event Bartenders', 'Flair Bartenders', 'Cocktail Specialists', 'Full Bar Teams'],
  },
  {
    id: 'staff-training',
    slug: 'staff-training',
    number: '06',
    name: 'Staff Training',
    shortDesc:
      'Structured in-house bartending and beverage service training programmes for hotels and restaurants.',
    features: ['Custom Curriculum', 'On-site Training', 'Cocktail Skills', 'Guest Service'],
  },
];
