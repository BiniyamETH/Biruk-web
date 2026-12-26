import type { ReactNode } from 'react';
import { SiteLink } from './SiteLink';

interface FocusCardProps {
  href: string;
  icon?: string;
  tag: string;
  title: string;
  cta: string;
  children: ReactNode;
}

export function FocusCard({ href, icon, tag, title, cta, children }: FocusCardProps) {
  return (
    <SiteLink className="card focus-card" href={href}>
      {icon && <span className="focus-icon">{icon}</span>}
      <span className="num">{tag}</span>
      <h3>{title}</h3>
      <p>{children}</p>
      <span className="go">{`${cta} →`}</span>
    </SiteLink>
  );
}
