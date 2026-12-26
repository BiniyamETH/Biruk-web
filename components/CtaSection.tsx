import { SiteLink } from './SiteLink';

export function CtaSection() {
  return (
    <section>
      <div className="wrap">
        <div className="cta-band">
          <span className="label">Let’s talk about your business</span>
          <h2>Start with what you need to improve.</h2>
          <p>
            Tell us about your business, your current setup, and the result you want. We’ll help
            define the scope and provide a clear quote.
          </p>
          <div className="hero-actions">
            <SiteLink className="btn" href="/contact/">
              Start a project
            </SiteLink>
          </div>
        </div>
      </div>
    </section>
  );
}
