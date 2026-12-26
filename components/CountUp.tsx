'use client';

import { useEffect, useRef } from 'react';
import { prefersLightEffects } from '@/lib/motion';

const DURATION = 1400;

/** Counts up to `value` once. The real number is in the HTML, so it is correct without JavaScript. */
export function CountUp({ value, prefix = '' }: { value: number; prefix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const format = (n: number) => prefix + Math.round(n).toLocaleString('en-CA');

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersLightEffects()) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / DURATION));
      el.textContent = format(value * (1 - (1 - t) ** 3));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      el.textContent = format(value);
    };
  }, [value, prefix]);

  return <span ref={ref}>{format(value)}</span>;
}
