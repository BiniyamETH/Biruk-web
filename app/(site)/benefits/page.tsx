import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CtaSection } from '@/components/CtaSection';
import { FeatureCard } from '@/components/FeatureCard';
import { JsonLd } from '@/components/JsonLd';
import { SeoCopySection } from '@/components/SeoCopySection';
import { SiteLink } from '@/components/SiteLink';
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'What’s Included in Your Website Project | Velora Software',
  description:
    'Learn how Velora defines your website project, what you own at handover and how to measure calls, booking requests and enquiries after launch.',
  path: '/benefits/',
});

const breadcrumbs = [{ name: 'What You Get', href: '/benefits/' }];

export default function BenefitsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <main>
        <section className="business-intro">
          <div className="wrap">
            <Breadcrumbs items={breadcrumbs} />
            <span className="label">What You Get</span>
            <h1>What’s included in your website project?</h1>
            <p className="lead">
              Before work begins, you’ll know which pages and features are in the quote, when to
              expect them and what we need from you. For a booking form, that includes deciding who
              receives requests and what customers see after they submit.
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
          <h2>What you own and how to measure results</h2>
          <p>
            You keep your code, files and accounts. At launch, choose a measure that matters to your
            business. A repair shop might track completed appointment requests. A café might track
            taps for directions. Compare the same measure before and after launch over similar
            periods.
          </p>
          <div className="hero-actions">
            <SiteLink className="btn" href="/services/">
              Review our services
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
              <FeatureCard mark="01" title="Make a confident first impression">
                A consistent identity, clear service descriptions, and genuine project examples help
                visitors assess your business.
              </FeatureCard>
              <FeatureCard mark="02" title="Be available beyond opening hours">
                Customers can read services and send requests when it suits them. Your team can
                respond during business hours.
              </FeatureCard>
              <FeatureCard mark="03" title="Reduce repetitive questions">
                Useful service pages and FAQs answer common questions about your process, coverage,
                and what happens next.
              </FeatureCard>
              <FeatureCard mark="04" title="Keep information together">
                Custom software can bring customer records, stock, orders, and tasks into one place
                instead of scattered files.
              </FeatureCard>
              <FeatureCard mark="05" title="Make everyday work easier">
                Forms, reminders, and integrations can reduce repeated data entry and make handoffs
                more consistent.
              </FeatureCard>
              <FeatureCard mark="06" title="Keep control as you grow">
                An agreed scope, documented handover, and clear ownership help you understand what
                you are buying and how it can evolve.
              </FeatureCard>
            </div>
            <p className="scope-note">
              We agree on the result you need before choosing features. Actual outcomes depend on
              your audience, operations, and how the system is used.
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
              <FeatureCard mark="01" title="Choose a useful measure">
                Examples include completed enquiries, time spent entering data, or how quickly staff
                can find an order.
              </FeatureCard>
              <FeatureCard mark="02" title="Establish the starting point">
                Review your current workflow and agree on the friction worth removing.
              </FeatureCard>
              <FeatureCard mark="03" title="Review after launch">
                Use real feedback and available data to decide which improvements matter next.
              </FeatureCard>
            </div>
          </div>
        </section>
        <CtaSection />
      </main>
    </>
  );
}
