import { BusinessLinks } from '@/components/BusinessLinks';
import { FaqList } from '@/components/FaqList';
import { JsonLd } from '@/components/JsonLd';
import { PageNav } from '@/components/PageNav';
import { SiteLink } from '@/components/SiteLink';
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Website Costs, Hosting & Updates FAQ | Velora',
  description:
    'Find out what to send your web developer, who controls your domain and when it makes sense to add a price editor to your website.',
  path: '/faq/',
});

const breadcrumbs = [{ name: 'FAQ', href: '/faq/' }];
const faqs = [
  {
    question: "I don't have photos or text. Can you still build it?",
    answer:
      "Yes. Most owners start with nothing written down. Send phone photos of the shop and the products, tell us the prices and hours in a voice note if that's easier, and we'll write the wording and edit the photos. You approve everything before it goes live.",
  },
  {
    question: 'What do you need from me to start?',
    answer:
      "Your business name, what you sell or do, prices if you want them shown, opening hours, address, phone number, and any photos you have. That's enough for a first version.",
  },
  {
    question: 'How much does hosting cost after launch?',
    answer:
      "A domain is roughly $15–20 a year. Hosting for a site like yours is usually free or a few dollars a month, and we'll set it up in your own account so the bills and the control stay with you.",
  },
  {
    question: 'Can I update prices myself?',
    answer:
      'For a catalogue, yes — we can build a simple editor so you change prices and stock without touching code. For a small site, sending us the changes is faster and cheaper than learning an admin panel.',
  },
  {
    question: "What if I don't like it?",
    answer:
      "You see the first version within a few days, before the second payment. Revisions are included until you approve it. If we can't get there, you keep the deposit's worth of work and we stop.",
  },
];

export default function FaqPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <JsonLd data={faqJsonLd(faqs)} />
      <main>
        <section id="faq">
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="label">Questions</span>
              <h1>
                Questions before <span className="gold">starting a website</span>
              </h1>
              <p>
                Can we start if I don’t have professional photos? Yes. Share what you have,
                including your logo, services, hours and contact details. We can flag any missing
                images when you review the layout.
              </p>
            </div>
            <FaqList items={faqs} stagger />
            <div className="hero-actions">
              <SiteLink className="btn" href="/contact/">
                Ask a question
              </SiteLink>
            </div>
            <div
              className="sec-head seo-copy"
              style={{ maxWidth: '68ch', marginTop: '3.5rem', marginBottom: '3.5rem' }}
            >
              <h2>Can I change my own prices?</h2>
              <p>
                If stock or pricing changes weekly, ask for an editor. If your rates change once a
                year, a small update may cost less. Ask us to separate the build price, recurring
                hosting costs and optional support in your quote.
              </p>
              <div className="hero-actions">
                <SiteLink className="btn" href="/benefits/">
                  See what’s included
                </SiteLink>
              </div>
              <BusinessLinks
                links={[
                  { href: '/guides/website-ownership/', label: 'Website handover' },
                  { href: '/guides/website-cost-toronto/', label: 'Comparing website quotes' },
                ]}
              />
            </div>
          </div>
        </section>
        <PageNav
          prev={{ href: '/about/', label: 'About' }}
          next={{ href: '/contact/', label: 'Contact' }}
        />
      </main>
    </>
  );
}
