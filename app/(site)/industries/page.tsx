import { Breadcrumbs } from '@/components/Breadcrumbs';
import { BusinessLinks } from '@/components/BusinessLinks';
import { CtaSection } from '@/components/CtaSection';
import { FeatureCard } from '@/components/FeatureCard';
import { JsonLd } from '@/components/JsonLd';
import { SeoCopySection } from '@/components/SeoCopySection';
import { SiteLink } from '@/components/SiteLink';
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Websites by Industry in Toronto | Velora',
  description:
    'Compare website features for restaurants, trades, retailers and service businesses. See how each helps a different customer make a decision.',
  path: '/industries/',
});

const breadcrumbs = [{ name: 'Businesses We Help', href: '/industries/' }];

export default function IndustriesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <main>
        <section className="business-intro">
          <div className="wrap">
            <Breadcrumbs items={breadcrumbs} />
            <span className="label">Businesses We Help</span>
            <h1>What do your customers need to do online?</h1>
            <p className="lead">
              A restaurant guest may decide where to eat in a minute. A contractor’s customer might
              spend a week comparing projects. The same homepage layout rarely serves both people
              well.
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
          <h2>Choose the task that matters most</h2>
          <p>
            For a restaurant, put the menu and directions within easy reach. For a contractor, show
            finished work and ask for project details. For a supplier, let buyers search by model
            and send a product enquiry. We use that first task to plan the rest of the site.
          </p>
          <div className="hero-actions">
            <SiteLink className="btn" href="/work/">
              Explore our projects
            </SiteLink>
          </div>
          <BusinessLinks
            links={[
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
              <FeatureCard mark="01" title="Trades and home services">
                Explain your services, show completed work, define your service area, and collect
                useful job details.
              </FeatureCard>
              <FeatureCard mark="02" title="Automotive businesses">
                Make repair services easy to understand and give customers a clear
                appointment-request process.
              </FeatureCard>
              <FeatureCard mark="03" title="Retail and wholesale">
                Organize products and enquiries, with inventory and sales software where the
                operation needs it.
              </FeatureCard>
              <FeatureCard mark="04" title="Restaurants and hospitality">
                Put menus, opening hours, location, and contact actions within easy reach on a
                phone.
              </FeatureCard>
              <FeatureCard mark="05" title="Professional services">
                Present expertise, explain your process, and guide prospective clients toward a
                focused consultation.
              </FeatureCard>
              <FeatureCard mark="06" title="Growing teams">
                Replace scattered records with customer management, staff portals, task tracking,
                and reporting.
              </FeatureCard>
            </div>
            <p className="scope-note">
              These are examples of the workflows we can help with. Every project is scoped to the
              individual business.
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
              <FeatureCard mark="01" title="Understand your customers">
                Identify what they need to know before contacting you.
              </FeatureCard>
              <FeatureCard mark="02" title="Understand your operations">
                Review the information your staff handles and where work gets delayed.
              </FeatureCard>
              <FeatureCard mark="03" title="Choose the right scope">
                Start with the website or workflow that offers the clearest practical benefit.
              </FeatureCard>
            </div>
          </div>
        </section>
        <CtaSection />
      </main>
    </>
  );
}
