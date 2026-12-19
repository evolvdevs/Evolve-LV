import Link from 'next/link';
import type { Content } from '@/content';
import { LogoMark } from './Logo';
import { SITE, ROUTE_KEYS, routePath, whatsappLink, type Lang } from '@/lib/site';

export function Footer({ lang, c }: { lang: Lang; c: Content }) {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Link href={routePath(lang, 'home')} className="logo" aria-label="EVOLV Software Studio">
            <LogoMark size={30} />
            <span className="logo__word">EVOLV</span>
          </Link>
          <p className="footer__descriptor">{c.brand.descriptor}</p>
          <p className="footer__text">{c.brand.description}</p>
        </div>

        <nav className="footer__col" aria-label={c.footer.explore}>
          <h2 className="footer__title">{c.footer.explore}</h2>
          <ul>
            {ROUTE_KEYS.map((k) => (
              <li key={k}>
                <Link href={routePath(lang, k)}>{c.nav.items[k]}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__col">
          <h2 className="footer__title">{c.footer.contact}</h2>
          <ul>
            <li>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </li>
            <li>
              <a
                href={whatsappLink(c.whatsappFloat.message)}
                target="_blank"
                rel="noopener noreferrer"
              >
                {c.contactPage.whatsappLabel}: <bdi dir="ltr">{SITE.whatsappDisplay}</bdi>
              </a>
            </li>
          </ul>
          <h2 className="footer__title footer__title--spaced">{c.footer.follow}</h2>
          <ul>
            <li>
              <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
                {c.footer.linkedin}
              </a>
            </li>
            <li>
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer">
                {c.footer.instagram}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="container footer__bottom">
        <p>
          © {year} {c.footer.rights}
        </p>
      </div>
    </footer>
  );
}
