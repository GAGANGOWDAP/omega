import { CORE_SERVICES, type ServiceSummary } from '@/data/services';
import { EDITORIAL_PHOTOS, type EditorialAsset } from '@/lib/assets';

export type ServiceAccentTone = 'lime' | 'amber' | 'teal' | 'coral' | 'plum';

const SERVICE_VISUAL_MAP: Record<string, { photoId: string; tone: ServiceAccentTone }> = {
  'bar-consultancy': { photoId: 'dbb-14', tone: 'lime' },
  'bar-setup-design': { photoId: 'dbb-7', tone: 'amber' },
  'brewery-taproom-setup': { photoId: 'dbb-10', tone: 'teal' },
  'event-organisation': { photoId: 'dbb-4', tone: 'coral' },
  'bartending-services': { photoId: 'dbb-1', tone: 'plum' },
  'staff-training': { photoId: 'dbb-16', tone: 'lime' },
};

const PHOTOS_BY_ID = new Map(EDITORIAL_PHOTOS.map((photo) => [photo.id, photo]));

/**
 * Finds a single hospitality service record by URL slug from CORE_SERVICES.
 */
export function getServiceBySlug(slug: string): ServiceSummary | undefined {
  return CORE_SERVICES.find((service) => service.slug === slug);
}

/**
 * Resolves the verified Omega photograph and colour-block accent tone for a service slug.
 */
export function getServiceVisual(slug: string): {
  photo: EditorialAsset | undefined;
  tone: ServiceAccentTone;
} {
  const entry = SERVICE_VISUAL_MAP[slug];
  if (!entry) {
    return { photo: undefined, tone: 'teal' };
  }
  return {
    photo: PHOTOS_BY_ID.get(entry.photoId),
    tone: entry.tone,
  };
}

/**
 * Returns wrap-around previous and next hospitality services for /services/[slug].
 */
export function getAdjacentServices(slug: string): {
  previous: ServiceSummary;
  next: ServiceSummary;
} {
  const idx = Math.max(
    0,
    CORE_SERVICES.findIndex((service) => service.slug === slug)
  );
  return {
    previous: CORE_SERVICES[(idx - 1 + CORE_SERVICES.length) % CORE_SERVICES.length],
    next: CORE_SERVICES[(idx + 1) % CORE_SERVICES.length],
  };
}
