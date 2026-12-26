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
  title: 'Business Automation & API Integration in Toronto | Velora',
  description:
    'Connect website forms to your business tools, route enquiries to staff and set up follow-up reminders or low-stock alerts with Velora Software.',
  path: '/automation/',
});

const breadcrumbs = [{ name: 'Business Automation', href: '/automation/' }];
const faqs = [
  {
    question: 'What business tasks can be automated?',
    answer:
      'Common examples are routing website enquiries to the right person, follow-up reminders for open requests, low-stock notifications, moving information between business apps through their APIs, and scheduled reports for owners.',
  },
  {
    question: 'Do I have to replace the tools I already use?',
    answer:
      'No. Automation is scoped around your existing tools and the integrations they support. Any third-party subscription or usage charges are discussed before work starts.',
  },
  {
    question: 'What happens if an automation fails?',
    answer:
      'Workflows include validation, failure handling and human approval where a step needs review, so problems are visible instead of silently lost. We also document how to monitor each workflow and handle exceptions.',
  },
  {
    question: 'How much does business automation cost?',
    answer:
      'Every project gets one fixed quote, agreed before work starts. Tell us what you need and you get a price and a timeline back the same day on weekdays, usually within a few hours.',
  },
  {
    question: 'Do you work with businesses outside Toronto?',
    answer:
      'We are based in Toronto and serve businesses across the GTA, including North York, Scarborough, Etobicoke, Mississauga, Brampton, Vaughan and Markham. We can meet in person across the GTA or work remotely with businesses anywhere.',
  },
];
const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Business automation and API integration',
  serviceType: 'Business process automation',
  description:
    'Enquiry routing, follow-up reminders, stock notifications, scheduled reporting and API integrations for Toronto and GTA businesses.',
  url: 'https://velora-software.com/automation/',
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

export default function AutomationPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={faqJsonLd(faqs)} />
      <main>
        <section className="business-intro">
          <div className="wrap">
            <Breadcrumbs items={breadcrumbs} />
            <span className="label">Business Automation · Toronto &amp; GTA</span>
            <h1>Automate the steps your team repeats every day</h1>
            <p className="lead">
              Think about the last quote request you received. Who copied the details, told the
              right person and remembered to follow up? We can connect those steps so each request
              reaches someone who can act on it.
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
          <h2>How a quote request can become a follow-up task</h2>
          <p>
            A customer submits a form. The details go into your customer system, a staff member gets
            a notification and an unanswered request triggers a reminder. We check what your
            existing tools support and agree on what should happen if a connection fails.
          </p>
          <div className="hero-actions">
            <SiteLink className="btn" href="/contact/">
              Show us a task you repeat
            </SiteLink>
          </div>
          <BusinessLinks
            links={[
              { href: '/automation/api-integration/', label: 'API integration' },
              { href: '/guides/automation-value/', label: 'Time saved by automation' },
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
              <FeatureCard mark="01" title="Enquiry routing">
                Send website requests to the right destination with the details your team needs to
                respond.
              </FeatureCard>
              <FeatureCard mark="02" title="Follow-up reminders">
                Create reminders for open enquiries or tasks so the next action is easier to track.
              </FeatureCard>
              <FeatureCard mark="03" title="Stock notifications">
                Notify the appropriate team member when inventory reaches an agreed threshold.
              </FeatureCard>
              <FeatureCard mark="04" title="Connected systems">
                Use supported APIs to move approved information between business applications.
              </FeatureCard>
              <FeatureCard mark="05" title="Scheduled reporting">
                Bring agreed figures into a regular report so owners can review activity without
                assembling it manually.
              </FeatureCard>
              <FeatureCard mark="06" title="Visible failures and approvals">
                Include validation, failure handling, and human approval where a workflow needs
                review before proceeding.
              </FeatureCard>
            </div>
            <p className="scope-note">
              Automation is scoped around your existing tools and their available integrations.
              Third-party subscriptions and usage charges are discussed separately.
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
              <FeatureCard mark="01" title="Map the workflow">
                Identify the trigger, required information, responsible person, and expected result.
              </FeatureCard>
              <FeatureCard mark="02" title="Connect and validate">
                Configure access, field mapping, and checks using sample data before enabling the
                workflow.
              </FeatureCard>
              <FeatureCard mark="03" title="Document and hand over">
                Explain how to monitor the workflow, handle exceptions, and update it as your
                business changes.
              </FeatureCard>
            </div>
          </div>
        </section>
        <section className="service-faq-section">
          <div className="wrap">
            <div className="sec-head" style={{ marginTop: '3rem' }}>
              <span className="label">Questions</span>
              <h2>
                Business automation <span className="gold">questions</span>.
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
