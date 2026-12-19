import { getContent } from '@/content';
import type { Lang } from '@/lib/site';
import { SiteShell } from '../SiteShell';
import { Reveal } from '../Reveal';
import { CtaBand } from './HomePage';

export function AboutPage({ lang }: { lang: Lang }) {
  const c = getContent(lang);
  const p = c.aboutPage;
  return (
    <SiteShell lang={lang} c={c} routeKey="about">
      <header className="page-head page-head--dark">
        <div className="container">
          <p className="eyebrow">{p.eyebrow}</p>
          <h1 className="page-head__title">{p.title}</h1>
          <p className="page-head__lead">{p.lead}</p>
        </div>
      </header>

      <section className="section section--light">
        <div className="container">
          <div className="about__list">
            {p.sections.map((s, i) => (
              <Reveal key={s.title} delay={i * 60} className="about__item">
                <span className="about__num">{String(i + 1).padStart(2, '0')}</span>
                <h2 className="h3">{s.title}</h2>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <Reveal className="section__head">
            <h2 className="h2">{p.principlesTitle}</h2>
          </Reveal>
          <ul className="principles">
            {p.principles.map((x, i) => (
              <Reveal as="li" key={x.title} delay={i * 70} className="principle">
                <h3 className="h3">{x.title}</h3>
                <p>{x.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand lang={lang} />
    </SiteShell>
  );
}
