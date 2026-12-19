import type { MetadataRoute } from 'next';
import { ROUTE_KEYS, SITE_URL, routePath } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return ROUTE_KEYS.flatMap((key) =>
    (['en', 'ar'] as const).map((lang) => ({
      url: `${SITE_URL}${routePath(lang, key) === '/' ? '' : routePath(lang, key)}`,
      lastModified: now,
      changeFrequency: key === 'home' ? ('monthly' as const) : ('yearly' as const),
      priority: key === 'home' ? 1 : 0.7,
      alternates: {
        languages: {
          en: `${SITE_URL}${routePath('en', key) === '/' ? '' : routePath('en', key)}`,
          ar: `${SITE_URL}${routePath('ar', key)}`,
        },
      },
    })),
  );
}
