import type { ReactNode } from 'react';
import type { Content } from '@/content';
import { ROUTE_KEYS, routePath, type Lang, type RouteKey } from '@/lib/site';
import { Header } from './Header';
import { Footer } from './Footer';
import { WhatsAppButton } from './WhatsAppButton';

interface SiteShellProps {
  lang: Lang;
  c: Content;
  routeKey: RouteKey | 'notFound';
  children: ReactNode;
}

export function SiteShell({ lang, c, routeKey, children }: SiteShellProps) {
  const other: Lang = lang === 'ar' ? 'en' : 'ar';
  const switchKey: RouteKey = routeKey === 'notFound' ? 'home' : routeKey;

  return (
    <>
      <a className="skip-link" href="#main">
        {c.nav.skip}
      </a>
      <Header
        homeHref={routePath(lang, 'home')}
        links={ROUTE_KEYS.map((k) => ({
          key: k,
          label: c.nav.items[k],
          href: routePath(lang, k),
          active: k === routeKey,
        }))}
        ctaLabel={c.nav.cta}
        ctaHref={routePath(lang, 'contact')}
        switchHref={routePath(other, switchKey)}
        switchLabel={c.nav.switchLabel}
        switchAria={c.nav.switchAria}
        switchLang={other}
        openMenu={c.nav.openMenu}
        closeMenu={c.nav.closeMenu}
        mainNav={c.nav.mainNav}
      />
      <main id="main">{children}</main>
      <Footer lang={lang} c={c} />
      <WhatsAppButton
        label={c.whatsappFloat.label}
        aria={c.whatsappFloat.aria}
        message={c.whatsappFloat.message}
      />
    </>
  );
}
