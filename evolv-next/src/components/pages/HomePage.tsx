import Link from 'next/link';
import { getContent } from '@/content';
import { SITE, SITE_URL, absoluteUrl, routePath, whatsappLink, type Lang } from '@/lib/site';
import { SiteShell } from '../SiteShell';
import { HeroBackground } from '../HeroBackground';
import { Reveal } from '../Reveal';
import { ArrowIcon } from '../Icons';
import { JsonLd } from '../JsonLd';

export function HomePage({ lang }: { lang: Lang }) {
  const c = getContent(lang);
  const num = (i: number) => String(i + 1).padStart(2, '0');

  return (
    <SiteShell lang={lang} c={c} routeKey="home">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Organization',
              '@id': `${SITE_URL}/#organization`,
              name: SITE.name,
              url: absoluteUrl('/'),
              logo: `${SITE_URL}/favicon.svg`,
              email: SITE.email,
              sameAs: [SITE.linkedin, SITE.instagram, SITE.x],
            },
            {
              '@type': 'WebSite',
              '@id': `${SITE_URL}/#website`,
              url: absoluteUrl('/'),
              name: SITE.name,
              inLanguage: ['en', 'ar'],
              publisher: { '@id': `${SITE_URL}/#organization` },
            },
          ],
        }}
      />

      <section className="hero" aria-labelledby="hero-title">
        <HeroBackground />
        <div className="container hero__content">
          <h1 id="hero-title" className="hero__title">
            {c.hero.headline}
          </h1>
          <div className="hero__actions">
            <Link href={routePath(lang, 'contact')} className="btn btn--light">
              {c.hero.primaryCta}
              <ArrowIcon />
            </Link>
            <Link href={routePath(lang, 'work')} className="btn btn--ghost">
              {c.hero.secondaryCta}
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--dark intro">
        <div className="container intro__grid">
          <Reveal>
            <p className="intro__text">{c.intro.text}</p>
          </Reveal>
          <Reveal delay={120}>
            <p className="intro__note">{c.intro.note}</p>
          </Reveal>
        </div>
      </section>

      <section className="section section--light" aria-labelledby="services-title">
        <div className="container split">
          <Reveal className="split__head">
            <p className="eyebrow">{c.servicesOverview.eyebrow}</p>
            <h2 id="services-title" className="h2">
              {c.servicesOverview.title}
            </h2>
            <Link href={routePath(lang, 'services')} className="link-arrow">
              {c.servicesOverview.cta}
              <ArrowIcon />
            </Link>
          </Reveal>
          <ul className="list-rows">
            {c.servicesOverview.items.map((s, i) => (
              <Reveal as="li" key={s.id} delay={i * 60} className="row">
                <Link href={`${routePath(lang, 'services')}#${s.id}`} className="row__link">
                  <span className="row__num">{num(i)}</span>
                  <span className="row__body">
                    <span className="row__title">{s.title}</span>
                    <span className="row__text">{s.summary}</span>
                  </span>
                  <span className="row__arrow">
                    <ArrowIcon />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--dark" aria-labelledby="work-title">
        <div className="container">
          <Reveal className="section__head">
            <p className="eyebrow">{c.work.eyebrow}</p>
            <h2 id="work-title" className="h2">
              {c.work.title}
            </h2>
          </Reveal>
          <Reveal>
            <ProjectCard lang={lang} />
          </Reveal>
          <Reveal className="section__foot">
            <Link href={routePath(lang, 'work')} className="link-arrow">
              {c.work.homeCta}
              <ArrowIcon />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section section--deep" aria-labelledby="why-title">
        <div className="container split">
          <Reveal className="split__head">
            <p className="eyebrow">{c.why.eyebrow}</p>
            <h2 id="why-title" className="h2">
              {c.why.title}
            </h2>
          </Reveal>
          <ul className="list-cols">
            {c.why.items.map((w, i) => (
              <Reveal as="li" key={w.title} delay={i * 80} className="col">
                <h3 className="h3">{w.title}</h3>
                <p>{w.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--light" aria-labelledby="process-title">
        <div className="container">
          <Reveal className="section__head">
            <p className="eyebrow">{c.process.eyebrow}</p>
            <h2 id="process-title" className="h2">
              {c.process.title}
            </h2>
          </Reveal>
          <ol className="steps">
            {c.process.steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 80} className="step">
                <span className="step__num">{num(i)}</span>
                <h3 className="h3">{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--dark" aria-labelledby="faq-title">
        <div className="container split">
          <Reveal className="split__head">
            <p className="eyebrow">{c.faq.eyebrow}</p>
            <h2 id="faq-title" className="h2">
              {c.faq.title}
            </h2>
          </Reveal>
          <Reveal className="faq">
            {c.faq.items.map((f) => (
              <details key={f.question} className="faq__item">
                <summary className="faq__question">{f.question}</summary>
                <p className="faq__answer">{f.answer}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>

      <CtaBand lang={lang} />
    </SiteShell>
  );
}

export function ProjectCard({ lang }: { lang: Lang }) {
  const c = getContent(lang);
  const p = c.work.project;
  return (
    <article className="project">
      <div className="project__art" aria-hidden="true">
        <span className="project__mark">{p.name}</span>
      </div>
      <div className="project__body">
        <p className="project__tag">{c.work.conceptTag}</p>
        <h3 className="project__name">{p.name}</h3>
        <p className="project__type">{p.type}</p>
        <p className="project__text">{p.description}</p>
        <a
          className="btn btn--outline"
          href={SITE.ironHouseUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {p.cta}
          <ArrowIcon />
        </a>
      </div>
    </article>
  );
}

export function CtaBand({ lang }: { lang: Lang }) {
  const c = getContent(lang);
  return (
    <section className="cta" aria-labelledby="cta-title">
      <div className="container cta__inner">
        <Reveal>
          <h2 id="cta-title" className="cta__title">
            {c.cta.title}
          </h2>
        </Reveal>
        <Reveal delay={100} className="cta__actions">
          <Link href={routePath(lang, 'contact')} className="btn btn--light">
            {c.cta.button}
            <ArrowIcon />
          </Link>
          <a
            className="btn btn--ghost"
            href={whatsappLink(c.cta.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
          >
            {c.cta.whatsapp}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
