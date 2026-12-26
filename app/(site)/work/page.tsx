import { BusinessLinks } from '@/components/BusinessLinks';
import { CaseStudy } from '@/components/CaseStudy';
import { ConceptCard } from '@/components/ConceptCard';
import { JsonLd } from '@/components/JsonLd';
import { PageNav } from '@/components/PageNav';
import { ShotCard } from '@/components/ShotCard';
import { SiteLink } from '@/components/SiteLink';
import { StoryCard } from '@/components/StoryCard';
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Toronto Web Design Portfolio | Cafés & Auto Repair | Velora',
  description:
    'Explore Velora’s websites for Megga Coffee, Rehoboth Cafe and Dhaka Auto Services, from mobile menus on the Danforth to repair appointment requests.',
  path: '/work/',
});

const breadcrumbs = [{ name: 'Our work', href: '/work/' }];

export default function WorkPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <main>
        <section id="work">
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="label">Work</span>
              <h1>
                Toronto web design <span className="gold">portfolio</span>
              </h1>
              <p>
                The best way to explore our work is to try a customer’s task. Find a dish you’d like
                to order, plan a café visit or request a repair after the shop closes.
              </p>
            </div>
            <div
              className="sec-head seo-copy"
              style={{ maxWidth: '68ch', marginTop: '3.5rem', marginBottom: '3.5rem' }}
            >
              <h2>Three Toronto websites to try on your phone</h2>
              <p>
                At{' '}
                <a href="https://meggacoffee.com/" target="_blank" rel="noopener">
                  Megga Coffee
                </a>
                , check the menu and find directions. At{' '}
                <a href="https://rehobothcafe.com/" target="_blank" rel="noopener">
                  Rehoboth Cafe
                </a>
                , explore Ethiopian dishes and learn what to expect at a coffee ceremony. At{' '}
                <a href="https://dhakaautoservices.ca/" target="_blank" rel="noopener">
                  Dhaka Auto Services
                </a>
                , choose a repair service and see how to request an appointment.
              </p>
              <div className="hero-actions">
                <SiteLink className="btn" href="/websites/">
                  Plan a website for your business
                </SiteLink>
              </div>
              <BusinessLinks
                links={[
                  { href: '/work/megga-coffee/', label: 'Megga Coffee' },
                  { href: '/work/rehoboth-cafe/', label: 'Rehoboth Cafe' },
                  { href: '/work/dhaka-auto-services/', label: 'Dhaka Auto Services' },
                  { href: '/work/ki-construction/', label: 'KI Construction' },
                ]}
              />
            </div>
            <div className="sec-head reveal" style={{ marginBottom: '1rem' }}>
              <span className="label">Featured case studies</span>
              <h2>
                Problem → solution → <span className="gold">working result</span>.
              </h2>
            </div>
            <CaseStudy
              href="https://dhakaautoservices.ca/"
              image="/images/work/dhaka-auto.webp?v=20261012"
              imageAlt="Dhaka Auto Services website homepage"
              eyebrow="Dhaka Auto Services · Toronto"
              title="A service website that can take appointment requests after the shop closes."
              problem="Customers needed clear repair information and a way to request service without waiting for someone to answer the phone."
              solution="A mobile-first site that organizes the complete service list and moves visitors directly into an appointment request."
              features="Service pages, About, FAQ, contact details, and an online appointment workflow."
              result="Customers can understand the offer and request a booking at any hour from one dependable link."
              tags={['Responsive frontend', 'Form workflow', 'Custom domain', 'HTTPS']}
            />
            <CaseStudy
              href="https://kiconstruction.site/"
              image="/images/work/ki-construction.webp?v=20261012"
              imageAlt="KI Construction Materials Importer website homepage"
              eyebrow="KI Construction · Addis Ababa"
              title="A bilingual industrial catalogue built to make complex products easier to sell."
              problem="A machinery importer needed one professional place to explain its range to English- and Amharic-speaking buyers."
              solution="A structured bilingual catalogue that turns product browsing into a direct quote conversation."
              features="Product categories, detailed equipment pages, language support, and one-tap Call, WhatsApp, and Telegram actions."
              result="Sales conversations can start with the exact product already identified, from a link the team can share anywhere."
              tags={['Bilingual content', 'Product catalogue', 'Quote channels', 'Managed hosting']}
            />
            <h3
              className="reveal"
              style={{
                margin: '3rem 0 1.2rem',
                fontFamily: 'var(--display)',
                fontWeight: '600',
                fontSize: '1.15rem',
              }}
            >
              More live launches
            </h3>
            <div className="cols-3-shots" data-stagger>
              <ShotCard
                href="https://biniyameth.github.io/shawan-sagar-site/"
                image="/images/work/shawan-sagar.webp?v=20261012"
                imageAlt="Shawan Sagar realtor website homepage"
                tag="REAL ESTATE — GTA"
                title="Shawan Sagar, Realtor"
              >
                Sales representative at HomeLife Today Realty. Buyer, seller, areas-served and FAQ
                pages with a free home-evaluation form — one link that works for every listing and
                introduction.
              </ShotCard>
              <ShotCard
                href="https://coffeimports.netlify.app/"
                image="/images/work/roby-handyman.webp?v=20261012"
                imageAlt="Roby TV Mounting and Handyman website homepage"
                tag="TRADES — TORONTO &amp; GTA"
                title="Roby — TV Mounting &amp; Handyman"
              >
                TV mounting and handyman service. One-page site with a work portfolio, customer
                reviews and a step-by-step quote form, so requests arrive with the job details
                already filled in.
              </ShotCard>
              <ShotCard
                href="https://habesha-kitchen-toronto.netlify.app/"
                image="/images/work/habesha-kitchen.webp?v=20261012"
                imageAlt="Habesha Kitchen restaurant website homepage"
                tag="HOSPITALITY — TORONTO"
                title="Habesha Kitchen"
              >
                Ethiopian and Eritrean restaurant. One-page site with an always-current menu, hours
                and location, plus a staff login so the kitchen edits its own prices.
              </ShotCard>
              <ShotCard
                href="https://meggacoffee.com/"
                image="/images/work/megga-coffee.webp?v=20261214"
                imageAlt="Megga Coffee café website homepage"
                tag="CAFÉ — DANFORTH EAST, TORONTO"
                title="Megga Coffee"
              >
                Neighbourhood café serving espresso, Habesha breakfast and brunch. Menu, story,
                gallery and reviews pages, live open-now hours, directions and one-tap Uber Eats
                ordering.
              </ShotCard>
              <ShotCard
                href="https://rehobothcafe.com/"
                image="/images/work/rehoboth-cafe.webp?v=20261214"
                imageAlt="Rehoboth Cafe Ethiopian and Eritrean restaurant website homepage"
                tag="HOSPITALITY — DANFORTH, TORONTO"
                title="Rehoboth Cafe"
              >
                Ethiopian and Eritrean restaurant and café. Full menu, a first-visit guide to injera
                and the coffee ceremony, reviews, FAQ, and call-ahead or online ordering.
              </ShotCard>
              <SiteLink
                className="card"
                href="/contact/"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  textAlign: 'center',
                  borderStyle: 'dashed',
                }}
              >
                <span className="num">YOUR BUSINESS — HERE NEXT</span>
                <h3>Want to see more?</h3>
                <p>More references available on request, or tell us what you're building.</p>
                <span className="go">Get in touch →</span>
              </SiteLink>
            </div>
            <h3
              className="reveal"
              style={{
                margin: '3rem 0 .4rem',
                fontFamily: 'var(--display)',
                fontWeight: '600',
                fontSize: '1.15rem',
              }}
            >
              Design concepts
            </h3>
            <p className="reveal" style={{ margin: '0 0 1.2rem', maxWidth: '62ch' }}>
              Sample designs showing the style we can build for your business — desktop and mobile.
              These are concepts, not client sites.
            </p>
            <div className="cols-3-shots concept-grid" data-stagger>
              <ConceptCard
                image="/images/concepts/barbershop.webp"
                imageAlt="Barbershop website concept on laptop and phone"
                width={1000}
                height={750}
                tag="BARBERSHOP"
                title="Bookings-first salon site"
              />
              <ConceptCard
                image="/images/concepts/restaurant.webp"
                imageAlt="Restaurant website concept on laptop and phone"
                width={1000}
                height={563}
                tag="RESTAURANT"
                title="Menu and reservations"
              />
              <ConceptCard
                image="/images/concepts/coffee-house.webp"
                imageAlt="Coffee house website concept on tablet and phone"
                width={1000}
                height={750}
                tag="CAFÉ"
                title="Coffee house with online menu"
              />
              <ConceptCard
                image="/images/concepts/construction.webp"
                imageAlt="Construction company website concept on tablet and phone"
                width={1000}
                height={750}
                tag="CONSTRUCTION"
                title="Projects and quote requests"
              />
              <ConceptCard
                image="/images/concepts/contractor.webp"
                imageAlt="Contractor services website concept on laptop and phone"
                width={1000}
                height={750}
                tag="TRADES"
                title="On-site contractor services"
              />
              <ConceptCard
                image="/images/concepts/home-builder.webp"
                imageAlt="Home builder website concept on laptop and phone"
                width={1000}
                height={563}
                tag="HOME BUILDER"
                title="Custom homes showcase"
              />
              <ConceptCard
                image="/images/concepts/coffee-house-2.webp"
                imageAlt="Ethiopian coffee house website concept on laptop and phone"
                width={1000}
                height={667}
                tag="CAFÉ"
                title="Coffee shop with online store"
              />
              <ConceptCard
                image="/images/concepts/japanese-restaurant.webp"
                imageAlt="Japanese restaurant website concept"
                width={740}
                height={864}
                tag="RESTAURANT"
                title="Menu-led dining site"
              />
              <ConceptCard
                image="/images/concepts/handyman.webp"
                imageAlt="Handyman services website concept"
                width={740}
                height={866}
                tag="TRADES"
                title="Handyman quote requests"
              />
            </div>
            <h3
              className="reveal"
              style={{
                margin: '2.5rem 0 1.2rem',
                fontFamily: 'var(--display)',
                fontWeight: '600',
                fontSize: '1.05rem',
              }}
            >
              Mobile and full-page designs
            </h3>
            <div className="concept-tall-grid" data-stagger>
              <figure className="card shot-card concept-card concept-tall">
                <span className="shot">
                  <img
                    src="/images/concepts/car-wash.webp"
                    alt="Car wash mobile app concept"
                    width={600}
                    height={900}
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <figcaption>
                  <span className="num">CAR WASH</span>
                  <h3>Packages and booking</h3>
                </figcaption>
              </figure>
              <figure className="card shot-card concept-card concept-tall">
                <span className="shot">
                  <img
                    src="/images/concepts/mobile-detailing.webp"
                    alt="Mobile car detailing app concept"
                    width={600}
                    height={1215}
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <figcaption>
                  <span className="num">DETAILING</span>
                  <h3>Mobile detailing app</h3>
                </figcaption>
              </figure>
              <figure className="card shot-card concept-card concept-tall">
                <span className="shot">
                  <img
                    src="/images/concepts/ethiopian-food-app.webp"
                    alt="Ethiopian restaurant ordering app concept"
                    width={600}
                    height={1227}
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <figcaption>
                  <span className="num">FOOD ORDERING</span>
                  <h3>Restaurant ordering app</h3>
                </figcaption>
              </figure>
              <figure className="card shot-card concept-card concept-tall">
                <span className="shot">
                  <img
                    src="/images/concepts/equipment-importer.webp"
                    alt="Equipment importer website concept, desktop and mobile"
                    width={600}
                    height={900}
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <figcaption>
                  <span className="num">EQUIPMENT SUPPLY</span>
                  <h3>Product catalogue</h3>
                </figcaption>
              </figure>
            </div>
            <h3
              className="reveal"
              style={{
                margin: '3rem 0 1.2rem',
                fontFamily: 'var(--display)',
                fontWeight: '600',
                fontSize: '1.15rem',
              }}
            >
              Common project patterns, by sector
            </h3>
            <div className="story-grid" data-stagger>
              <StoryCard
                tag="HOSPITALITY"
                title="Café &amp; lounge sites"
                problem="A café's only way to show the menu is over the phone — missed calls can mean missed orders."
                build="A fast, mobile-first site with an always-current menu and tap-to-call ordering."
                benefit="The owner can update prices instead of reprinting flyers, and customers can check the menu before they arrive."
              />
              <StoryCard
                tag="TRADES"
                title="Handyman &amp; contractor sites"
                problem="A handyman's Facebook page was where quote requests went to die — no way to attach photos or track what was asked."
                build="A quote form that collects job details and photos in one step, sent straight to his phone."
                benefit="Job requests now arrive complete instead of as a missed call, and nothing falls through the cracks."
              />
              <StoryCard
                tag="RETAIL"
                title="Shop &amp; grocery sites"
                problem={
                  'A grocer\'s regulars kept calling to ask "do you have X in stock," tying up the phone during the lunch rush.'
                }
                build="A simple site listing what the store carries, with photos, hours, map and tap-to-call built in."
                benefit="Customers check before they drive over, and the phone rings less for questions the website already answers."
              />
              <StoryCard
                tag="REAL ESTATE"
                title="Realtor websites"
                problem="A realtor's old site was one page with an outdated headshot — nothing to send when a listing went live."
                build="Buyer and seller pages, credentials and one link that works for the billboard, the cards and social posts."
                benefit="One link now covers every listing and every introduction, instead of a different flyer for each."
              />
              <StoryCard
                tag="WHOLESALE"
                title="Catalogues &amp; inventory software"
                problem="A wholesale importer was tracking stock across three spreadsheets that never quite matched."
                build="A single inventory system with live stock levels, staff logins and full sales history."
                benefit="Overselling is blocked automatically, and stock counts finally match what's on the shelf."
              />
              <StoryCard
                tag="ONGOING"
                title="Rebuilds &amp; rescues"
                problem="A shop's five-year-old site on a page builder had slowed to a crawl and dropped off the first page of Google."
                build="The same content, rebuilt from scratch — same URLs, same rankings, none of the bloat."
                benefit="The site loads in under a second now, and the monthly platform fee it used to pay is gone for good."
              />
            </div>
            <p
              className="reveal"
              style={{ marginTop: '1.8rem', fontFamily: 'var(--mono)', fontSize: '.8rem' }}
            >
              More references available on request —{' '}
              <SiteLink href="/contact/" style={{ color: 'var(--gold)' }}>
                ask on the contact page
              </SiteLink>{' '}
              and we'll send links.
            </p>
          </div>
        </section>
        <PageNav
          prev={{ href: '/services/', label: 'Services' }}
          next={{ href: '/included/', label: "What's included" }}
        />
      </main>
    </>
  );
}
