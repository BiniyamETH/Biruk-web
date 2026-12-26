import { BusinessLinks } from '@/components/BusinessLinks';
import { JsonLd } from '@/components/JsonLd';
import { PageNav } from '@/components/PageNav';
import { SeoCopySection } from '@/components/SeoCopySection';
import { SiteLink } from '@/components/SiteLink';
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Web Development & Local SEO Services in Toronto | Velora',
  description:
    'Compare Velora’s Toronto web development, local SEO, software and automation services. Find the right starting point for a new site or an existing one.',
  path: '/services/',
});

const breadcrumbs = [{ name: 'Services', href: '/services/' }];

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <main>
        <section className="business-intro">
          <div className="wrap">
            <span className="label">Explore our services</span>
            <h1>Which web development service does your business need?</h1>
            <p className="lead">
              Start with the problem you hear most often. If customers can’t find you on Google,
              begin with local SEO. If they find you but keep calling for basic details, your
              website may need clearer service pages.
            </p>
            <BusinessLinks
              links={[
                { href: '/websites/', label: 'Business websites' },
                { href: '/software/', label: 'Custom software' },
                { href: '/automation/', label: 'Automation' },
                { href: '/support/', label: 'Support' },
              ]}
            />
          </div>
        </section>
        <SeoCopySection>
          <h2>Local SEO for Toronto businesses</h2>
          <p>
            We review how your site describes your services, where you work and how customers can
            reach you. We check page titles, links and indexing so you can see which pages Google
            can find. If enquiries already come in but follow-ups get missed, we can also help with{' '}
            <SiteLink href="/automation/">business automation</SiteLink>.
          </p>
          <div className="hero-actions">
            <SiteLink className="btn" href="/contact/">
              Ask which service fits
            </SiteLink>
          </div>
          <BusinessLinks
            links={[
              { href: '/services/local-seo/', label: 'Local SEO' },
              { href: '/websites/redesign/', label: 'Website redesign' },
              { href: '/websites/product-catalogues/', label: 'Product catalogues' },
              { href: '/software/booking/', label: 'Booking systems' },
              { href: '/software/estimators/', label: 'Quote calculators' },
              { href: '/automation/api-integration/', label: 'API integration' },
              { href: '/guides/', label: 'Guides' },
            ]}
          />
        </SeoCopySection>
        <section id="services">
          <div className="wrap">
            <div className="hero-grid" style={{ alignItems: 'center', marginBottom: '1.4rem' }}>
              <div className="sec-head reveal" style={{ marginBottom: '0' }}>
                <span className="label">Services</span>
                <h2>
                  What we <span className="gold">do</span>.
                </h2>
                <p>
                  Five services. You give us the details of the business, we build it, put it online
                  and keep it running.
                </p>
              </div>
              <div className="svc-art reveal">
                <div className="stack" aria-hidden="true">
                  <div className="layers">
                    <div className="layer">The data — stock, sales, customers</div>
                    <div className="layer">The rules — forms, logins, permissions</div>
                    <div className="layer">The site — what your customer sees</div>
                  </div>
                </div>
                <SiteLink className="btn" href="/contact/">
                  Contact us
                </SiteLink>
              </div>
            </div>
            <div className="marquee reveal">
              <div className="marquee-track">
                <span>Shops &amp; groceries</span>
                <span>Trades &amp; handymen</span>
                <span>Realtors</span>
                <span>Cafés &amp; lounges</span>
                <span>Importers &amp; wholesale</span>
                <span>Salons &amp; clinics</span>
                <span>Shops &amp; groceries</span>
                <span>Trades &amp; handymen</span>
                <span>Realtors</span>
                <span>Cafés &amp; lounges</span>
                <span>Importers &amp; wholesale</span>
                <span>Salons &amp; clinics</span>
              </div>
            </div>
            <div className="cols-4 cols-5" data-stagger>
              <div className="card">
                <span className="num">WEBSITE</span>
                <h3>Business websites</h3>
                <p>Services, photos, hours, map and a phone number people can tap.</p>
                <ul>
                  <li>One page or many</li>
                  <li>Fast on a phone</li>
                  <li>Google search setup</li>
                </ul>
              </div>
              <div className="card">
                <span className="num">CATALOGUE</span>
                <h3>Product catalogues</h3>
                <p>Products with photos, prices and categories, ordered by form or WhatsApp.</p>
                <ul>
                  <li>Price lists you control</li>
                  <li>Search and filters</li>
                  <li>No cart to manage</li>
                </ul>
              </div>
              <SiteLink className="card" href="/software/">
                <span className="num">SOFTWARE</span>
                <h3>Custom business software</h3>
                <p>Inventory, sales, returns and stock, with owner and staff accounts.</p>
                <ul>
                  <li>Live stock levels</li>
                  <li>Full sales history</li>
                  <li>Logins and roles</li>
                </ul>
                <span className="go">Explore software →</span>
              </SiteLink>
              <div className="card">
                <span className="num">SUPPORT</span>
                <h3>Support &amp; maintenance</h3>
                <p>Domain connected, site online, changes made when you need them.</p>
                <ul>
                  <li>Domain and hosting</li>
                  <li>Backups</li>
                  <li>Price and photo updates</li>
                </ul>
              </div>
              <div className="card" id="seo">
                <span className="num">SEO</span>
                <h3>SEO &amp; Google visibility</h3>
                <p>Get found when local customers search for what you sell or do.</p>
                <ul>
                  <li>Google Business Profile</li>
                  <li>Keywords and page titles</li>
                  <li>Speed and technical fixes</li>
                </ul>
              </div>
            </div>
            <div style={{ marginTop: '3.2rem' }}>
              <div className="reveal">
                <span className="label">Under the hood</span>
                <h3
                  style={{
                    fontFamily: 'var(--display)',
                    fontWeight: '700',
                    fontSize: 'clamp(1.4rem,2.6vw,1.9rem)',
                    letterSpacing: '-.02em',
                    lineHeight: '1.15',
                    margin: '.9rem 0 1rem',
                  }}
                >
                  Most projects need three layers, <span className="gold">working together</span>.
                </h3>
                <ul className="checks">
                  <li>
                    <b>The site</b> — what your customer sees
                  </li>
                  <li>
                    <b>The data</b> — stock, sales, customers, kept in one place
                  </li>
                  <li>
                    <b>The rules</b> — forms, logins, what happens to the data
                  </li>
                </ul>
                <p>
                  We build all three, so the site grows into a system instead of being rebuilt from
                  scratch — a catalogue becomes a stock list, a contact form becomes a booking
                  record.
                </p>
                <div className="badges" data-stagger>
                  <span className="badge b">
                    <i>✓</i>
                    <b>Booking &amp; quote forms</b>
                  </span>
                  <span className="badge">
                    <i>✓</i>
                    <b>Customer management (CRM)</b>
                  </span>
                  <span className="badge g">
                    <i>✓</i>
                    <b>Inventory management</b>
                  </span>
                  <span className="badge b">
                    <i>✓</i>
                    <b>Dashboards &amp; reports</b>
                  </span>
                  <span className="badge">
                    <i>✓</i>
                    <b>Appointment scheduling</b>
                  </span>
                  <span className="badge g">
                    <i>✓</i>
                    <b>Online payments</b>
                  </span>
                  <span className="badge b">
                    <i>✓</i>
                    <b>Product catalogues</b>
                  </span>
                  <span className="badge">
                    <i>✓</i>
                    <b>Order tracking</b>
                  </span>
                  <span className="badge g">
                    <i>✓</i>
                    <b>Staff portals</b>
                  </span>
                  <span className="badge b">
                    <i>✓</i>
                    <b>Admin dashboards</b>
                  </span>
                  <span className="badge">
                    <i>✓</i>
                    <b>Client portals</b>
                  </span>
                  <span className="badge g">
                    <i>✓</i>
                    <b>Custom business software</b>
                  </span>
                  <span className="badge b">
                    <i>✓</i>
                    <b>API integrations</b>
                  </span>
                  <span className="badge">
                    <i>✓</i>
                    <b>Email &amp; SMS automation</b>
                  </span>
                  <span className="badge g">
                    <i>✓</i>
                    <b>Website rebuilds &amp; redesigns</b>
                  </span>
                </div>
                <div className="hero-actions">
                  <SiteLink className="btn" href="/contact/">
                    Start a project
                  </SiteLink>
                </div>
              </div>
            </div>
          </div>
        </section>
        <PageNav prev={{ href: '/', label: 'Home' }} next={{ href: '/work/', label: 'Our work' }} />
      </main>
    </>
  );
}
