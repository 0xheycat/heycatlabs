import type { MetadataRoute } from 'next';
import { site } from '@/data/site';
import { SITE_URL } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const workPages: MetadataRoute.Sitemap = site.systems
    .filter((system) => Boolean(system.caseStudyHref))
    .map((system) => ({
      url: `${SITE_URL}${system.caseStudyHref}`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    }));

  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...workPages,
  ];
}
