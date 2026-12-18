import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from './scrollAnimations';

gsap.registerPlugin(ScrollTrigger);

/**
 * Full-Stage Desktop Horizontal Scroll Hijacking + Internal Cinema Parallax
 * Pins the unified /work stage at `top top` once the route transition settles,
 * translating vertical wheel / scroll input smoothly sideways across all cards
 * while panning each card's artwork inside its frame via containerAnimation.
 */
export function initHorizontalPortfolioScroll({
  stageEl,
  viewportEl,
  trackEl,
  onProgress,
}) {
  if (!stageEl || !viewportEl || !trackEl || prefersReducedMotion()) {
    return {
      cleanup: () => {},
      scrollToProgress: () => {},
    };
  }

  let mm = null;
  let activeTrigger = null;
  let destroyed = false;

  const setup = () => {
    if (destroyed || !stageEl || !viewportEl || !trackEl) return;

    mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const getScrollDistance = () => {
        const distance = trackEl.scrollWidth - viewportEl.clientWidth;
        return distance > 24 ? distance : 0;
      };

      const distance = getScrollDistance();
      if (distance === 0) return undefined;

      const horizontalTween = gsap.to(trackEl, {
        x: () => -getScrollDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: stageEl,
          pin: true,
          scrub: 0.45,
          start: 'top top',
          end: () => `+=${getScrollDistance()}`,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (typeof onProgress === 'function') {
              onProgress(self.progress);
            }
          },
        },
      });

      activeTrigger = horizontalTween.scrollTrigger;

      // Internal cinema-pan parallax inside every card frame
      const cardImages = gsap.utils.toArray('[data-horizontal-parallax]', trackEl);
      cardImages.forEach((img) => {
        const card = img.closest('[data-horizontal-card]') || img;
        gsap.fromTo(
          img,
          { xPercent: -5, scale: 1.1 },
          {
            xPercent: 5,
            scale: 1.1,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              containerAnimation: horizontalTween,
              start: 'left right',
              end: 'right left',
              scrub: true,
            },
          }
        );
      });

      return () => {
        activeTrigger = null;
        horizontalTween.scrollTrigger?.kill();
        horizontalTween.kill();
        gsap.set(trackEl, { clearProps: 'transform' });
        gsap.set(cardImages, { clearProps: 'transform' });
      };
    });

    ScrollTrigger.refresh();
  };

  let onPageReady = null;
  if (typeof window !== 'undefined' && window.__MIRAI_PAGE_READY__) {
    window.requestAnimationFrame(setup);
  } else if (typeof window !== 'undefined') {
    onPageReady = () => setup();
    window.addEventListener('mirai:page-ready', onPageReady, { once: true });
    window.setTimeout(() => {
      if (!mm && !destroyed) setup();
    }, 620);
  }

  const scrollToProgress = (targetProgress) => {
    if (!activeTrigger) return;
    const clamped = Math.max(0, Math.min(1, targetProgress));
    const targetY =
      activeTrigger.start + (activeTrigger.end - activeTrigger.start) * clamped;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const cleanup = () => {
    destroyed = true;
    if (onPageReady && typeof window !== 'undefined') {
      window.removeEventListener('mirai:page-ready', onPageReady);
    }
    mm?.revert();
  };

  return { cleanup, scrollToProgress };
}
