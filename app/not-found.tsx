import type { Metadata } from 'next';
import { SiteLink } from '@/components/SiteLink';

export const metadata: Metadata = { title: 'Page not found — Velora Software' };

export default function NotFound() {
  return (
    <main>
      <section>
        <div
          className="wrap"
          style={{
            minHeight: '60vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          <span className="label">404</span>
          <h1>
            This page <span className="gold">doesn’t exist</span>.
          </h1>
          <p className="lead">
            The link may be old or mistyped. These pages are a good place to start:
          </p>
          <div className="hero-actions">
            <SiteLink className="btn" href="/">
              Home
            </SiteLink>
            <SiteLink className="btn ghost" href="/websites/">
              Business websites
            </SiteLink>
            <SiteLink className="btn ghost" href="/software/">
              Custom software
            </SiteLink>
            <SiteLink className="btn ghost" href="/work/">
              Our work
            </SiteLink>
            <SiteLink className="btn ghost" href="/contact/">
              Contact
            </SiteLink>
          </div>
        </div>
      </section>
    </main>
  );
}
