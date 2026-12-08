import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import ServiceDetailsPage from '@/components/pages/service-details-page';
import { ContentService } from '@/services/content.service';
import { SITE_CONTENT } from '@/constants/content';
import { findService, getServiceEntries } from '@/lib/site-content';

type Params = { slug: string };

export async function generateStaticParams(): Promise<Params[]> {
  return getServiceEntries(SITE_CONTENT).map((service) => ({
    slug: service.slug,
  }));
}

async function getService(slug: string) {
  try {
    const content = await ContentService.getContent();
    return findService(content?.siteContent, slug)?.section;
  } catch {
    return findService(SITE_CONTENT, slug)?.section;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Params | Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getService(slug);

  if (!service) {
    return { title: 'Service not found' };
  }

  return {
    title: service.title,
    description: service.subtitle,
  };
}

export default async function ServiceSlugPage({
  params,
}: {
  params: Params | Promise<Params>;
}) {
  const { slug } = await params;
  const service = await getService(slug);

  if (!service) {
    notFound();
  }

  return <ServiceDetailsPage slug={slug} initialSection={service} />;
}
