export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** True when motion is unwanted, or the boot script flagged a slow device (`lite`). */
export const prefersLightEffects = () =>
  prefersReducedMotion() || document.documentElement.classList.contains('lite');
