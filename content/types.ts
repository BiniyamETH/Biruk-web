export interface ContentPage {
  slug: string;
  /** <title> and meta description. */
  title: string;
  description: string;
  /** Breadcrumb name. */
  name: string;
  /** Text used when other pages link here. */
  linkLabel: string;
  eyebrow: string;
  heading: string;
  lead: string;
  body: {
    heading: string;
    text: string;
    cta: { href: string; label: string };
  };
}

export type Section = 'guides' | 'work' | 'websites' | 'software' | 'services' | 'automation';

export interface ServicePage extends ContentPage {
  /** Parent route the page lives under. */
  section: Exclude<Section, 'guides' | 'work'>;
}

export interface ProjectPage extends ContentPage {
  liveUrl: string;
  image: { src: string; alt: string; width: number; height: number };
}
