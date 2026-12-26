import { Fragment } from 'react';
import type { Crumb } from '@/lib/seo';
import { SiteLink } from './SiteLink';

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const parents = [{ name: 'Home', href: '/' } as Crumb, ...items.slice(0, -1)];
  const current = items[items.length - 1];
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      {parents.map((crumb) => (
        <Fragment key={crumb.href}>
          <SiteLink href={crumb.href}>{crumb.label ?? crumb.name}</SiteLink>
          <span aria-hidden="true">/</span>
        </Fragment>
      ))}
      <span>{current.label ?? current.name}</span>
    </nav>
  );
}
