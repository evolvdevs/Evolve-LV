export type Lang = 'en' | 'ar';
export type RouteKey = 'home' | 'services' | 'work' | 'about' | 'contact';

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://evolv-studio.vercel.app'
).replace(/\/$/, '');

export const SITE = {
  name: 'EVOLV Software Studio',
  shortName: 'EVOLV',
  email: 'ahmed.s.elonaby.dev@gmail.com',
  whatsappNumber: '201275563252',
  whatsappDisplay: '+20 127 556 3252',
  linkedin: 'https://www.linkedin.com/in/evolv-studio-903324457',
  instagram: 'https://www.instagram.com/evolv.studio33',
  x: 'https://x.com/EvolvSoftware',
  ironHouseUrl: 'https://iron-house-alpha.vercel.app/index.html',
} as const;

const SLUGS: Record<RouteKey, string> = {
  home: '',
  services: 'services',
  work: 'work',
  about: 'about',
  contact: 'contact',
};

export const ROUTE_KEYS = Object.keys(SLUGS) as RouteKey[];

/** Relative URL of a page in a given language. English lives at the root, Arabic under /ar. */
export function routePath(lang: Lang, key: RouteKey): string {
  const slug = SLUGS[key];
  if (lang === 'ar') return slug ? `/ar/${slug}` : '/ar';
  return slug ? `/${slug}` : '/';
}

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path === '/' ? '' : path}`;
}

export function whatsappLink(message: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
