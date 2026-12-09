export interface AcademyPillar {
  title: string;
  desc: string;
  href: string;
  cta: string;
}

/**
 * Academy summary preserved from Omega source (Academy.jsx, Courses.jsx).
 * Excludes unverified alumni/placement statistics, external accreditation claims,
 * unverified INR pricing, and expired 2025 schedules.
 */
export const ACADEMY_PILLARS: AcademyPillar[] = [
  {
    title: 'Structured Courses',
    desc: 'Six progressive tracks covering Basic Bartending, Advanced Mixology, Craft Cocktails & Molecular, Flair Bartending, Wine & Spirits Fundamentals, and Bar Management.',
    href: '/academy/courses',
    cta: 'Explore Courses',
  },
  {
    title: 'Weekend Workshops',
    desc: 'Focused half-day sessions on gin, whisky blending, rum appreciation, craft beer pairing, mocktails, and home bar setup for enthusiasts and professionals.',
    href: '/academy/workshops',
    cta: 'Browse Workshops',
  },
  {
    title: 'Practical Assessments',
    desc: 'Hands-on training combining classical technique, Indian flavour philosophy, and practical bar-floor readiness.',
    href: '/academy/assessments',
    cta: 'View Programmes',
  },
];

export const BRAND_PRINCIPLES = [
  {
    number: '01',
    title: 'Craft Above All',
    desc: 'Every syrup we bottle, every bar we design, and every bartender we train is held to a disciplined standard of craft.',
  },
  {
    number: '02',
    title: 'Indian Soul, Global Standard',
    desc: 'Rooted in India’s rich botanical and culinary heritage while executing to contemporary international bar benchmarks.',
  },
  {
    number: '03',
    title: 'People First',
    desc: 'Built on enduring relationships with hospitality partners, event hosts, students, and bar teams behind the counter.',
  },
] as const;
