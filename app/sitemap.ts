import type { MetadataRoute } from 'next';
import type { Section } from '@/content/types';
import { detailEntries } from '@/lib/content';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

/** Bump when page content changes. */
const LAST_MODIFIED = '2026-12-14';

const staticPages: [path: string, priority: number][] = [
  ['/', 1],
  ['/about/', 0.6],
  ['/automation/', 0.8],
  ['/benefits/', 0.6],
  ['/contact/', 0.8],
  ['/faq/', 0.6],
  ['/included/', 0.6],
  ['/industries/', 0.7],
  ['/privacy/', 0.2],
  ['/process/', 0.6],
  ['/services/', 0.9],
  ['/software/', 0.9],
  ['/support/', 0.7],
  ['/terms/', 0.2],
  ['/websites/', 0.9],
  ['/why/', 0.6],
  ['/work/', 0.8],
  ['/guides/', 0.5],
];

const sectionPriority: Record<Section, number> = {
  work: 0.6,
  websites: 0.7,
  software: 0.7,
  services: 0.7,
  automation: 0.7,
  guides: 0.5,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const details = detailEntries.map((e): [string, number] => [e.path, sectionPriority[e.section]]);
  return [...staticPages, ...details].map(([path, priority]) => ({
    url: site.url + path,
    lastModified: LAST_MODIFIED,
    priority,
  }));
}
