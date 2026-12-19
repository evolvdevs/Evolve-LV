import Link from 'next/link';
import type { Metadata } from 'next';
import { getContent } from '@/content';
import { routePath } from '@/lib/site';
import { SiteShell } from '@/components/SiteShell';
import { ArrowIcon } from '@/components/Icons';

export const metadata: Metadata = {
  title: { absolute: 'Page not found | EVOLV Software Studio' },
  robots: { index: false, follow: false },
};

export default function NotFound() {
  const en = getContent('en');
  const ar = getContent('ar');
  return (
    <SiteShell lang="en" c={en} routeKey="notFound">
      <section className="notfound">
        <div className="container">
          <p className="notfound__code">404</p>
          <h1 className="page-head__title">{en.notFound.title}</h1>
          <p className="page-head__lead">{en.notFound.text}</p>
          <p className="page-head__lead" lang="ar" dir="rtl">
            {ar.notFound.text}
          </p>
          <div className="hero__actions">
            <Link href={routePath('en', 'home')} className="btn btn--light">
              {en.notFound.home}
              <ArrowIcon />
            </Link>
            <Link href={routePath('ar', 'home')} className="btn btn--ghost" lang="ar">
              {ar.notFound.home}
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
