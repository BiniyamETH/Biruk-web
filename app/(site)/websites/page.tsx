import { Breadcrumbs } from '@/components/Breadcrumbs';
import { BusinessLinks } from '@/components/BusinessLinks';
import { CtaSection } from '@/components/CtaSection';
import { FaqList } from '@/components/FaqList';
import { FeatureCard } from '@/components/FeatureCard';
import { JsonLd } from '@/components/JsonLd';
import { SeoCopySection } from '@/components/SeoCopySection';
import { SiteLink } from '@/components/SiteLink';
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Small Business Website Design in Toronto | Velora Software',
  description:
    'Get a mobile-friendly website for your Toronto café, repair shop or service business, with menus, service pages, quote forms and clear directions.',
  path: '/websites/',
});

const breadcrumbs = [{ name: 'Business Websites', href: '/websites/' }];
const faqs = [
  {
    question: 'How long does it take to build a small business website?',
    answer:
      'Roughly one week for a single-page site and two to three weeks for a full site. You see a first version within a few days and can ask for changes before it goes live.',
  },
  {
    question: 'How much does a website cost?',
    answer:
      'Every project gets one fixed quote, agreed before work starts. Tell us what you need and you get a price and a timeline back the same day on weekdays, usually within a few hours. After launch, a domain is roughly $15–20 a year, and hosting for a typical small business site is usually free or a few dollars a month.',
  },
  {
    question: 'Will my website work well on phones?',
    answer:
      'Yes. Every site is built mobile-first, with readable layouts, fast pages and one-tap call, WhatsApp and directions buttons, because most local customers find you on their phone.',
  },
  {
    question: 'Will my website help me show up on Google?',
    answer:
      'Sites are built with descriptive page titles, clean URLs and a search-friendly structure that helps Google understand your business, and our SEO service can also set up your Google Business Profile. Rankings are never guaranteed, but the foundation is there from launch.',
  },
  {
    question: 'Do you only work with businesses in Toronto?',
    answer:
      'We are based in Toronto and serve businesses across the GTA, including North York, Scarborough, Etobicoke, Mississauga, Brampton, Vaughan and Markham. We can meet in person across the GTA or work remotely with businesses anywhere.',
  },
  {
    question: 'Who owns the website after launch?',
    answer:
      'You do. On final payment, the source code, the domain and the content are yours to keep, and you can move them to another developer at any time.',
  },
];
const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Small business website design',
  serviceType: 'Web design',
  description:
    'Custom, mobile-first business websites for Toronto and GTA small businesses, with quote and booking forms and search-friendly structure.',
  url: 'https://velora-software.com/websites/',
  provider: {
    '@type': 'ProfessionalService',
    '@id': 'https://velora-software.com/#business',
    name: 'Velora Software',
    url: 'https://velora-software.com/',
  },
  areaServed: [
    { '@type': 'City', name: 'Toronto' },
    { '@type': 'AdministrativeArea', name: 'Greater Toronto Area' },
  ],
};

export default function WebsitesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={faqJsonLd(faqs)} />
      <main>
        <section className="business-intro">
          <div className="wrap">
            <Breadcrumbs items={breadcrumbs} />
            <span className="label">Business Websites · Toronto &amp; GTA</span>
            <h1>Small business websites built for customers on the go</h1>
            <p className="lead">
              Open your website on your phone. How quickly can you find today’s hours, check a
              service or call the business? We use those everyday tasks to decide what visitors
              should see first.
            </p>
            <div className="hero-actions">
              <SiteLink className="btn" href="/contact/">
                Discuss your project
              </SiteLink>
              <SiteLink className="btn ghost" href="/work/">
                Explore our work
              </SiteLink>
            </div>
          </div>
        </section>
        <SeoCopySection>
          <h2>Give each service a useful next step</h2>
          <p>
            A café menu should lead naturally to directions or an order. A repair page should
            explain the service and let drivers request an appointment. We write the page around the
            questions your customers ask and keep the next step within reach.
          </p>
          <div className="hero-actions">
            <SiteLink className="btn" href="/work/">
              See websites we’ve built
            </SiteLink>
          </div>
          <BusinessLinks
            links={[
              { href: '/websites/redesign/', label: 'Website redesign' },
              { href: '/websites/product-catalogues/', label: 'Product catalogues' },
              { href: '/websites/restaurants/', label: 'Restaurants' },
              { href: '/websites/cafes/', label: 'Cafés' },
              { href: '/websites/auto-repair/', label: 'Auto repair' },
              { href: '/websites/contractors/', label: 'Contractors' },
              { href: '/websites/salons/', label: 'Salons & barbers' },
              { href: '/websites/cleaning/', label: 'Cleaning companies' },
              { href: '/websites/suppliers/', label: 'Wholesale suppliers' },
              { href: '/websites/professional-services/', label: 'Consultants' },
            ]}
          />
        </SeoCopySection>
        <section className="business-details">
          <div className="wrap">
            <div className="sec-head">
              <span className="label">What you get</span>
              <h2>Useful features. Clear business benefits.</h2>
            </div>
            <div className="feature-matrix">
              <FeatureCard mark="01" title="A familiar business website">
                Home, services, about, work or gallery, frequently asked questions, and
                contact—organized around the questions your customers ask.
              </FeatureCard>
              <FeatureCard mark="02" title="More useful enquiries">
                Clear service information and focused quote forms help people share what they need
                before your first conversation.
              </FeatureCard>
              <FeatureCard mark="03" title="Built for mobile customers">
                Readable layouts, fast pages, and easy call and WhatsApp actions make your business
                easier to reach.
              </FeatureCard>
              <FeatureCard mark="04" title="A foundation for discovery">
                Descriptive page titles, clean URLs, accessible content, and search-friendly
                structure help search engines understand your site. Rankings are never guaranteed.
              </FeatureCard>
              <FeatureCard mark="05" title="Your business, your identity">
                Your colours, photography, services, location, and voice carry through every page.
                We help organize your content before design begins.
              </FeatureCard>
              <FeatureCard mark="06" title="Ready to hand over">
                A connected domain, agreed hosting setup, project files, and a walkthrough give you
                a clear path to managing the site.
              </FeatureCard>
            </div>
            <p className="scope-note">
              Every project is quoted individually. The final quote depends on content, features,
              integrations, and scope.
            </p>
          </div>
        </section>
        <section className="business-process">
          <div className="wrap">
            <div className="sec-head">
              <span className="label">A straightforward process</span>
              <h2>Know what happens next.</h2>
            </div>
            <div className="focus-grid">
              <FeatureCard mark="01" title="Plan the pages">
                We agree on your audience, services, page list, and the action each page should
                encourage.
              </FeatureCard>
              <FeatureCard mark="02" title="Design and build">
                You review the structure and visual direction before we complete the responsive
                pages.
              </FeatureCard>
              <FeatureCard mark="03" title="Check and launch">
                We check links, forms, mobile layouts, and the launch setup, then walk you through
                the finished site.
              </FeatureCard>
            </div>
          </div>
        </section>
        <section className="service-faq-section">
          <div className="wrap">
            <div className="sec-head" style={{ marginTop: '3rem' }}>
              <span className="label">Questions</span>
              <h2>
                Website design questions from <span className="gold">Toronto business owners</span>.
              </h2>
            </div>
            <FaqList items={faqs} className="service-faq" />
          </div>
        </section>
        <CtaSection />
      </main>
    </>
  );
}
