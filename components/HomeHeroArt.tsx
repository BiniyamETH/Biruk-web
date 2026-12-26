'use client';

import { useEffect, useRef, useState } from 'react';
import { prefersLightEffects } from '@/lib/motion';
import { HeroFallbackArt } from './HeroFallbackArt';

const clamp = (n: number) => Math.max(-1, Math.min(1, n));

/** Home hero mockup. Tilts toward the pointer on desktop; falls back to line art if the image fails. */
export function HomeHeroArt() {
  const tilt = useRef<HTMLDivElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    // The image may already have failed before React attached onError.
    const img = image.current;
    if (img?.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  useEffect(() => {
    const el = tilt.current;
    const hero = el?.closest<HTMLElement>('.hero');
    const canTilt = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 941px)');
    if (!el || !hero || prefersLightEffects() || !canTilt.matches) return;

    let frame = 0;
    let x = 0;
    let y = 0;
    const apply = () => {
      frame = 0;
      el.style.setProperty('--ry', `${(-10 + x * 14).toFixed(2)}deg`);
      el.style.setProperty('--rx', `${(5 - y * 10).toFixed(2)}deg`);
    };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      x = clamp((e.clientX - (r.left + r.width / 2)) / r.width);
      y = clamp((e.clientY - (r.top + r.height / 2)) / r.height);
      el.classList.add('tracking');
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      el.classList.remove('tracking');
      el.style.removeProperty('--ry');
      el.style.removeProperty('--rx');
    };
    hero.addEventListener('pointermove', onMove);
    hero.addEventListener('pointerleave', onLeave);
    return () => {
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="hero-art dashboard-shot" aria-hidden="true">
      <div className="hero-3d" ref={tilt}>
        {failed ? (
          <HeroFallbackArt />
        ) : (
          <img
            ref={image}
            src="/images/hero-showcase-1120.webp?v=1"
            srcSet="/images/hero-showcase-640.webp?v=1 640w, /images/hero-showcase-800.webp?v=1 800w, /images/hero-showcase-1120.webp?v=1 1120w"
            sizes="(max-width: 940px) 100vw, 50vw"
            width={1120}
            height={630}
            fetchPriority="high"
            decoding="async"
            alt="Restaurant website designed by Velora Software, shown on laptop and phone"
            onError={() => setFailed(true)}
          />
        )}
        <span className="dash-live">
          <i /> Desktop &amp; mobile
        </span>
        <span className="dash-alert">
          <b>Built to convert</b> Bookings, menus &amp; quotes
        </span>
      </div>
    </div>
  );
}
