import { ACADEMY_PILLARS, type AcademyPillar } from '@/data/academy';
import { EDITORIAL_PHOTOS, type EditorialAsset } from '@/lib/assets';

export type AcademySlug = 'courses' | 'workshops' | 'assessments';
export type AcademyAccentTone = 'coral' | 'lime' | 'amber';

export interface AcademyProgrammeRecord {
  slug: AcademySlug;
  number: string;
  pillar: AcademyPillar;
  photo: EditorialAsset | undefined;
  tone: AcademyAccentTone;
  overviewHeading: string;
  overviewSub: string;
  verifiedFocusItems: readonly string[];
}

const SLUG_ORDER: readonly AcademySlug[] = ['courses', 'workshops', 'assessments'];

const SLUG_CONFIG: Record<
  AcademySlug,
  {
    pillarIndex: number;
    photoId: string;
    tone: AcademyAccentTone;
    overviewHeading: string;
    overviewSub: string;
    verifiedFocusItems: readonly string[];
  }
> = {
  courses: {
    pillarIndex: 0,
    photoId: 'dbb-14',
    tone: 'coral',
    overviewHeading: 'Course Tracks Overview',
    overviewSub: 'Six progressive tracks listed in the Omega Bartending Academy curriculum.',
    verifiedFocusItems: [
      'Basic Bartending',
      'Advanced Mixology',
      'Craft Cocktails & Molecular',
      'Flair Bartending',
      'Wine & Spirits Fundamentals',
      'Bar Management',
    ],
  },
  workshops: {
    pillarIndex: 1,
    photoId: 'dbb-4',
    tone: 'lime',
    overviewHeading: 'Workshop Sessions Overview',
    overviewSub:
      'Focused half-day sessions designed for both cocktail enthusiasts and working professionals.',
    verifiedFocusItems: [
      'Gin',
      'Whisky Blending',
      'Rum Appreciation',
      'Craft Beer Pairing',
      'Mocktails',
      'Home Bar Setup',
    ],
  },
  assessments: {
    pillarIndex: 2,
    photoId: 'dbb-16',
    tone: 'amber',
    overviewHeading: 'Practical Assessment Focus',
    overviewSub:
      'Core competencies emphasised across hands-on practical training and readiness evaluation.',
    verifiedFocusItems: [
      'Classical Technique',
      'Indian Flavour Philosophy',
      'Practical Bar-Floor Readiness',
    ],
  },
};

const PHOTOS_BY_ID = new Map(EDITORIAL_PHOTOS.map((photo) => [photo.id, photo]));

/**
 * Canonical ordered list of the three Omega Bartending Academy programmes
 * backed by ACADEMY_PILLARS as single source of truth.
 */
export function getAcademyProgrammes(): AcademyProgrammeRecord[] {
  return SLUG_ORDER.map((slug, idx) => {
    const cfg = SLUG_CONFIG[slug];
    return {
      slug,
      number: String(idx + 1).padStart(2, '0'),
      pillar: ACADEMY_PILLARS[cfg.pillarIndex],
      photo: PHOTOS_BY_ID.get(cfg.photoId),
      tone: cfg.tone,
      overviewHeading: cfg.overviewHeading,
      overviewSub: cfg.overviewSub,
      verifiedFocusItems: cfg.verifiedFocusItems,
    };
  });
}

/**
 * Returns a single academy programme record by URL slug, or undefined for unknown slugs.
 */
export function getAcademyProgrammeBySlug(slug: string): AcademyProgrammeRecord | undefined {
  return getAcademyProgrammes().find((item) => item.slug === slug);
}

/**
 * Returns wrap-around previous and next academy programmes for detail navigation.
 */
export function getAdjacentAcademyProgrammes(slug: AcademySlug): {
  previous: AcademyProgrammeRecord;
  next: AcademyProgrammeRecord;
} {
  const programmes = getAcademyProgrammes();
  const idx = Math.max(
    0,
    programmes.findIndex((item) => item.slug === slug)
  );
  return {
    previous: programmes[(idx - 1 + programmes.length) % programmes.length],
    next: programmes[(idx + 1) % programmes.length],
  };
}
