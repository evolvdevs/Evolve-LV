'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { LogoMark } from './Logo';
import { ArrowIcon } from './Icons';

export interface HeaderLink {
  key: string;
  label: string;
  href: string;
  active: boolean;
}

interface HeaderProps {
  homeHref: string;
  links: HeaderLink[];
  ctaLabel: string;
  ctaHref: string;
  switchHref: string;
  switchLabel: string;
  switchAria: string;
  switchLang: string;
  openMenu: string;
  closeMenu: string;
  mainNav: string;
}

export function Header(props: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  const close = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    if (!open) return;

    const panel = panelRef.current;
    const focusables = () =>
      Array.from(
        panel?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? [],
      ).concat(toggleRef.current ? [toggleRef.current] : []);
    focusables()[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        close();
        return;
      }
      if (e.key !== 'Tab') return;
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const lastItem = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        lastItem.focus();
      } else if (!e.shiftKey && document.activeElement === lastItem) {
        e.preventDefault();
        first.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 960) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
      document.body.classList.remove('menu-open');
    };
  }, [open, close]);

  return (
    <header className={`header${scrolled ? ' header--solid' : ''}${open ? ' header--open' : ''}`}>
      <div className="header__inner container">
        <Link href={props.homeHref} className="logo" aria-label="EVOLV Software Studio">
          <LogoMark size={30} />
          <span className="logo__word">EVOLV</span>
        </Link>

        <div
          ref={panelRef}
          id="site-menu"
          className={`menu${open ? ' menu--open' : ''}`}
        >
          <nav aria-label={props.mainNav} className="menu__nav">
            <ul className="menu__list">
              {props.links.map((l) => (
                <li key={l.key}>
                  <Link
                    href={l.href}
                    className={`menu__link${l.active ? ' is-active' : ''}`}
                    aria-current={l.active ? 'page' : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="menu__actions">
            <Link
              href={props.switchHref}
              className="lang-switch"
              lang={props.switchLang}
              hrefLang={props.switchLang}
              aria-label={props.switchAria}
              onClick={() => setOpen(false)}
            >
              {props.switchLabel}
            </Link>
            <Link href={props.ctaHref} className="btn btn--light btn--sm" onClick={() => setOpen(false)}>
              {props.ctaLabel}
              <ArrowIcon />
            </Link>
          </div>
        </div>

        <Link
          href={props.switchHref}
          className="lang-switch header__lang"
          lang={props.switchLang}
          hrefLang={props.switchLang}
          aria-label={props.switchAria}
          onClick={() => setOpen(false)}
        >
          {props.switchLabel}
        </Link>

        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? props.closeMenu : props.openMenu}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="menu-toggle__bar" />
          <span className="menu-toggle__bar" />
        </button>
      </div>
    </header>
  );
}
