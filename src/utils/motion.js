import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Calm, reverent scroll reveal for section containers or staggered children.
 * Animates only transform (translateY) and opacity for CLS < 0.1.
 */
export function useRevealOnScroll(ref, { selector = null, y = 20, duration = 0.75, stagger = 0.08 } = {}) {
  useEffect(() => {
    const el = ref?.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const targets = selector ? el.querySelectorAll(selector) : el;
      if (!targets || (targets.length !== undefined && targets.length === 0)) return;

      gsap.fromTo(
        targets,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration,
          stagger: selector ? stagger : 0,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [ref, selector, y, duration, stagger]);
}

/**
 * Slow, meditative continuous rotation for concentric mandala rings.
 */
export function useSlowMandalaRotation(ref, durationSec = 90) {
  useEffect(() => {
    const el = ref?.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.to(el, {
        rotation: 360,
        duration: durationSec,
        repeat: -1,
        ease: 'none',
        transformOrigin: '50% 50%',
      });
    }, el);

    return () => ctx.revert();
  }, [ref, durationSec]);
}
