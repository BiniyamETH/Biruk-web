import { JsonLd } from '@/components/JsonLd';
import { PageNav } from '@/components/PageNav';
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Privacy policy — Velora Software',
  description:
    'How Velora Software handles the information you send through this website — the contact form, what we store, and how to ask us to delete it.',
  path: '/privacy/',
});

const breadcrumbs = [{ name: 'Privacy policy', href: '/privacy/' }];

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <main>
        <section>
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="label">Legal</span>
              <h1>
                Privacy <span className="gold">policy</span>.
              </h1>
              <p>
                Last updated September 2026. This page explains what happens to the information you
                send us through velora-software.com.
              </p>
            </div>
            <div className="prose reveal">
              <h2>Who we are</h2>
              <p>
                Velora Software is a small web and software studio based in Toronto, Canada. You can
                reach us at <a href="mailto:velorasoftware4@gmail.com">velorasoftware4@gmail.com</a>
                .
              </p>
              <h2>What we collect</h2>
              <p>We only collect what you choose to send us:</p>
              <ul>
                <li>
                  <b>Contact form</b> — your name, business name, email or phone number, the option
                  you pick, and your message.
                </li>
                <li>
                  <b>Direct messages</b> — anything you send us by email, phone or WhatsApp.
                </li>
              </ul>
              <p>
                We do not run advertising trackers on this site, and the site itself sets no
                cookies.
              </p>
              <h2>How the contact form works</h2>
              <p>
                The form is delivered by Web3Forms, a form-to-email service. Your submission passes
                through Web3Forms and is emailed to us. Their handling of that data is covered by
                the Web3Forms privacy policy.
              </p>
              <h2>Fonts</h2>
              <p>
                Pages load fonts from Google Fonts. When your browser requests those files, Google
                may receive your IP address and browser details, as described in Google's privacy
                policy.
              </p>
              <h2>How we use your information</h2>
              <p>
                To reply to your enquiry, prepare a quote, and — if you go ahead — deliver and
                support your project. We do not sell your information or share it for marketing.
              </p>
              <h2>How long we keep it</h2>
              <p>
                Enquiries that don't turn into a project are deleted once it's clear there's nothing
                to follow up. Project-related messages and invoices are kept as long as needed for
                the work and for normal business and tax records.
              </p>
              <h2>Your choices</h2>
              <p>
                Email us any time to ask what we hold about you, to correct it, or to have it
                deleted. We'll action reasonable requests promptly.
              </p>
              <h2>Changes</h2>
              <p>
                If this policy changes, the new version will appear on this page with an updated
                date.
              </p>
            </div>
          </div>
        </section>
        <PageNav prev={{ href: '/', label: 'Home' }} next={{ href: '/terms/', label: 'Terms' }} />
      </main>
    </>
  );
}
