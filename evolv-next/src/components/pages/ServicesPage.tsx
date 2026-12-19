import Link from 'next/link';
import { getContent } from '@/content';
import { routePath, type Lang } from '@/lib/site';
import { SiteShell } from '../SiteShell';
import { Reveal } from '../Reveal';
import { ArrowIcon } from '../Icons';
import { CtaBand } from './HomePage';

export function ServicesPage({ lang }: { lang: Lang }) {
  const c = getContent(lang);
  const p = c.servicesPage;
  return (
    <SiteShell lang={lang} c={c} routeKey="services">
      <header className="page-head page-head--dark">
        <div className="container">
          <p className="eyebrow">{p.eyebrow}</p>
          <h1 className="page-head__title">{p.title}</h1>
          <p className="page-head__lead">{p.lead}</p>
        </div>
      </header>

      {p.items.map((s, i) => (
        <section
          key={s.id}
          id={s.id}
          className={`section service ${i % 2 === 0 ? 'section--light' : 'section--dark'}`}
          aria-labelledby={`${s.id}-title`}
        >
          <div className="container service__grid">
            <Reveal className="service__head">
              <span className="service__num">{String(i + 1).padStart(2, '0')}</span>
              <h2 id={`${s.id}-title`} className="h2">
                {s.title}
              </h2>
              <p className="service__problem">
                <strong>{s.problemLabel}</strong>
                {s.problem}
              </p>
            </Reveal>
            <Reveal delay={100} className="service__detail">
              <div>
                <h3 className="service__label">{s.involvesLabel}</h3>
                <ul className="ticks">
                  {s.involves.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="service__label">{s.receiveLabel}</h3>
                <ul className="ticks">
                  {s.receive.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
              {s.example && (
                <p className="service__example">
                  <span>{p.exampleLabel}:</span>{' '}
                  <Link href={routePath(lang, 'work')}>{s.example}</Link>
                </p>
              )}
            </Reveal>
          </div>
        </section>
      ))}

      <CtaBand lang={lang} />
    </SiteShell>
  );
}
