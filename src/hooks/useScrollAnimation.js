import { useEffect, useRef } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initScrollAnimations } from '../animations/scrollAnimations';

/**
 * Hook that scopes GSAP ScrollTrigger animations to the returned container ref
 * and refreshes triggers safely on dependency updates.
 */
export function useScrollAnimation(deps = []) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    const cleanup = initScrollAnimations(el);
    const refreshId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    const lateRefreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 350);

    return () => {
      window.cancelAnimationFrame(refreshId);
      window.clearTimeout(lateRefreshId);
      cleanup();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return containerRef;
}
