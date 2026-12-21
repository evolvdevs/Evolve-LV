import type { Content } from '@/content';
import { SITE } from '@/lib/site';
import { InstagramIcon, LinkedInIcon, XIcon } from './Icons';

export function SocialLinks({ c }: { c: Content }) {
  const links = [
    { href: SITE.linkedin, label: c.footer.linkedin, Icon: LinkedInIcon },
    { href: SITE.instagram, label: c.footer.instagram, Icon: InstagramIcon },
    { href: SITE.x, label: c.footer.x, Icon: XIcon },
  ];
  return (
    <div className="social" dir="ltr">
      {links.map(({ href, label, Icon }) => (
        <a key={href} href={href} className="social__link" aria-label={label} title={label} target="_blank" rel="noopener noreferrer">
          <Icon />
        </a>
      ))}
    </div>
  );
}
