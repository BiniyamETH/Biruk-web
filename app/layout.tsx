import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { site } from '@/lib/site';
import './globals.css';
import './motion.css';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  icons: {
    icon: { url: '/images/favicon-64.png', type: 'image/png' },
    apple: '/images/logo-192.png',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0B0F17',
};

/**
 * Runs before first paint. Adds `js` (enables reveal animations), adds `lite` on slow
 * devices or connections (turns heavy effects off), and tidies /index.html URLs. If the app
 * has not started after 4s, removes `js` again so nothing stays hidden.
 */
const bootScript = `(function(n,d){d.className+=' js';var c=n.connection||{};if(c.saveData||/2g|3g/.test(c.effectiveType||'')||(n.deviceMemory&&n.deviceMemory<=2)||(n.hardwareConcurrency&&n.hardwareConcurrency<=2)){d.className+=' lite';}if(location.pathname.endsWith('/index.html')){history.replaceState(null,'',location.pathname.slice(0,-10)+location.search+location.hash);}setTimeout(function(){if(!d.classList.contains('ready'))d.classList.remove('js');},4000);})(navigator,document.documentElement);`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
