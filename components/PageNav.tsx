import { SiteLink } from './SiteLink';

interface NavTarget {
  href: string;
  label: string;
}

export function PageNav({ prev, next }: { prev: NavTarget; next: NavTarget }) {
  return (
    <section style={{ paddingTop: 0 }}>
      <div className="wrap">
        <nav className="pagenav" aria-label="More pages">
          <SiteLink href={prev.href}>{`← ${prev.label}`}</SiteLink>
          <SiteLink href="/">All pages</SiteLink>
          <SiteLink href={next.href}>{`${next.label} →`}</SiteLink>
        </nav>
      </div>
    </section>
  );
}
