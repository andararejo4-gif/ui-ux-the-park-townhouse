(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.TPTMotion = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const PRESETS = {
    subtle: {
      label: 'Halus',
      fast: '140ms',
      base: '220ms',
      slow: '360ms',
      ease: 'cubic-bezier(0.22, 0.61, 0.36, 1)',
      stagger: '40ms',
      revealY: '10px',
      scale: '1.01',
      hoverLift: '-2px',
      timeScale: 0.8
    },
    expressive: {
      label: 'Ekspresif',
      fast: '180ms',
      base: '320ms',
      slow: '560ms',
      ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
      stagger: '70ms',
      revealY: '22px',
      scale: '1.03',
      hoverLift: '-4px',
      timeScale: 1
    },
    off: {
      label: 'Mati',
      fast: '1ms',
      base: '1ms',
      slow: '1ms',
      ease: 'linear',
      stagger: '0ms',
      revealY: '0px',
      scale: '1',
      hoverLift: '0px',
      timeScale: 0.001
    }
  };

  function normalizePreset(value) {
    return Object.prototype.hasOwnProperty.call(PRESETS, value) ? value : 'subtle';
  }

  function prefersReducedMotion() {
    return typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function applyToElement(el, preset, options) {
    if (!el) return null;
    const requested = normalizePreset(preset);
    const reduced = prefersReducedMotion();
    const effective = (reduced && !(options && options.ignoreReducedMotion)) ? 'off' : requested;
    const tokens = PRESETS[effective];
    if (el.setAttribute) el.setAttribute('data-motion', effective);
    if (el.style && el.style.setProperty) {
      el.style.setProperty('--motion-fast', tokens.fast);
      el.style.setProperty('--motion-base', tokens.base);
      el.style.setProperty('--motion-slow', tokens.slow);
      el.style.setProperty('--motion-ease', tokens.ease);
      el.style.setProperty('--motion-stagger', tokens.stagger);
      el.style.setProperty('--motion-reveal-y', tokens.revealY);
      el.style.setProperty('--motion-scale', tokens.scale);
      el.style.setProperty('--motion-hover-lift', tokens.hoverLift);
      el.style.setProperty('--motion-time-scale', String(tokens.timeScale));
    }
    return { requested, effective, tokens, reduced };
  }

  function apply(preset, options) {
    if (typeof document === 'undefined') return null;
    const opts = options || {};
    const root = document.documentElement;
    const result = applyToElement(root, preset, opts);
    if (opts.slug && window.localStorage) {
      try {
        window.localStorage.setItem(`tpt:motion:${opts.slug}`, result.requested);
      } catch (_) { /* storage may be disabled */ }
    }
    if (window.gsap) {
      try {
        window.gsap.globalTimeline.timeScale(result.tokens.timeScale);
      } catch (_) { /* gsap may not be ready */ }
    }
    return result;
  }

  function readOverride(slug) {
    if (!slug || typeof window === 'undefined' || !window.localStorage) return null;
    try {
      const value = window.localStorage.getItem(`tpt:motion:${slug}`);
      return value && Object.prototype.hasOwnProperty.call(PRESETS, value) ? value : null;
    } catch (_) {
      return null;
    }
  }

  function resolve(projectPreset, slug, allowOverride) {
    if (allowOverride) {
      const override = readOverride(slug);
      if (override) return override;
    }
    return normalizePreset(projectPreset);
  }

  return {
    PRESETS,
    normalizePreset,
    prefersReducedMotion,
    applyToElement,
    apply,
    readOverride,
    resolve
  };
});
