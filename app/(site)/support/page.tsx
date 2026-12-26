import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CtaSection } from '@/components/CtaSection';
import { FaqList } from '@/components/FaqList';
import { FeatureCard } from '@/components/FeatureCard';
import { JsonLd } from '@/components/JsonLd';
import { SeoCopySection } from '@/components/SeoCopySection';
import { SiteLink } from '@/components/SiteLink';
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Website Maintenance & Support in Toronto | Velora Software',
  description:
    'Get help with broken forms, outdated content, mobile layout issues and hosting changes. Velora supports existing websites and business software in Toronto.',
  path: '/support/',
});

const breadcrumbs = [{ name: 'Support', href: '/support/', label: 'Website & Software Support' }];
const faqs = [
  {
    question: 'What is included after my website launches?',
    answer:
      'Every project includes 30 days of fixes after launch at no charge. After that, updates are available on request or through an agreed monthly plan.',
  },
  {
    question: 'Can you update prices, hours or menus on my site?',
    answer:
      'Yes. Content updates such as services, prices, opening hours and product information are one of the most common requests. For catalogues we can also build a simple editor so you can change prices yourself.',
  },
  {
    question: 'Can you help with a website or system someone else built?',
    answer:
      'Often, yes. Send the affected page or workflow and what you need changed. We review it, then agree the priority, scope and cost before beginning.',
  },
  {
    question: 'Do you manage hosting and domains?',
    answer:
      'We help with the hosting and domain setup agreed for your project and set it up in your own accounts, so the bills and the control stay with you.',
  },
  {
    question: 'Do you offer support across the GTA?',
    answer:
      'We are based in Toronto and serve businesses across the GTA, including North York, Scarborough, Etobicoke, Mississauga, Brampton, Vaughan and Markham. We can meet in person across the GTA or work remotely with businesses anywhere.',
  },
];
const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Website and software maintenance and support',
  serviceType: 'Website maintenance',
  description:
    'Website content updates, troubleshooting, hosting coordination and planned improvements for Toronto and GTA small businesses.',
  url: 'https://velora-software.com/support/',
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

export default function SupportPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={faqJsonLd(faqs)} />
      <main>
        <section className="business-intro">
          <div className="wrap">
            <Breadcrumbs items={breadcrumbs} />
            <span className="label">Website &amp; Software Support · Toronto</span>
            <h1>Website maintenance and software support in Toronto</h1>
            <p className="lead">
              If your booking form stops sending emails or your menu shows last month’s prices,
              customers may be the first to notice. We help you find the cause, fix the affected
              pages and check the result.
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
          <h2>What to send with a support request</h2>
          <p>
            Include the page link, what you expected and what happened instead. For a mobile issue,
            tell us which phone and browser you used. A screenshot with customer details hidden can
            help us reproduce the problem faster.
          </p>
          <div className="hero-actions">
            <SiteLink className="btn" href="/contact/">
              Request website support
            </SiteLink>
          </div>
        </SeoCopySection>
        <section className="business-details">
          <div className="wrap">
            <div className="sec-head">
              <span className="label">What you get</span>
              <h2>Useful features. Clear business benefits.</h2>
            </div>
            <div className="feature-matrix">
              <FeatureCard mark="01" title="Content updates">
                Keep services, prices, opening hours, and product information current.
              </FeatureCard>
              <FeatureCard mark="02" title="Troubleshooting">
                Investigate reported issues and agree on the appropriate fix and priority.
              </FeatureCard>
              <FeatureCard mark="03" title="Planned improvements">
                Add pages or refine workflows as your business and customer needs develop.
              </FeatureCard>
              <FeatureCard mark="04" title="Hosting coordination">
                Help with the hosting and domain setup agreed for your project, including account
                ownership.
              </FeatureCard>
              <FeatureCard mark="05" title="Maintenance planning">
                Discuss dependency updates, backups, and recovery responsibilities based on the
                system you operate.
              </FeatureCard>
              <FeatureCard mark="06" title="Practical handover">
                Receive project files and an explanation of common tasks so you know how to manage
                the finished work.
              </FeatureCard>
            </div>
            <p className="scope-note">
              Updates are available on request or through an agreed monthly plan. Response times,
              included work, hosting costs, and any ongoing coverage are defined in your agreement.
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
              <FeatureCard mark="01" title="Share the request">
                Send the affected page or workflow, what happened, and the change you need.
              </FeatureCard>
              <FeatureCard mark="02" title="Agree on the work">
                We clarify priority, scope, and cost before beginning.
              </FeatureCard>
              <FeatureCard mark="03" title="Review the result">
                We check the change and explain anything your team needs to know.
              </FeatureCard>
            </div>
          </div>
        </section>
        <section className="service-faq-section">
          <div className="wrap">
            <div className="sec-head" style={{ marginTop: '3rem' }}>
              <span className="label">Questions</span>
              <h2>
                Website maintenance and <span className="gold">support questions</span>.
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
