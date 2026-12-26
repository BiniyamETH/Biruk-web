'use client';

import { useEffect } from 'react';
import { prefersLightEffects } from '@/lib/motion';

const CARDS = '.card, .feature-card, .story-card';
const MAX_TILT = 5;

/** Desktop only: the card under the pointer tilts toward it and gets a soft gold spotlight. */
export function CardEffects() {
  useEffect(() => {
    if (prefersLightEffects() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches)
      return;

    let active: HTMLElement | null = null;
    let frame = 0;
    let x = 0;
    let y = 0;

    const apply = () => {
      frame = 0;
      if (!active) return;
      const r = active.getBoundingClientRect();
      const px = Math.min(1, Math.max(0, (x - r.left) / r.width));
      const py = Math.min(1, Math.max(0, (y - r.top) / r.height));
      active.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
      active.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      active.style.setProperty('--card-ry', `${((px - 0.5) * 2 * MAX_TILT).toFixed(2)}deg`);
      active.style.setProperty('--card-rx', `${((0.5 - py) * 2 * MAX_TILT).toFixed(2)}deg`);
    };
    const setActive = (card: HTMLElement | null) => {
      if (card === active) return;
      active?.classList.remove('tilting');
      active = card;
      active?.classList.add('tilting');
    };
    const onMove = (e: PointerEvent) => {
      setActive(e.target instanceof Element ? e.target.closest<HTMLElement>(CARDS) : null);
      x = e.clientX;
      y = e.clientY;
      if (active && !frame) frame = requestAnimationFrame(apply);
    };
    const onLeave = () => setActive(null);

    document.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      document.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(frame);
      setActive(null);
    };
  }, []);

  return null;
}
