import type { ReactNode } from 'react';
import { CardEffects } from '@/components/CardEffects';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { ScrollProgress } from '@/components/ScrollProgress';
import { ScrollReveal } from '@/components/ScrollReveal';
import { site } from '@/lib/site';

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <Header />
      <div id="content" tabIndex={-1}>
        {children}
      </div>
      <Footer />
      <aside aria-label="Quick contact">
        <a className="float-wa" href={site.whatsapp}>
          WhatsApp
        </a>
      </aside>
      <ScrollReveal />
      <CardEffects />
      <ScrollProgress />
    </>
  );
}
