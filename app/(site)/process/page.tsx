import { BusinessLinks } from '@/components/BusinessLinks';
import { JsonLd } from '@/components/JsonLd';
import { PageNav } from '@/components/PageNav';
import { SiteLink } from '@/components/SiteLink';
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Our Website Design Process | Velora',
  description:
    'See how Velora takes a website from a first conversation to a working preview, your feedback and a launch on your own domain.',
  path: '/process/',
});

const breadcrumbs = [{ name: 'How it works', href: '/process/' }];

export default function ProcessPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <main>
        <section>
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="label">How it works</span>
              <h1>
                How your website goes from <span className="gold">idea to launch</span>
              </h1>
              <p>
                Bring your business details, a few photos and the questions customers ask most.
                We’ll use them to agree on the pages, features and price before the build begins.
              </p>
            </div>
            <h2 className="sr-only">Steps</h2>
            <div className="steps" data-stagger>
              <div className="step">
                <h3>You send the details</h3>
                <p>Photos, services or products, prices, hours, phone number. WhatsApp is fine.</p>
              </div>
              <div className="step">
                <h3>We build a first version</h3>
                <p>
                  You get a link in a few days. Tell us what to change — colours, wording, photos,
                  anything.
                </p>
              </div>
              <div className="step">
                <h3>It goes live</h3>
                <p>Domain connected, site online. Later updates are one message away.</p>
              </div>
            </div>
            <div className="hero-actions">
              <SiteLink className="btn" href="/contact/">
                Send your details
              </SiteLink>
              <SiteLink className="btn ghost" href="/included/">
                See what's included
              </SiteLink>
            </div>
            <div
              className="sec-head seo-copy"
              style={{ maxWidth: '68ch', marginTop: '3.5rem', marginBottom: '3.5rem' }}
            >
              <h2>Try the preview like a customer</h2>
              <p>
                Open the preview on your phone. Look up a service, try the contact button and send a
                test request. Tell us where you hesitated. Once the details are right, we connect
                your domain and check those same steps on the public site.
              </p>
              <div className="hero-actions">
                <SiteLink className="btn" href="/contact/">
                  Get a free quote
                </SiteLink>
              </div>
              <BusinessLinks
                links={[{ href: '/guides/website-brief/', label: 'Writing a website brief' }]}
              />
            </div>
          </div>
        </section>
        <PageNav
          prev={{ href: '/why/', label: 'Why Velora' }}
          next={{ href: '/about/', label: 'About' }}
        />
      </main>
    </>
  );
}
