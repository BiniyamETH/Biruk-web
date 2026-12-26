import type { DetailEntry } from '@/lib/content';
import { breadcrumbJsonLd } from '@/lib/seo';
import { Breadcrumbs } from './Breadcrumbs';
import { BusinessLinks } from './BusinessLinks';
import { CtaSection } from './CtaSection';
import { JsonLd } from './JsonLd';
import { SeoCopySection } from './SeoCopySection';
import { SiteLink } from './SiteLink';

/** Shared template for guides, client projects, industries and individual services. */
export function DetailPage({ entry }: { entry: DetailEntry }) {
  const { page, path, related, section, sectionName } = entry;
  const breadcrumbs = [
    { name: sectionName, href: `/${section}/` },
    { name: page.name, href: path },
  ];
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <main>
        <section className="business-intro">
          <div className="wrap">
            <Breadcrumbs items={breadcrumbs} />
            <span className="label">{page.eyebrow}</span>
            <h1>{page.heading}</h1>
            <p className="lead">{page.lead}</p>
            {page.liveUrl && (
              <div className="hero-actions">
                <a className="btn ghost" href={page.liveUrl} target="_blank" rel="noopener">
                  Visit the live site →
                </a>
              </div>
            )}
          </div>
        </section>
        {page.image && (
          <section style={{ paddingBottom: 0 }}>
            <div className="wrap">
              <a
                className="case-visual"
                href={page.liveUrl}
                target="_blank"
                rel="noopener"
                style={{ display: 'block', maxWidth: 900 }}
              >
                <img
                  {...page.image}
                  alt={page.image.alt}
                  loading="lazy"
                  decoding="async"
                  style={{ width: '100%', height: 'auto' }}
                />
              </a>
            </div>
          </section>
        )}
        <SeoCopySection>
          <h2>{page.body.heading}</h2>
          <p>{page.body.text}</p>
          <div className="hero-actions">
            <SiteLink className="btn" href={page.body.cta.href}>
              {page.body.cta.label}
            </SiteLink>
          </div>
        </SeoCopySection>
        <section style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="sec-head">
              <span className="label">{related.label}</span>
            </div>
            <BusinessLinks links={related.links} />
          </div>
        </section>
        <CtaSection />
      </main>
    </>
  );
}
