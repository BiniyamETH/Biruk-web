import { JsonLd } from '@/components/JsonLd';
import { PageNav } from '@/components/PageNav';
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Terms — Velora Software',
  description:
    'The plain-English terms for using the Velora Software website and for how quotes, payment, ownership and support work on a project.',
  path: '/terms/',
});

const breadcrumbs = [{ name: 'Terms', href: '/terms/' }];

export default function TermsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <main>
        <section>
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="label">Legal</span>
              <h1>
                Terms of <span className="gold">use</span>.
              </h1>
              <p>
                Last updated September 2026. A short summary of how this website and a Velora
                Software project work. For larger projects, a separate written agreement takes
                precedence over this page.
              </p>
            </div>
            <div className="prose reveal">
              <h2>Using this website</h2>
              <p>
                The content here is for general information about our services. We may change or
                update it at any time.
              </p>
              <h2>Quotes and payment</h2>
              <p>
                Before any work starts, you get a fixed written quote for the agreed scope. Standard
                terms are 50% to begin and 50% on launch, invoiced at each stage. There is no
                subscription or lock-in.
              </p>
              <h2>Scope and revisions</h2>
              <p>
                Revisions to the agreed scope are included until you approve the first version. Work
                that goes beyond what was quoted is estimated and agreed separately before we do it.
              </p>
              <h2>Ownership</h2>
              <p>
                On final payment, the source code, the domain and the content are yours to keep and
                to move to another developer at any time. We may show the finished work in our
                portfolio unless you ask us not to.
              </p>
              <h2>Timelines</h2>
              <p>
                Timeframes — roughly one week for a single page, two to three weeks for a full site
                — are estimates. Firm dates are agreed before the project starts and depend on
                getting your content and feedback on time.
              </p>
              <h2>Support after launch</h2>
              <p>
                Every project includes 30 days of fixes after launch at no charge. After that,
                changes are billed hourly or under a monthly plan.
              </p>
              <h2>Third-party services</h2>
              <p>
                Domains, hosting, email and form services are provided by third parties under their
                own terms. Their fees are yours to pay, usually through accounts in your name.
              </p>
              <h2>Liability</h2>
              <p>
                The website is provided "as is." To the extent the law allows, Velora Software is
                not liable for indirect or consequential losses. Nothing here limits liability that
                cannot be limited by law.
              </p>
              <h2>Governing law</h2>
              <p>These terms are governed by the laws of the Province of Ontario, Canada.</p>
              <h2>Contact</h2>
              <p>
                Questions about these terms? Email{' '}
                <a href="mailto:velorasoftware4@gmail.com">velorasoftware4@gmail.com</a>.
              </p>
            </div>
          </div>
        </section>
        <PageNav
          prev={{ href: '/privacy/', label: 'Privacy policy' }}
          next={{ href: '/', label: 'Home' }}
        />
      </main>
    </>
  );
}
