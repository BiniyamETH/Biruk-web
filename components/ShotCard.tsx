import type { ReactNode } from 'react';

interface ShotCardProps {
  href: string;
  image: string;
  imageAlt: string;
  tag: string;
  title: string;
  children: ReactNode;
}

/** Screenshot card linking to a live client site. */
export function ShotCard({ href, image, imageAlt, tag, title, children }: ShotCardProps) {
  return (
    <a className="card shot-card" href={href} target="_blank" rel="noopener">
      <span className="shot">
        <img src={image} alt={imageAlt} loading="lazy" decoding="async" width={900} height={468} />
      </span>
      <span className="num">{tag}</span>
      <h3>{title}</h3>
      <p>{children}</p>
      <span className="go">Visit site →</span>
    </a>
  );
}
