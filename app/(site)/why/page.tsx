import { JsonLd } from '@/components/JsonLd';
import { PageNav } from '@/components/PageNav';
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Why Velora — Velora Software',
  description:
    'Why small businesses choose Velora Software over a web agency: a small dedicated team, custom code, and a fixed price agreed before anything starts.',
  path: '/why/',
});

const breadcrumbs = [{ name: 'Why Velora', href: '/why/' }];

export default function WhyPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <main>
        <section id="why">
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="label">Why Velora</span>
              <h1>
                Why businesses choose Velora <span className="gold">over a web agency</span>.
              </h1>
              <p>A small team, custom code, and a fixed price before work starts.</p>
            </div>
            <div className="why" data-stagger>
              <div>
                <div>
                  <b>Built for your business</b>
                  <span>Not a theme adapted to fit</span>
                </div>
              </div>
              <div>
                <div>
                  <b>Fast loading</b>
                  <span>Under a second, so visitors don't leave while they wait</span>
                </div>
              </div>
              <div>
                <div>
                  <b>Mobile friendly</b>
                  <span>Designed for the phone first, where your customers are</span>
                </div>
              </div>
              <div>
                <div>
                  <b>SEO ready</b>
                  <span>Set up to be found for what people actually search</span>
                </div>
              </div>
              <div>
                <div>
                  <b>No monthly platform fees</b>
                  <span>No Wix or Shopify subscription for the rest of the site's life</span>
                </div>
              </div>
              <div>
                <div>
                  <b>Direct communication</b>
                  <span>You talk to the people building it, not a call centre</span>
                </div>
              </div>
              <div>
                <div>
                  <b>Ongoing support</b>
                  <span>30 days of fixes free, then hourly or a monthly plan</span>
                </div>
              </div>
              <div>
                <div>
                  <b>Fixed quote first</b>
                  <span>Agreed in writing before any work starts</span>
                </div>
              </div>
            </div>
            <h2
              style={{
                margin: '2.8rem 0 0',
                fontFamily: 'var(--display)',
                fontWeight: '600',
                fontSize: '1.15rem',
              }}
            >
              Velora vs. a typical web agency
            </h2>
            <div className="compare" data-stagger>
              <div className="compare-col agency">
                <span className="compare-label">Typical web agency</span>
                <div className="compare-item">
                  Account manager relays your feedback to a dev team
                </div>
                <div className="compare-item">Priced in phases, adds up as you go</div>
                <div className="compare-item">Weeks before you see anything</div>
                <div className="compare-item">A template theme, customized</div>
                <div className="compare-item">Monthly retainer to keep it running</div>
              </div>
              <div className="compare-col velora">
                <span className="compare-label">Velora Software</span>
                <div className="compare-item">You talk directly to the team writing the code</div>
                <div className="compare-item">One fixed quote, agreed upfront</div>
                <div className="compare-item">First version in days, live in 1–3 weeks</div>
                <div className="compare-item">Loads faster — no bloated page-builder code</div>
                <div className="compare-item">30 days free, then pay only if you need changes</div>
              </div>
            </div>
          </div>
        </section>
        <PageNav
          prev={{ href: '/included/', label: "What's included" }}
          next={{ href: '/process/', label: 'How it works' }}
        />
      </main>
    </>
  );
}
