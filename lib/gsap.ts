import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register plugins once, globally
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };

/** Shorthand for creating a scroll-triggered timeline */
export function createScrollTL(
  trigger: string | Element,
  options?: ScrollTrigger.Vars
) {
  return gsap.timeline({
    scrollTrigger: {
      trigger,
      start: 'top 80%',
      toggleActions: 'play none none reverse',
      ...options,
    },
  });
}
