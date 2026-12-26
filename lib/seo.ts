import type { Metadata } from 'next';
import { site } from './site';

export interface Crumb {
  name: string;
  href: string;
  /** Text shown on the page when it differs from the structured-data name. */
  label?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

interface PageMetadataInput {
  title: string;
  description: string;
  /** Canonical path with leading and trailing slash, e.g. `/about/`. */
  path: string;
  /** Open Graph type; guides are articles. */
  type?: 'website' | 'article';
}

const OG_IMAGE = '/images/og-image.jpg';

/** Complete head metadata (canonical, robots, Open Graph, Twitter) for one page. */
export function pageMetadata({
  title,
  description,
  path,
  type = 'website',
}: PageMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: { index: true, follow: true, 'max-image-preview': 'large' },
    openGraph: {
      type,
      siteName: site.name,
      locale: 'en_CA',
      title,
      description,
      url: path,
      images: [
        {
          url: OG_IMAGE,
          width: 1200,
          height: 630,
          alt: 'Website designed by Velora Software, shown on laptop and phone',
        },
      ],
    },
    twitter: { card: 'summary_large_image', title, description, images: [OG_IMAGE] },
  };
}

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', href: '/' }, ...crumbs].map((crumb, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: crumb.name,
      item: site.url + crumb.href,
    })),
  };
}

export function faqJsonLd(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };
}
