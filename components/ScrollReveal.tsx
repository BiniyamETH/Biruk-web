'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { prefersReducedMotion } from '@/lib/motion';

const AUTO_GROUPS =
  '.feature-matrix, .focus-grid, .software-list, .service-faq, .proof-strip, .case-facts, .business-links';

/**
 * Fades content in as it scrolls into view. Works on `.reveal` elements, on children of
 * `[data-stagger]`, and automatically on common card groups below the first section.
 */
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    // Scripts arrived so late that the boot script already showed everything: leave it be.
    if (!document.documentElement.classList.contains('js')) return;

    const reduce = prefersReducedMotion();
    // Already on screen and visible in the HTML: hiding it now would make it flash.
    const isOnScreen = (el: Element) => el.getBoundingClientRect().top < window.innerHeight;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          const el = target as HTMLElement;
          el.classList.add('in');
          observer.unobserve(el);
          // Drop the stagger delay once revealed so hover effects respond instantly.
          if (el.style.transitionDelay) setTimeout(() => (el.style.transitionDelay = ''), 1000);
        }
      },
      { threshold: 0.12 },
    );

    const revealChildren = (container: Element, step: number) => {
      Array.from(container.children).forEach((child, i) => {
        const el = child as HTMLElement;
        if (el.classList.contains('reveal') || isOnScreen(el)) return;
        el.classList.add('reveal');
        if (!reduce) el.style.transitionDelay = `${Math.min(i, 6) * step}ms`;
      });
    };

    const firstSection = document.querySelector('main > section');

    document.querySelectorAll('[data-stagger]').forEach((el) => revealChildren(el, 70));
    document.querySelectorAll(AUTO_GROUPS).forEach((el) => {
      if (!firstSection?.contains(el) && !el.closest('[data-stagger]')) revealChildren(el, 60);
    });
    document.querySelectorAll('main .sec-head, main .cta-band').forEach((el) => {
      if (!firstSection?.contains(el) && !el.closest('.reveal') && !isOnScreen(el))
        el.classList.add('reveal');
    });
    document.querySelectorAll('.reveal:not(.in)').forEach((el) => observer.observe(el));

    // Tells the boot script (app/layout.tsx) that reveals are being handled.
    document.documentElement.classList.add('ready');

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
