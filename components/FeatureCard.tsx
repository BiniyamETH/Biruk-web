import type { ReactNode } from 'react';
import { SiteLink } from './SiteLink';

interface FeatureCardProps {
  id?: string;
  mark: string;
  title: string;
  href?: string;
  children: ReactNode;
}

export function FeatureCard({ id, mark, title, href, children }: FeatureCardProps) {
  return (
    <article className="feature-card" id={id}>
      <span className="feature-mark">{mark}</span>
      <h3>{href ? <SiteLink href={href}>{title}</SiteLink> : title}</h3>
      <p>{children}</p>
    </article>
  );
}
