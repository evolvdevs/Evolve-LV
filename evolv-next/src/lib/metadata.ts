import type { Metadata } from 'next';
import { getContent } from '@/content';
import { SITE, SITE_URL, routePath, type Lang, type RouteKey } from './site';

/** Builds page metadata: title, description, canonical, hreflang, Open Graph, Twitter. */
export function buildMetadata(lang: Lang, key: RouteKey): Metadata {
  const c = getContent(lang);
  const { title, description } = c.meta[key];
  const path = routePath(lang, key);

  return {
    metadataBase: new URL(SITE_URL),
    title: { absolute: title },
    description,
    alternates: {
      canonical: path,
      languages: {
        en: routePath('en', key),
        ar: routePath('ar', key),
        'x-default': routePath('en', key),
      },
    },
    openGraph: {
      type: 'website',
      siteName: SITE.name,
      title,
      description,
      url: path,
      locale: c.locale,
      alternateLocale: [lang === 'ar' ? 'en_US' : 'ar_AR'],
      images: [
        { url: '/og-image.png', width: 1200, height: 630, alt: SITE.name },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/og-image.png'],
    },
  };
}
