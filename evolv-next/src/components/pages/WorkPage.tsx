import { getContent } from '@/content';
import type { Lang } from '@/lib/site';
import { SiteShell } from '../SiteShell';
import { Reveal } from '../Reveal';
import { ProjectCard, CtaBand } from './HomePage';

export function WorkPage({ lang }: { lang: Lang }) {
  const c = getContent(lang);
  return (
    <SiteShell lang={lang} c={c} routeKey="work">
      <header className="page-head page-head--dark">
        <div className="container">
          <p className="eyebrow">{c.workPage.eyebrow}</p>
          <h1 className="page-head__title">{c.workPage.title}</h1>
          <p className="page-head__lead">{c.workPage.lead}</p>
        </div>
      </header>
      <section className="section section--dark section--flush">
        <div className="container">
          <Reveal>
            <ProjectCard lang={lang} />
          </Reveal>
        </div>
      </section>
      <CtaBand lang={lang} />
    </SiteShell>
  );
}
