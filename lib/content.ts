import { guides } from '@/content/guides';
import { industries } from '@/content/industries';
import { projects } from '@/content/projects';
import { services } from '@/content/services';
import type { ContentPage, ProjectPage, Section } from '@/content/types';

const sectionNames: Record<Section, string> = {
  guides: 'Guides',
  work: 'Work',
  websites: 'Business Websites',
  software: 'Custom Software',
  services: 'Services',
  automation: 'Business Automation',
};

export interface DetailEntry {
  section: Section;
  sectionName: string;
  path: string;
  page: ContentPage & Partial<Pick<ProjectPage, 'liveUrl' | 'image'>>;
  related: { label: string; links: { href: string; label: string }[] };
}

/** Pages in one group cross-link to each other, in the order they are listed. */
function buildGroup<T extends ContentPage>(
  relatedLabel: string,
  pages: T[],
  sectionOf: (page: T) => Section,
): DetailEntry[] {
  const links = pages.map((page) => ({
    href: `/${sectionOf(page)}/${page.slug}/`,
    label: page.linkLabel,
  }));
  return pages.map((page, i) => ({
    section: sectionOf(page),
    sectionName: sectionNames[sectionOf(page)],
    path: links[i].href,
    page,
    related: { label: relatedLabel, links: links.filter((_, j) => j !== i) },
  }));
}

export const detailEntries: DetailEntry[] = [
  ...buildGroup('More projects', projects, () => 'work'),
  ...buildGroup('Websites for other businesses', industries, () => 'websites'),
  ...buildGroup('Related services', services, (page) => page.section),
  ...buildGroup('More guides', guides, () => 'guides'),
];

export function getEntry(section: Section, slug: string): DetailEntry {
  const entry = detailEntries.find((e) => e.section === section && e.page.slug === slug);
  if (!entry) throw new Error(`No content for /${section}/${slug}/`);
  return entry;
}

export function getSlugs(section: Section) {
  return detailEntries.filter((e) => e.section === section).map((e) => ({ slug: e.page.slug }));
}
