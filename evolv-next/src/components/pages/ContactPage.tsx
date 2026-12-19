import { getContent } from '@/content';
import { SITE, whatsappLink, type Lang } from '@/lib/site';
import { SiteShell } from '../SiteShell';
import { ContactForm } from '../ContactForm';
import { Reveal } from '../Reveal';

export function ContactPage({ lang }: { lang: Lang }) {
  const c = getContent(lang);
  const p = c.contactPage;
  return (
    <SiteShell lang={lang} c={c} routeKey="contact">
      <header className="page-head page-head--dark">
        <div className="container">
          <p className="eyebrow">{p.eyebrow}</p>
          <h1 className="page-head__title">{p.title}</h1>
          <p className="page-head__lead">{p.lead}</p>
        </div>
      </header>

      <section className="section section--dark section--flush">
        <div className="container contact__grid">
          <Reveal className="contact__form">
            <ContactForm c={c} lang={lang} />
          </Reveal>
          <Reveal delay={100} as="aside" className="contact__info">
            <h2 className="h3">{p.detailsTitle}</h2>
            <dl className="details">
              <div>
                <dt>{p.emailLabel}</dt>
                <dd>
                  <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                </dd>
              </div>
              <div>
                <dt>{p.whatsappLabel}</dt>
                <dd>
                  <a href={whatsappLink(p.whatsappMessage)} target="_blank" rel="noopener noreferrer">
                    <bdi dir="ltr">{SITE.whatsappDisplay}</bdi>
                  </a>
                </dd>
              </div>
              <div>
                <dt>{p.locationLabel}</dt>
                <dd>{p.location}</dd>
              </div>
              <div>
                <dt>{p.socialLabel}</dt>
                <dd className="details__social">
                  <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
                    {c.footer.linkedin}
                  </a>
                  <a href={SITE.instagram} target="_blank" rel="noopener noreferrer">
                    {c.footer.instagram}
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>
    </SiteShell>
  );
}
