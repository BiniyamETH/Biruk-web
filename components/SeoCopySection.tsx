import type { ReactNode } from 'react';

export function SeoCopySection({ children }: { children: ReactNode }) {
  return (
    <section className="seo-copy-section">
      <div className="wrap">
        <div className="sec-head seo-copy" style={{ maxWidth: '68ch' }}>
          {children}
        </div>
      </div>
    </section>
  );
}
