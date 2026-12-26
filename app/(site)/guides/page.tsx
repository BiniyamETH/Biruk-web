import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CtaSection } from '@/components/CtaSection';
import { FeatureCard } from '@/components/FeatureCard';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Website & Software Guides for Small Businesses | Velora',
  description:
    'Practical guides for Toronto small business owners: comparing website quotes, booking rules, inventory spreadsheets, CRMs, automation and measuring enquiries.',
  path: '/guides/',
});

const breadcrumbs = [{ name: 'Guides', href: '/guides/' }];

export default function GuidesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <main>
        <section className="business-intro">
          <div className="wrap">
            <Breadcrumbs items={breadcrumbs} />
            <span className="label">Guides</span>
            <h1>Guides for planning a website or business software</h1>
            <p className="lead">
              Short, practical checks you can run before you talk to a developer, from comparing
              quotes to deciding whether a spreadsheet is still enough.
            </p>
          </div>
        </section>
        <section className="business-details">
          <div className="wrap">
            <h2 className="sr-only">All guides</h2>
            <div className="feature-matrix">
              <FeatureCard
                mark="01"
                title="How to compare website quotes in Toronto"
                href="/guides/website-cost-toronto/"
              >
                Compare the work behind a one-page website, a service site and a custom booking
                system before asking Toronto developers for prices.
              </FeatureCard>
              <FeatureCard
                mark="02"
                title="Does your business need more than one page?"
                href="/guides/one-page-or-multiple/"
              >
                Decide whether one page can answer your customers’ questions or whether separate
                service pages would make your site easier to use.
              </FeatureCard>
              <FeatureCard
                mark="03"
                title="Write a website brief in five sentences"
                href="/guides/website-brief/"
              >
                Use a short website brief to describe your audience, essential pages, project
                deadline and what a successful launch should achieve.
              </FeatureCard>
              <FeatureCard
                mark="04"
                title="What should you receive at website handover?"
                href="/guides/website-ownership/"
              >
                Review domain access, hosting, source files and third-party subscriptions before
                your developer hands over a new website.
              </FeatureCard>
              <FeatureCard
                mark="05"
                title="Where should a restaurant QR code lead?"
                href="/guides/qr-menu/"
              >
                Compare a mobile menu page with a downloadable PDF and learn how to keep printed
                table codes useful after a price change.
              </FeatureCard>
              <FeatureCard
                mark="06"
                title="Should you confirm appointments instantly?"
                href="/guides/booking-requests/"
              >
                Compare two ways to schedule customers online and decide when staff should review a
                request before promising a time.
              </FeatureCard>
              <FeatureCard
                mark="07"
                title="When should an online calculator show a range?"
                href="/guides/estimate-or-quote/"
              >
                Identify which jobs can be priced online, where a range makes sense and when your
                team should review a request first.
              </FeatureCard>
              <FeatureCard
                mark="08"
                title="Has your team outgrown its stock spreadsheet?"
                href="/guides/inventory-spreadsheets/"
              >
                Use a simple stock discrepancy test to decide whether better spreadsheet rules or
                dedicated inventory software would help your team.
              </FeatureCard>
              <FeatureCard
                mark="09"
                title="Can a colleague take over your sales list?"
                href="/guides/crm-or-spreadsheet/"
              >
                Test how well your sales list handles shared enquiries, missed callbacks and
                customer history before investing in a CRM.
              </FeatureCard>
              <FeatureCard
                mark="10"
                title="Is a repetitive task worth automating?"
                href="/guides/automation-value/"
              >
                Use a worked example to estimate monthly time savings and include the exceptions
                staff still need to handle after automation.
              </FeatureCard>
              <FeatureCard
                mark="11"
                title="Did the customer’s message reach the right person?"
                href="/guides/contact-form-testing/"
              >
                Check your enquiry form from a customer’s phone through to the inbox, including
                confirmation messages, missing fields and replies.
              </FeatureCard>
              <FeatureCard
                mark="12"
                title="Can a new customer use your website with one hand?"
                href="/guides/mobile-website-check/"
              >
                Run a quick phone test for directions, tap-to-call links, readable prices and forms
                before sharing your business website.
              </FeatureCard>
              <FeatureCard
                mark="13"
                title="Which website enquiries became paying jobs?"
                href="/guides/measure-website-leads/"
              >
                Build a simple monthly report that separates clicks, completed enquiries and booked
                jobs so you can see where follow-up falls short.
              </FeatureCard>
            </div>
          </div>
        </section>
        <CtaSection />
      </main>
    </>
  );
}
