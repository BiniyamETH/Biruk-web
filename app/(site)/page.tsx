import { BusinessLinks } from '@/components/BusinessLinks';
import { FocusCard } from '@/components/FocusCard';
import { HomeHeroArt } from '@/components/HomeHeroArt';
import { JsonLd } from '@/components/JsonLd';
import { SeoCopySection } from '@/components/SeoCopySection';
import { ShotCard } from '@/components/ShotCard';
import { SiteLink } from '@/components/SiteLink';
import { pageMetadata } from '@/lib/seo';

export const metadata = {
  ...pageMetadata({
    title: 'Toronto Web Design & Custom Software | Velora Software',
    description:
      'Velora builds websites, booking forms and custom software for Toronto small businesses. Explore local projects and get a fixed quote from the developer.',
    path: '/',
  }),
  verification: { google: 'PnFbthNs6gtC_LhdVGx8-6-ka5D4kUfDu1rkC54jX94' },
};

const professionalServiceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': 'https://velora-software.com/#business',
  name: 'Velora Software',
  url: 'https://velora-software.com/',
  logo: 'https://velora-software.com/images/logo-192.png',
  image: 'https://velora-software.com/images/og-image.jpg',
  description:
    'Velora Software builds fast websites, custom business software, SEO and practical automation for small businesses in Toronto and the GTA.',
  telephone: '+1-437-907-5961',
  email: 'velorasoftware4@gmail.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Toronto',
    addressRegion: 'ON',
    addressCountry: 'CA',
  },
  areaServed: [
    { '@type': 'City', name: 'Toronto' },
    { '@type': 'AdministrativeArea', name: 'Greater Toronto Area' },
    { '@type': 'Country', name: 'Canada' },
  ],
  sameAs: ['https://www.instagram.com/velorasoftware2'],
  knowsAbout: [
    'Web design',
    'Website development',
    'Custom business software',
    'Business automation',
    'API integration',
    'Local SEO',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Small business website design',
          url: 'https://velora-software.com/websites/',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Custom business software',
          url: 'https://velora-software.com/software/',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Business automation and API integration',
          url: 'https://velora-software.com/automation/',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Website and software support',
          url: 'https://velora-software.com/support/',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'SEO and Google visibility',
          url: 'https://velora-software.com/services/#seo',
        },
      },
    ],
  },
};
const webSiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://velora-software.com/#website',
  name: 'Velora Software',
  url: 'https://velora-software.com/',
  publisher: { '@id': 'https://velora-software.com/#business' },
  inLanguage: 'en-CA',
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={professionalServiceJsonLd} />
      <JsonLd data={webSiteJsonLd} />
      <div className="home-page">
        <main>
          <section className="hero" id="top">
            <div className="wrap hero-grid">
              <div className="hero-copy">
                <span className="label">Toronto-Based Web &amp; Software Development</span>
                <h1 style={{ marginTop: '1.1rem' }}>
                  Web design and custom software for{' '}
                  <span className="gold">Toronto businesses</span>
                </h1>
                <p className="lead">
                  We build websites that help customers find your business, compare services and
                  request a quote. We also build software that helps your team manage bookings,
                  track inventory and follow up on leads.
                </p>
                <div className="hero-actions">
                  <SiteLink className="btn" href="/contact/">
                    Get a Free Quote
                  </SiteLink>
                  <SiteLink className="btn ghost" href="/work/">
                    Explore Our Work
                  </SiteLink>
                </div>
              </div>
              <HomeHeroArt />
              <div className="specs hero-specs">
                <div className="spec">
                  <b>✓ Fixed pricing</b>
                  <span>One quote, agreed upfront</span>
                </div>
                <div className="spec">
                  <b>✓ Work directly</b>
                  <span>With your developer</span>
                </div>
                <div className="spec">
                  <b>✓ Full ownership</b>
                  <span>Your code, accounts &amp; files</span>
                </div>
                <div className="spec">
                  <b>✓ Built to fit</b>
                  <span>Your business workflow</span>
                </div>
              </div>
            </div>
          </section>
          <hr className="rule" />
          <SeoCopySection>
            <h2>Work directly with the developer</h2>
            <p>
              Show us where customers hesitate or where your team loses time. We’ll walk through the
              task with you, agree on what to build and give you a fixed quote. You keep the code,
              files and accounts when the project goes live.
            </p>
            <div className="hero-actions">
              <SiteLink className="btn" href="/services/">
                Explore our services
              </SiteLink>
            </div>
          </SeoCopySection>
          <hr className="rule" />
          <section className="service-finder-section">
            <div className="wrap">
              <div className="service-finder reveal">
                <div className="service-finder-copy">
                  <span className="label">Find your starting point</span>
                  <h2>
                    What do you need <span className="gold">built?</span>
                  </h2>
                  <p>
                    Choose the closest match. We will turn it into a clear scope, timeline, and
                    fixed quote.
                  </p>
                </div>
                <nav className="service-finder-options" aria-label="Choose a Velora service">
                  <SiteLink href="/websites/">
                    <i>01</i>
                    <span>
                      <b>Business website</b>
                      <small>Build trust and win enquiries</small>
                    </span>
                    <em>→</em>
                  </SiteLink>
                  <SiteLink href="/software/">
                    <i>02</i>
                    <span>
                      <b>Custom software</b>
                      <small>Run work from one focused system</small>
                    </span>
                    <em>→</em>
                  </SiteLink>
                  <SiteLink href="/automation/">
                    <i>03</i>
                    <span>
                      <b>Automation &amp; APIs</b>
                      <small>Remove repetitive manual steps</small>
                    </span>
                    <em>→</em>
                  </SiteLink>
                  <SiteLink href="/support/">
                    <i>04</i>
                    <span>
                      <b>Improve an existing product</b>
                      <small>Fix, maintain, or extend what you have</small>
                    </span>
                    <em>→</em>
                  </SiteLink>
                  <SiteLink href="/services/#seo">
                    <i>05</i>
                    <span>
                      <b>SEO &amp; Google visibility</b>
                      <small>Get found by local customers</small>
                    </span>
                    <em>→</em>
                  </SiteLink>
                </nav>
              </div>
            </div>
          </section>
          <hr className="rule" />
          <section>
            <div className="wrap">
              <div className="sec-head reveal">
                <span className="label">Three ways we help</span>
                <h2>
                  Digital Services for <span className="gold">Growing Businesses</span>
                </h2>
              </div>
              <div className="focus-grid" data-stagger>
                <FocusCard
                  href="/websites/"
                  icon="WEB"
                  tag="01 — WEBSITES"
                  title="Websites that win trust"
                  cta="Explore websites"
                >
                  Fast, mobile-first sites, catalogues, booking flows, and quote forms built to turn
                  visits into enquiries.
                </FocusCard>
                <FocusCard
                  href="/software/"
                  icon="APP"
                  tag="02 — BUSINESS SOFTWARE"
                  title="Systems your team can run on"
                  cta="Explore software"
                >
                  Inventory, CRM, dashboards, staff portals, and admin tools shaped around your
                  workflow.
                </FocusCard>
                <FocusCard
                  href="/automation/"
                  icon="API"
                  tag="03 — AUTOMATION"
                  title="Routine work, automated. Fewer missed steps."
                  cta="Explore automation"
                >
                  Connected forms, notifications, APIs, and repeatable workflows that remove
                  everyday manual work.
                </FocusCard>
              </div>
            </div>
          </section>
          <hr className="rule" />
          <section>
            <div className="wrap">
              <div className="sec-head reveal">
                <span className="label">Recent launches</span>
                <h2>
                  Websites We’ve Built for <span className="gold">Toronto Businesses</span>
                </h2>
              </div>
              <div className="cols-3-shots" data-stagger>
                <ShotCard
                  href="https://meggacoffee.com/"
                  image="/images/work/megga-coffee.webp?v=20261214"
                  imageAlt="Megga Coffee café website homepage"
                  tag="CAFÉ — DANFORTH EAST"
                  title="Megga Coffee"
                >
                  Menu, story, gallery and reviews, live open-now hours, directions and one-tap
                  delivery ordering.
                </ShotCard>
                <ShotCard
                  href="https://rehobothcafe.com/"
                  image="/images/work/rehoboth-cafe.webp?v=20261214"
                  imageAlt="Rehoboth Cafe Ethiopian and Eritrean restaurant website homepage"
                  tag="RESTAURANT — DANFORTH"
                  title="Rehoboth Cafe"
                >
                  Full menu, a first-visit guide to injera and the coffee ceremony, reviews, FAQ and
                  online ordering.
                </ShotCard>
                <ShotCard
                  href="https://dhakaautoservices.ca/"
                  image="/images/work/dhaka-auto.webp?v=20261012"
                  imageAlt="Dhaka Auto Services website homepage"
                  tag="AUTO SERVICE — TORONTO"
                  title="Dhaka Auto Services"
                >
                  Complete service list and an online appointment request customers can send at any
                  hour.
                </ShotCard>
              </div>
              <div className="hero-actions reveal" style={{ marginTop: '1.6rem' }}>
                <SiteLink className="btn ghost" href="/work/">
                  See all our work →
                </SiteLink>
              </div>
            </div>
          </section>
          <hr className="rule" />
          <section>
            <div className="wrap software-split">
              <div className="reveal">
                <span className="label">Custom software</span>
                <h2 style={{ marginTop: '.8rem' }}>
                  Custom Software Built Around <span className="gold">Your Business</span>
                </h2>
                <p>
                  Give owners a live view of the business and staff a simple place to do the
                  work—from a phone, tablet, or desktop.
                </p>
                <div className="software-list">
                  <span>Live inventory</span>
                  <span>Customer records</span>
                  <span>Sales dashboards</span>
                  <span>Owner &amp; staff roles</span>
                  <span>Automated alerts</span>
                  <span>API connections</span>
                </div>
                <div className="hero-actions">
                  <SiteLink className="btn" href="/software/">
                    See custom software
                  </SiteLink>
                </div>
              </div>
              <figure className="showcase reveal" style={{ margin: '0' }}>
                <img
                  src="/images/showcase-contractor-1120.webp?v=1"
                  srcSet="/images/showcase-contractor-640.webp?v=1 640w, /images/showcase-contractor-1120.webp?v=1 1120w"
                  sizes="(max-width: 900px) 100vw, 55vw"
                  alt="Contractor services website designed by Velora Software, shown on laptop and phone"
                  width={1120}
                  height={840}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>
                  Designed for desktop and mobile — the same care goes into the systems behind it.
                </figcaption>
              </figure>
            </div>
          </section>
          <hr className="rule" />
          <section className="home-auto-seo">
            <div
              className="wrap"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))',
                gap: '3rem 4rem',
              }}
            >
              <div className="reveal">
                <span className="label">Business automation</span>
                <h2 style={{ marginTop: '.8rem' }}>
                  Automate Repetitive Tasks and <span className="gold">Save Time</span>
                </h2>
                <p>
                  Connect your website forms and business tools so enquiries reach the right person,
                  follow-ups don’t get missed and owners get the numbers without building reports by
                  hand.
                </p>
                <div className="software-list">
                  <span>Enquiry routing</span>
                  <span>Follow-up reminders</span>
                  <span>Low-stock alerts</span>
                  <span>Scheduled reports</span>
                  <span>API integrations</span>
                  <span>Approval steps</span>
                </div>
                <div className="hero-actions">
                  <SiteLink className="btn" href="/automation/">
                    Explore business automation
                  </SiteLink>
                </div>
              </div>
              <div className="reveal">
                <span className="label">Local SEO</span>
                <h2 style={{ marginTop: '.8rem' }}>
                  Get Found by More Local Customers <span className="gold">on Google</span>
                </h2>
                <p>
                  Help Toronto and GTA customers find you when they search for what you sell or do.
                  We improve how your site describes your services and location, and check that
                  Google can find and index every page.
                </p>
                <div className="software-list">
                  <span>Google Business Profile</span>
                  <span>Keywords &amp; page titles</span>
                  <span>Local service pages</span>
                  <span>Sitemaps &amp; indexing</span>
                  <span>Speed fixes</span>
                  <span>Technical fixes</span>
                </div>
                <div className="hero-actions">
                  <SiteLink className="btn" href="/services/#seo">
                    See local SEO services
                  </SiteLink>
                </div>
              </div>
            </div>
          </section>
          <hr className="rule" />
          <section>
            <div className="wrap">
              <div className="sec-head reveal">
                <span className="label">Full-stack development</span>
                <h2>
                  Modern tools. <span className="gold">Safe by design</span>.
                </h2>
                <p>
                  I build both the website your customers see and the system behind it. I pick the
                  right tools for each project, with secure logins, staff permissions, and clean
                  code built in from the start.
                </p>
              </div>
              <div className="proof-strip reveal" style={{ marginTop: '2rem' }}>
                <div>
                  <b>Authenticated access</b>
                  <span>Protected accounts</span>
                </div>
                <div>
                  <b>Role permissions</b>
                  <span>Owner &amp; staff views</span>
                </div>
                <div>
                  <b>Database rules</b>
                  <span>Controlled data access</span>
                </div>
                <div>
                  <b>HTTPS delivery</b>
                  <span>Encrypted in transit</span>
                </div>
              </div>
            </div>
          </section>
          <hr className="rule" />
          <section className="founder-spotlight">
            <div className="wrap founder-spotlight-grid">
              <div className="reveal">
                <span className="label">Application experience</span>
                <h2>
                  Why Businesses Choose <span className="gold">Velora Software</span>
                </h2>
                <p>
                  Velora brings experience across websites and applications to every project. We
                  turn business needs into focused products that are practical for customers, staff,
                  and owners.
                </p>
                <div className="hero-actions">
                  <SiteLink className="btn ghost" href="/about/">
                    About Velora →
                  </SiteLink>
                </div>
              </div>
              <div className="founder-spotlight-card reveal">
                <span className="label">What we can build</span>
                <div>
                  <b>Customer-facing</b>
                  <span>Business websites, booking flows, quote forms, and portals</span>
                </div>
                <div>
                  <b>Behind the scenes</b>
                  <span>Dashboards, data tools, inventory views, and staff workflows</span>
                </div>
                <div>
                  <b>Connected</b>
                  <span>APIs, notifications, and practical automation</span>
                </div>
              </div>
            </div>
          </section>
          <hr className="rule" />
          <section>
            <div className="wrap">
              <div
                className="sec-head brand-line"
                style={{ textAlign: 'center', maxWidth: '62ch', margin: '0 auto 2.5rem' }}
              >
                <h2>
                  Better Websites. Smarter Software.{' '}
                  <span className="gold">Stronger Businesses.</span>
                </h2>
                <p style={{ marginInline: 'auto' }}>
                  From customer-facing websites to custom business applications, we build digital
                  solutions that help Toronto businesses grow and operate more efficiently.
                </p>
              </div>
              <div className="cta-band reveal">
                <span className="label">Ready when you are</span>
                <h2>
                  Let’s Build Something for <span className="gold">Your Business</span>
                </h2>
                <p>
                  Say what you do and what you need. You get a price and a timeline back the same
                  day on weekdays.
                </p>
                <div className="hero-actions">
                  <SiteLink className="btn" href="/contact/">
                    Start a project
                  </SiteLink>
                </div>
              </div>
            </div>
          </section>
          <section className="business-details">
            <div className="wrap">
              <div className="sec-head">
                <span className="label">Built around your business</span>
                <h2>Professional Websites That Turn Visitors Into Customers</h2>
                <p>
                  Help customers find answers, make contact, and understand what makes your business
                  worth choosing.
                </p>
              </div>
              <div className="focus-grid">
                <FocusCard
                  href="/websites/"
                  tag="YOUR BUSINESS ONLINE"
                  title="A complete business website"
                  cta="Business website packages"
                >
                  Home, services, about, work, FAQs, and contact pages with a consistent design and
                  clear next steps.
                </FocusCard>
                <FocusCard
                  href="/benefits/"
                  tag="WHAT YOU GET"
                  title="Make every page useful"
                  cta="See what you get"
                >
                  Answer common questions, collect better enquiries, and give your team less
                  information to repeat.
                </FocusCard>
                <FocusCard
                  href="/support/"
                  tag="AFTER LAUNCH"
                  title="A clear path forward"
                  cta="Explore ongoing support"
                >
                  Project handover, agreed support options, and room to add features as your
                  business develops.
                </FocusCard>
              </div>
              <BusinessLinks
                links={[
                  { href: '/industries/', label: 'Who we help' },
                  { href: '/process/', label: 'Our process' },
                  { href: '/faq/', label: 'Common questions' },
                ]}
              />
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
