import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from './scrollAnimations';

gsap.registerPlugin(ScrollTrigger);

/**
 * Editorial Page-to-Page Curtain & Opacity Transition
 * Uses a fixed curtain sweep + pure opacity fade (no transform on the page
 * wrapper) so ScrollTrigger pin geometry never shifts or breaks on route changes.
 */
export function animatePageEnter({ contentEl, curtainEl }) {
  if (!contentEl) return () => {};

  if (typeof window !== 'undefined') {
    window.__MIRAI_PAGE_READY__ = false;
  }

  if (prefersReducedMotion()) {
    gsap.set(contentEl, { opacity: 1, clearProps: 'opacity' });
    if (curtainEl) gsap.set(curtainEl, { scaleY: 0, opacity: 0 });
    if (typeof window !== 'undefined') {
      window.__MIRAI_PAGE_READY__ = true;
      window.dispatchEvent(new CustomEvent('mirai:page-ready'));
    }
    return () => {};
  }

  const tl = gsap.timeline({
    onComplete: () => {
      if (typeof window !== 'undefined') {
        window.__MIRAI_PAGE_READY__ = true;
        window.dispatchEvent(new CustomEvent('mirai:page-ready'));
      }
      ScrollTrigger.refresh(true);
    },
  });

  if (curtainEl) {
    tl.fromTo(
      curtainEl,
      { scaleY: 1, opacity: 1, transformOrigin: 'top center' },
      {
        scaleY: 0,
        opacity: 0.92,
        duration: 0.52,
        ease: 'power3.inOut',
        clearProps: 'opacity',
      },
      0
    );
  }

  tl.fromTo(
    contentEl,
    { opacity: 0 },
    {
      opacity: 1,
      duration: 0.45,
      ease: 'power2.out',
      clearProps: 'opacity',
    },
    0.1
  );

  return () => {
    tl.kill();
  };
}
