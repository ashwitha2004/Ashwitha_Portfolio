import { useState, useEffect, useRef } from 'react';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Counts from 0 up to `target` the first time the returned ref scrolls into view.
 * Respects prefers-reduced-motion by starting at the final value instead.
 */
export function useCountUp(target, duration = 1400) {
  // Seeded lazily rather than via setState in an effect, which would cause a
  // cascading render on every mount.
  const [value, setValue] = useState(() => (prefersReducedMotion() ? target : 0));
  const ref = useRef(null);
  const hasRun = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasRun.current) return;

    if (prefersReducedMotion()) {
      hasRun.current = true;
      return;
    }

    let frame;
    let safety;
    const animate = () => {
      const start = performance.now();
      const step = (now) => {
        const t = Math.min((now - start) / duration, 1);
        // easeOutExpo — fast off the line, gentle landing
        const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
        setValue(Math.round(eased * target));
        if (t < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);

      // requestAnimationFrame is suspended on backgrounded tabs. Without this,
      // a page loaded in a background tab would render "0" instead of the real
      // figure. Timers still fire (throttled), so snap to the value regardless.
      safety = setTimeout(() => setValue(target), duration + 400);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasRun.current) {
          hasRun.current = true;
          animate();
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
      if (safety) clearTimeout(safety);
    };
  }, [target, duration]);

  return [value, ref];
}
