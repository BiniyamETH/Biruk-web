import { JsonLd } from '@/components/JsonLd';
import { PageNav } from '@/components/PageNav';
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: "What's included — Velora Software",
  description:
    'Every Velora Software project ships with mobile layouts, domain and hosting setup, source code handed to you, a launch walkthrough and 30 days of free fixes.',
  path: '/included/',
});

const breadcrumbs = [{ name: "What's included", href: '/included/' }];

export default function IncludedPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <main>
        <section id="included">
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="label">Included</span>
              <h1>
                Every project ships with <span className="gold">all of this</span>.
              </h1>
              <p>Everything on this list is included in the price you're quoted.</p>
            </div>
            <div className="deliver" data-stagger>
              <div>Mobile, tablet and desktop layouts</div>
              <div>Domain, hosting, and Google Business &amp; search setup</div>
              <div>Tap-to-call, WhatsApp, email and quote-form links to your inbox</div>
              <div>Photos edited and copy tidied up in plain English</div>
              <div>Revisions until you approve the first version</div>
              <div>The full source code, handed to you</div>
              <div>A walkthrough call when it goes live</div>
              <div>30 days of fixes after launch, free</div>
            </div>
            <div className="terms" data-stagger>
              <div className="hud-frame">
                <b>Payment</b>
                <p>
                  50% to start, 50% on launch. Invoice with each. One-time price, yours to keep.
                </p>
              </div>
              <div className="hud-frame">
                <b>Ownership</b>
                <p>
                  The code, the domain and the content are yours. Take them to another developer any
                  time.
                </p>
              </div>
              <div className="hud-frame">
                <b>Timeline</b>
                <p>
                  One week for a single page, two to three for a full site. Dates agreed before we
                  start.
                </p>
              </div>
            </div>
          </div>
        </section>
        <PageNav
          prev={{ href: '/work/', label: 'Our work' }}
          next={{ href: '/why/', label: 'Why Velora' }}
        />
      </main>
    </>
  );
}
