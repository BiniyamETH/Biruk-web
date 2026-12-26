import { SiteLink } from './SiteLink';

export function BusinessLinks({ links }: { links: { href: string; label: string }[] }) {
  return (
    <div className="business-links">
      {links.map(({ href, label }) => (
        <SiteLink key={href} href={href}>
          {`${label} →`}
        </SiteLink>
      ))}
    </div>
  );
}
