import { BusinessLinks } from '@/components/BusinessLinks';
import { DashboardDemo } from '@/components/DashboardDemo';
import { FaqList } from '@/components/FaqList';
import { FeatureCard } from '@/components/FeatureCard';
import { JsonLd } from '@/components/JsonLd';
import { SeoCopySection } from '@/components/SeoCopySection';
import { SiteLink } from '@/components/SiteLink';
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Custom Business Software Development in Toronto | Velora',
  description:
    'Track inventory, manage customer records and see daily reports in custom software designed around the way your Toronto team works.',
  path: '/software/',
});

const breadcrumbs = [{ name: 'Custom Business Software', href: '/software/' }];
const faqs = [
  {
    question: 'What kind of custom business software do you build?',
    answer:
      'Inventory systems, customer management (CRM), dashboards and reports, staff and client portals, workflow automation and API integrations. We usually start with the workflow causing the most friction and expand the system as the business grows.',
  },
  {
    question: 'Can my team use it on a phone or tablet?',
    answer:
      'Yes. The software is responsive, so owners and staff get the same system on a phone, tablet or desktop, from the shop floor or from home.',
  },
  {
    question: 'Can staff see different things from the owner?',
    answer:
      'Yes. Owner and staff roles, database permissions and protected sign-in mean each person only sees and changes the records their job needs, and important actions can be recorded in an activity history.',
  },
  {
    question: 'Can it connect to the tools we already use?',
    answer:
      'Often, yes. We connect payments, email, SMS, existing databases and third-party services through their available APIs, so information moves between systems without repeated data entry.',
  },
  {
    question: 'How much does custom software cost?',
    answer:
      'Every project gets one fixed quote, agreed before work starts. Tell us what you need and you get a price and a timeline back the same day on weekdays, usually within a few hours. For larger systems we agree the first useful version first, so you see value before expanding the scope.',
  },
  {
    question: 'Who owns the code?',
    answer:
      'You do. On final payment, the source code, the domain and the content are yours to keep, and you can move them to another developer at any time.',
  },
];
const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Custom business software',
  serviceType: 'Software development',
  description:
    'Custom inventory systems, CRM, dashboards, staff portals and API integrations for Toronto and GTA businesses.',
  url: 'https://velora-software.com/software/',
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

export default function SoftwarePage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={faqJsonLd(faqs)} />
      <main>
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <span className="label">Custom business software</span>
              <h1 style={{ marginTop: '1rem' }}>
                Custom business software for <span className="gold">Toronto teams</span>
              </h1>
              <p className="lead">
                When two spreadsheets show different stock counts, someone has to stop and check the
                shelves. We build inventory systems, customer databases and staff portals that give
                your team a shared record of the work.
              </p>
              <div className="hero-actions">
                <SiteLink className="btn" href="/contact/">
                  Discuss your system
                </SiteLink>
                <a className="btn ghost" href="#capabilities">
                  See capabilities
                </a>
              </div>
              <div className="specs">
                <div className="spec">
                  <b>Custom</b>
                  <span>Your workflow</span>
                </div>
                <div className="spec">
                  <b>Secure</b>
                  <span>Roles &amp; permissions</span>
                </div>
                <div className="spec">
                  <b>Responsive</b>
                  <span>Phone to desktop</span>
                </div>
              </div>
            </div>
            <DashboardDemo />
          </div>
        </section>
        <SeoCopySection>
          <h2>Follow one sale from start to finish</h2>
          <p>
            A sales rep checks availability, records a sale and sees the remaining quantity. The
            owner reviews the day’s totals and can keep cost information private. We use examples
            like this to decide what each person needs to see and change before we design the
            screens.
          </p>
          <div className="hero-actions">
            <SiteLink className="btn" href="/contact/">
              Discuss your software project
            </SiteLink>
          </div>
          <BusinessLinks
            links={[
              { href: '/software/booking/', label: 'Booking systems' },
              { href: '/software/estimators/', label: 'Quote calculators' },
              { href: '/software/inventory/', label: 'Inventory software' },
              { href: '/software/crm/', label: 'Custom CRM' },
              { href: '/software/dashboards/', label: 'Dashboards' },
              { href: '/software/staff-portals/', label: 'Staff portals' },
              { href: '/software/client-portals/', label: 'Client portals' },
              { href: '/software/loyalty/', label: 'Loyalty cards' },
            ]}
          />
        </SeoCopySection>
        <hr className="rule" />
        <section id="capabilities">
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="label">Capabilities</span>
              <h2>
                Software for the work behind <span className="gold">the website</span>.
              </h2>
              <p>
                Start with the highest-friction workflow and expand the system as the business
                grows.
              </p>
            </div>
            <div className="feature-matrix" data-stagger>
              <FeatureCard mark="INV" title="Inventory systems">
                Live stock, suppliers, purchase history, low-stock alerts, adjustments, and product
                movement.
              </FeatureCard>
              <FeatureCard mark="CRM" title="Customer management">
                Customer records, enquiries, follow-ups, notes, status changes, and complete
                interaction history.
              </FeatureCard>
              <FeatureCard mark="DB" title="Dashboards &amp; reports">
                Sales, orders, performance, and exceptions summarized into decisions owners can make
                quickly.
              </FeatureCard>
              <FeatureCard mark="PORT" title="Staff &amp; client portals">
                Focused views for owners, staff, customers, and partners—each with the access they
                actually need.
              </FeatureCard>
              <FeatureCard id="automation" mark="AUTO" title="Workflow automation">
                Connect forms, approvals, notifications, reminders, and repeat tasks so work moves
                without repeated data entry.
              </FeatureCard>
              <FeatureCard mark="API" title="APIs &amp; integrations">
                Connect payments, email, SMS, existing databases, and third-party services into one
                dependable flow.
              </FeatureCard>
            </div>
          </div>
        </section>
        <hr className="rule" />
        <section>
          <div className="wrap software-split">
            <figure className="showcase reveal" style={{ margin: '0' }}>
              <img
                src="/images/showcase-velora-1120.webp?v=1"
                srcSet="/images/showcase-velora-640.webp?v=1 640w, /images/showcase-velora-1120.webp?v=1 1120w"
                sizes="(max-width: 900px) 100vw, 55vw"
                alt="Velora Software responsive design shown on laptop and phone"
                width={1120}
                height={630}
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                Velora Software builds responsive systems that work the same on desktop and mobile.
              </figcaption>
            </figure>
            <div className="reveal">
              <span className="label">Built for daily use</span>
              <h2 style={{ marginTop: '.8rem' }}>
                Clear enough for staff. <span className="gold">Complete enough for owners</span>.
              </h2>
              <p>
                The interface keeps common actions simple while preserving the history, permissions,
                and reporting the business depends on.
              </p>
              <div className="software-list">
                <span>Fast data entry</span>
                <span>Search &amp; filters</span>
                <span>Full activity history</span>
                <span>Mobile access</span>
                <span>Exports &amp; reports</span>
                <span>Training &amp; handover</span>
              </div>
            </div>
          </div>
        </section>
        <hr className="rule" />
        <section>
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="label">Security by design</span>
              <h2>
                Access for the right people—<span className="gold">and only the right people</span>.
              </h2>
            </div>
            <div className="security-grid" data-stagger>
              <div className="security-item">
                <i>✓</i>
                <div>
                  <b>Authentication</b>
                  <span>Protected sign-in and managed user sessions.</span>
                </div>
              </div>
              <div className="security-item">
                <i>✓</i>
                <div>
                  <b>Owner &amp; staff roles</b>
                  <span>Different views and actions based on responsibility.</span>
                </div>
              </div>
              <div className="security-item">
                <i>✓</i>
                <div>
                  <b>Database permissions</b>
                  <span>Rules that control which records each role can read or change.</span>
                </div>
              </div>
              <div className="security-item">
                <i>✓</i>
                <div>
                  <b>HTTPS</b>
                  <span>Encrypted traffic between the browser and the application.</span>
                </div>
              </div>
              <div className="security-item">
                <i>✓</i>
                <div>
                  <b>Audit history</b>
                  <span>Important actions can be recorded for accountability and recovery.</span>
                </div>
              </div>
              <div className="security-item">
                <i>✓</i>
                <div>
                  <b>Backups &amp; handover</b>
                  <span>Project-specific recovery planning and clear ownership documentation.</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <hr className="rule" />
        <section>
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="label">Technology</span>
              <h2>
                A maintainable stack, <span className="gold">chosen for the job</span>.
              </h2>
              <p>
                No single tool is forced onto every project. We select proven parts based on scale,
                workflow, and ownership needs.
              </p>
            </div>
            <div className="sec-head" style={{ marginTop: '3rem' }}>
              <span className="label">Questions</span>
              <h2>
                Custom software questions, <span className="gold">answered</span>.
              </h2>
            </div>
            <FaqList items={faqs} className="service-faq" />
            <div className="cta-band reveal" style={{ marginTop: '3rem' }}>
              <span className="label">Have a workflow in mind?</span>
              <h2>Let’s map the first useful version.</h2>
              <p>
                Tell us what your team tracks today, where information gets lost, and what you need
                to see.
              </p>
              <div className="hero-actions">
                <SiteLink className="btn" href="/contact/">
                  Start a software project
                </SiteLink>
                <SiteLink className="btn ghost" href="/work/">
                  See our work
                </SiteLink>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
