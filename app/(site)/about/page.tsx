import { JsonLd } from '@/components/JsonLd';
import { PageNav } from '@/components/PageNav';
import { SiteLink } from '@/components/SiteLink';
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'About Velora Software | Toronto Web Development Studio',
  description:
    'Meet Velora, a Toronto web development studio where small business owners work directly with the developer who plans, builds and launches their project.',
  path: '/about/',
});

const breadcrumbs = [{ name: 'About', href: '/about/' }];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <div className="about-page">
        <main>
          <section id="about">
            <div className="wrap">
              <div className="about-hero">
                <div className="sec-head reveal">
                  <span className="label">About</span>
                  <h1>
                    A Toronto web development studio where you{' '}
                    <span className="gold">talk directly to the developer</span>
                  </h1>
                  <p>
                    At Velora Software, the person who asks how your business works is also the
                    person building your website or software. You can explain a problem in your own
                    words and see how it shapes the project.
                  </p>
                </div>
                <figure className="showcase reveal">
                  <img
                    src="/images/showcase-coffee-1120.webp?v=1"
                    srcSet="/images/showcase-coffee-640.webp?v=1 640w, /images/showcase-coffee-1120.webp?v=1 1120w"
                    sizes="(max-width: 900px) 100vw, 58vw"
                    width={1120}
                    height={747}
                    fetchPriority="high"
                    loading="eager"
                    decoding="async"
                    alt="Coffee house website designed by Velora Software, shown on laptop and phone"
                  />
                  <figcaption>
                    Menus, stories, and online orders—designed for desktop and mobile.
                  </figcaption>
                </figure>
              </div>
              <div
                className="sec-head seo-copy"
                style={{ maxWidth: '68ch', marginTop: '3.5rem', marginBottom: '3.5rem' }}
              >
                <h2>Bring a real example to our first conversation</h2>
                <p>
                  Show us a question customers ask every week or walk us through a form your staff
                  fills out twice. That gives us a practical way to decide whether a clearer page, a
                  connected form or a custom tool would help most.
                </p>
                <div className="hero-actions">
                  <SiteLink className="btn" href="/work/">
                    Explore our client projects
                  </SiteLink>
                </div>
              </div>
              <div className="aboutgrid">
                <div className="reveal">
                  <span className="label">Toronto software studio</span>
                  <h3 style={{ fontSize: '1.35rem', margin: '.7rem 0' }}>
                    Direct from discovery to launch.
                  </h3>
                  <p>
                    Velora is a small Toronto software studio building fast custom websites and
                    business systems for growing companies. You work directly with the person
                    planning and building the project—without layers of account management.
                  </p>
                  <p>
                    Our experience building applications shapes how we approach websites,
                    dashboards, internal tools, and connected business workflows.
                  </p>
                  <ul className="checks">
                    <li>
                      <b>Custom-built</b> — original code, written in-house
                    </li>
                    <li>
                      <b>Direct</b> — you work with the team building it, start to finish
                    </li>
                    <li>
                      <b>Simple to start</b> — describe the business in English or Amharic, we build
                      it
                    </li>
                    <li>
                      <b>Focused</b> — a few projects at a time, so each gets full attention
                    </li>
                    <li>
                      <b>Practical</b> — a full system: stock, sales and bookings, all handled
                    </li>
                  </ul>
                </div>
                <aside className="founder-panel reveal">
                  <span className="label">How we work</span>
                  <div>
                    <b>Based in</b>
                    <span>Toronto, Canada · working locally and remotely</span>
                  </div>
                  <div>
                    <b>Communication</b>
                    <span>English or Amharic, direct with the builder</span>
                  </div>
                  <div>
                    <b>Project load</b>
                    <span>A small number at a time for focused delivery</span>
                  </div>
                  <div>
                    <b>Ownership</b>
                    <span>Your code, accounts, domain, and project files</span>
                  </div>
                </aside>
              </div>
              <div className="experience-panel reveal">
                <div>
                  <span className="label">Application experience</span>
                  <h2>Experience across websites and apps.</h2>
                  <p>
                    We build the interface people see and the application logic behind it. A project
                    can begin with one focused tool and grow as the workflow becomes clearer.
                  </p>
                </div>
                <div className="experience-list">
                  <span>Web applications</span>
                  <span>Operational dashboards</span>
                  <span>Database-backed tools</span>
                  <span>Customer &amp; staff portals</span>
                  <span>Forms &amp; automation</span>
                  <span>Responsive business websites</span>
                </div>
              </div>
              <div className="client-line reveal">
                <span>Selected live work</span>
                <a href="https://dhakaautoservices.ca/" target="_blank" rel="noopener">
                  Dhaka Auto Services
                </a>
                <a href="https://kiconstruction.site/" target="_blank" rel="noopener">
                  KI Construction
                </a>
                <a
                  href="https://biniyameth.github.io/shawan-sagar-site/"
                  target="_blank"
                  rel="noopener"
                >
                  Shawan Sagar
                </a>
                <a
                  href="https://habesha-kitchen-toronto.netlify.app/"
                  target="_blank"
                  rel="noopener"
                >
                  Habesha Kitchen
                </a>
              </div>
            </div>
          </section>
          <PageNav
            prev={{ href: '/process/', label: 'How it works' }}
            next={{ href: '/faq/', label: 'FAQ' }}
          />
        </main>
      </div>
    </>
  );
}
