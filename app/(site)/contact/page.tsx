import { ContactForm } from '@/components/ContactForm';
import { JsonLd } from '@/components/JsonLd';
import { PageNav } from '@/components/PageNav';
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Get a Website or Software Quote in Toronto | Velora',
  description:
    'Request a free quote for web design, custom software or automation. Tell Velora what you need online or call 437-907-5961 to discuss your Toronto project.',
  path: '/contact/',
});

const breadcrumbs = [{ name: 'Contact', href: '/contact/' }];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <main>
        <section id="contact">
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="label">Contact</span>
              <h1>
                Get a free website or <span className="gold">software quote</span>
              </h1>
              <p>
                Tell us what your business does and what you want customers or staff to be able to
                do. If you already have a website, include the link so we can see what’s working and
                what needs attention.
              </p>
            </div>
            <div
              className="sec-head seo-copy"
              style={{ maxWidth: '68ch', marginTop: '3.5rem', marginBottom: '3.5rem' }}
            >
              <h2>What should I write in the project details?</h2>
              <p>
                A few sentences are enough. For example, “We run a repair shop in Toronto. We’d like
                drivers to choose a service, enter their vehicle details and request a time. Our
                office needs to confirm each appointment.”
              </p>
              <p>
                Include a target date if you have one. We work with businesses across Toronto and
                the GTA and take on remote projects.
              </p>
              <div className="hero-actions">
                <a className="btn" href="tel:+14379075961">
                  Call Velora at 437-907-5961
                </a>
              </div>
            </div>
            <div className="contact-grid">
              <ContactForm />
              <div className="reveal">
                <div className="direct">
                  <a href="mailto:velorasoftware4@gmail.com">
                    <span>Email</span> velorasoftware4@gmail.com
                  </a>
                  <a href="tel:+14379075961">
                    <span>Phone</span> +1 (437) 907-5961
                  </a>
                  <a href="https://wa.me/14379075961">
                    <span>WhatsApp</span> Message us
                  </a>
                </div>
                <div className="hud-frame" style={{ marginTop: '1.6rem', padding: '1.2rem' }}>
                  <span className="label">Coverage</span>
                  <p style={{ margin: '.8rem 0 0', fontSize: '.93rem' }}>
                    <strong style={{ color: 'var(--text)' }}>
                      Toronto, GTA &amp; remote worldwide
                    </strong>
                    <br />
                    In person across the GTA if you want it, remote anywhere if you don't.
                  </p>
                  <p style={{ margin: '.9rem 0 0', fontSize: '.93rem' }}>
                    <strong style={{ color: 'var(--text)' }}>How we work together</strong>
                    <br />
                    Over WhatsApp, email or a call — in English or Amharic.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <PageNav prev={{ href: '/faq/', label: 'FAQ' }} next={{ href: '/', label: 'Home' }} />
      </main>
    </>
  );
}
