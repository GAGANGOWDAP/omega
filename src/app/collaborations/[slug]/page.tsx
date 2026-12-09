import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CollaborationPageLayout } from '@/components/marketing/CollaborationPageLayout';
import {
  COLLABORATIONS,
  getCollaborationBySlug,
  getOtherCollaboration,
} from '@/data/collaborations';
import { buildPageMetadata } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';

interface CollaborationPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return COLLABORATIONS.map((entry) => ({
    slug: entry.slug,
  }));
}

export async function generateMetadata({
  params,
}: CollaborationPageProps): Promise<Metadata> {
  const { slug } = await params;
  const collaboration = getCollaborationBySlug(slug);

  if (!collaboration) {
    return {
      title: 'Collaboration Not Found',
    };
  }

  return buildPageMetadata({
    title: `${collaboration.title} — Omega Marketing`,
    description: `${collaboration.collaboration} (${collaboration.category}) by ${SITE_CONFIG.brandName}. ${collaboration.description}`,
    path: `/collaborations/${collaboration.slug}`,
    image: collaboration.coverImage?.src,
  });
}

export default async function CollaborationDetailPage({ params }: CollaborationPageProps) {
  const { slug } = await params;
  const collaboration = getCollaborationBySlug(slug);

  if (!collaboration) {
    notFound();
  }

  const otherCollaboration = getOtherCollaboration(collaboration.slug);

  return (
    <CollaborationPageLayout
      collaboration={collaboration}
      otherCollaboration={otherCollaboration}
    />
  );
}
