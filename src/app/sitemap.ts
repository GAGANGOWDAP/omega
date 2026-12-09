import type { MetadataRoute } from 'next';
import { COLLABORATIONS } from '@/data/collaborations';
import { CORE_SERVICES } from '@/data/services';
import { getAcademyProgrammes } from '@/lib/academy';
import { canonicalUrl } from '@/lib/seo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-12-07');

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: canonicalUrl('/'), lastModified, changeFrequency: 'weekly', priority: 1.0 },
    { url: canonicalUrl('/products'), lastModified, changeFrequency: 'weekly', priority: 0.9 },
    { url: canonicalUrl('/services'), lastModified, changeFrequency: 'monthly', priority: 0.9 },
    { url: canonicalUrl('/academy'), lastModified, changeFrequency: 'monthly', priority: 0.9 },
    { url: canonicalUrl('/about'), lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: canonicalUrl('/faq'), lastModified, changeFrequency: 'monthly', priority: 0.75 },
    { url: canonicalUrl('/contact'), lastModified, changeFrequency: 'monthly', priority: 0.8 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = CORE_SERVICES.map((service) => ({
    url: canonicalUrl(`/services/${service.slug}`),
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const academyRoutes: MetadataRoute.Sitemap = getAcademyProgrammes().map((programme) => ({
    url: canonicalUrl(`/academy/${programme.slug}`),
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const collaborationRoutes: MetadataRoute.Sitemap = COLLABORATIONS.map((collab) => ({
    url: canonicalUrl(`/collaborations/${collab.slug}`),
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  return [...staticRoutes, ...serviceRoutes, ...academyRoutes, ...collaborationRoutes];
}
