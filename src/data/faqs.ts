export type FaqCategory =
  | 'Products & Syrups'
  | 'Hospitality Services'
  | 'Bartending Academy'
  | 'General Enquiries';

export interface VerifiedFaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
  link?: {
    label: string;
    href: string;
  };
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  'Products & Syrups',
  'Hospitality Services',
  'Bartending Academy',
  'General Enquiries',
];

/**
 * Verified FAQ records cross-checked against Omega Cocktails confirmed business decisions,
 * SYRUP_PRODUCTS, CORE_SERVICES, ACADEMY_PILLARS, and SITE_CONFIG.
 * Legacy source FAQs containing Mumbai headquarters references, unverified founding/metrics/awards/clients,
 * INR pricing, delivery/cancellation timelines, Swiggy/Zepto/WhatsApp, shelf life, certifications,
 * and wholesale terms have been excluded until verified.
 */
export const VERIFIED_FAQS: VerifiedFaqItem[] = [
  {
    id: 'products-flavours',
    category: 'Products & Syrups',
    question: 'What cocktail syrup flavours does Omega Cocktails offer?',
    answer:
      'Omega Cocktails offers a 21-flavour syrup portfolio spanning Jamun, Green Apple, Blue Curaçao, Pandan, Grenadine, Litchi, Irish Cream, Peach, Cinnamon, Coconut, Limoncello, Triple Sec, Guava Chilli, Paloma (Grapefruit), Cucumber, Raspberry, Strawberry, Pineapple, Cherry, Watermelon, and Green Melon.',
    link: { label: 'View All 21 Syrups', href: '/products' },
  },
  {
    id: 'products-pack-size',
    category: 'Products & Syrups',
    question: 'What pack size is confirmed for Omega Cocktails syrups?',
    answer:
      'Every flavour in the Omega Cocktails catalogue is presented in the brochure-confirmed 750 ml professional pack size for cocktails, mocktails, and hospitality beverage programmes.',
    link: { label: 'Browse Syrup Collection', href: '/products' },
  },
  {
    id: 'products-enquiry-model',
    category: 'Products & Syrups',
    question: 'Can I order Omega Cocktails syrups directly through an online shopping cart?',
    answer:
      'No. The Omega Cocktails website is an enquiry-led product and hospitality showcase with no online cart, checkout, or direct e-commerce ordering. You can prepare a Product Enquiry on our Contact page.',
    link: { label: 'Prepare Product Enquiry', href: '/contact?product=jamun-syrup' },
  },
  {
    id: 'services-custom-menu',
    category: 'Hospitality Services',
    question: 'Can Omega Cocktails create a custom bar concept or cocktail menu?',
    answer:
      'Yes. Our Bar Consultancy service covers end-to-end bar strategy including concept development, menu design, vendor sourcing, and SOP creation for hospitality venues, while Brewery & Taproom Setup also supports recipe development.',
    link: { label: 'Explore Bar Consultancy', href: '/services/bar-consultancy' },
  },
  {
    id: 'services-disciplines',
    category: 'Hospitality Services',
    question: 'What hospitality services does Omega Cocktails provide?',
    answer:
      'Omega Cocktails operates six dedicated hospitality service disciplines: Bar Consultancy, Bar Setup & Design, Brewery & Taproom Setup, Event Organisation, Bartending Services, and Staff Training.',
    link: { label: 'Explore Hospitality Services', href: '/services' },
  },
  {
    id: 'services-events-setup',
    category: 'Hospitality Services',
    question: 'What types of events and bar setups are supported?',
    answer:
      'Event Organisation covers corporate events, weddings, private celebrations, and pop-up bars. Bartending Services provides event bartenders, flair bartenders, cocktail specialists, and full bar teams, alongside Bar Setup & Design covering interior planning, equipment sourcing, layout design, and installation support.',
    link: { label: 'Explore Event Organisation', href: '/services/event-organisation' },
  },
  {
    id: 'academy-workshops',
    category: 'Bartending Academy',
    question: 'Can I attend a Weekend Workshop without enrolling in full courses?',
    answer:
      'Yes. Omega Bartending Academy offers Weekend Workshops as focused half-day sessions covering gin, whisky blending, rum appreciation, craft beer pairing, mocktails, and home bar setup for both enthusiasts and working professionals.',
    link: { label: 'View Weekend Workshops', href: '/academy/workshops' },
  },
  {
    id: 'academy-programmes',
    category: 'Bartending Academy',
    question: 'What training programmes are offered at Omega Bartending Academy?',
    answer:
      'Omega Bartending Academy comprises three training pillars: Structured Courses (six tracks covering Basic Bartending, Advanced Mixology, Craft Cocktails & Molecular, Flair Bartending, Wine & Spirits Fundamentals, and Bar Management), Weekend Workshops, and Practical Assessments focused on classical technique, Indian flavour philosophy, and bar-floor readiness.',
    link: { label: 'Explore Omega Academy', href: '/academy' },
  },
  {
    id: 'general-location',
    category: 'General Enquiries',
    question: 'Where is Omega Cocktails based?',
    answer:
      'Omega Cocktails is headquartered in Bengaluru, Karnataka, India across its 21-flavour syrup collection, hospitality services, and bartending academy. Detailed street address details are withheld until formally confirmed.',
    link: { label: 'View Contact Details', href: '/contact' },
  },
  {
    id: 'general-how-to-enquire',
    category: 'General Enquiries',
    question: 'How can I contact Omega Cocktails for product, service, or academy enquiries?',
    answer:
      'You can prepare an enquiry directly using the Enquiry Composer on our Contact page by selecting Product Enquiry, Hospitality Services, Academy & Training, or General Enquiry. Direct telephone and recipient email channels will appear once formally confirmed.',
    link: { label: 'Open Enquiry Composer', href: '/contact' },
  },
  {
    id: 'services-bengaluru-bartending',
    category: 'Hospitality Services',
    question: 'What bartending services does Omega Cocktails offer in Bengaluru?',
    answer:
      'From Bengaluru, Karnataka, India, Omega Cocktails provides Bartending Services including trained event bartenders, flair bartenders, cocktail specialists, and full bar teams, alongside Event Organisation, Bar Consultancy, Bar Setup & Design, Brewery & Taproom Setup, and Staff Training.',
    link: { label: 'Explore Bartending Services', href: '/services/bartending-services' },
  },
  {
    id: 'services-house-party-bengaluru',
    category: 'Hospitality Services',
    question: 'Can I book bartending services for a house party in Bengaluru?',
    answer:
      'Omega Cocktails supports private celebrations, weddings, corporate events, and pop-up bars through Event Organisation and Bartending Services. If you are planning a house party in Bengaluru, please submit an enquiry on our Contact page so our team can confirm scope and availability for your venue.',
    link: { label: 'Enquire About Event Bartending', href: '/contact?service=bartending-services' },
  },
  {
    id: 'services-private-home-events',
    category: 'Hospitality Services',
    question: 'Does Omega Cocktails provide bartenders for private home events?',
    answer:
      'Our Event Organisation and Bartending Services cover private celebrations and pop-up bars in Bengaluru. Specific residential or home bartender services depend on event requirements and venue setup—use the Enquiry Composer on our Contact page to confirm details with our team.',
    link: { label: 'Explore Event Organisation', href: '/services/event-organisation' },
  },
  {
    id: 'academy-bengaluru-courses',
    category: 'Bartending Academy',
    question: 'Does Omega Cocktails offer professional bartending courses in Bengaluru?',
    answer:
      'Yes. Omega Bartending Academy in Bengaluru offers Structured Courses across six tracks, Weekend Workshops, and Practical Assessments designed for aspiring bartenders, hospitality professionals, and enthusiasts.',
    link: { label: 'View Structured Courses', href: '/academy/courses' },
  },
  {
    id: 'academy-course-curriculum',
    category: 'Bartending Academy',
    question: 'What will I learn in a professional bartending course?',
    answer:
      'Across our Structured Courses at Omega Bartending Academy, tracks cover Basic Bartending, Advanced Mixology, Craft Cocktails & Molecular, Flair Bartending, Wine & Spirits Fundamentals, and Bar Management, with a focus on classical technique, Indian flavour philosophy, and bar-floor readiness.',
    link: { label: 'Explore Omega Academy', href: '/academy' },
  },
  {
    id: 'academy-professional-bartender-role',
    category: 'Bartending Academy',
    question: 'What does a professional bartender do?',
    answer:
      'A professional bartender prepares balanced cocktails and mocktails, manages bar station setup and service flow, delivers attentive guest hospitality, and maintains consistency and operational standards behind the bar—skills taught across our Bartending Services and Omega Bartending Academy programmes.',
    link: { label: 'Explore Bartending Academy', href: '/academy' },
  },
];
