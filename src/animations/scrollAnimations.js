import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Choreographed Hero Entrance + Scroll-Synced Scrollytelling
 * 1. Plays entrance timeline once initial Loader clears (`mirai:ready`).
 * 2. Scrubs hero depth & narrative elements continuously with scroll position.
 */
export function initHeroEntrance(heroElement) {
  if (!heroElement || prefersReducedMotion()) return () => {};

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  let enterCtx = null;
  let scrubCtx = null;
  let played = false;

  const initScrollScrub = () => {
    if (isMobile || !heroElement) return;
    scrubCtx = gsap.context(() => {
      const textCol = heroElement.querySelector('[data-hero-text-col]');
      const visual = heroElement.querySelector('[data-hero-visual]');
      const scrollCue = heroElement.querySelector('[data-hero-scroll]');

      const scrubTl = gsap.timeline({
        scrollTrigger: {
          trigger: heroElement,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.65,
          invalidateOnRefresh: true,
        },
      });

      if (textCol) {
        scrubTl.to(textCol, { y: -42, opacity: 0.35, ease: 'none' }, 0);
      }
      if (visual) {
        scrubTl.to(visual, { y: 34, scale: 1.04, ease: 'none' }, 0);
      }
      if (scrollCue) {
        scrubTl.to(scrollCue, { opacity: 0, y: 14, ease: 'none' }, 0);
      }
    }, heroElement);
  };

  const playTimeline = () => {
    if (played || !heroElement) return;
    played = true;

    enterCtx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: () => {
          initScrollScrub();
          ScrollTrigger.refresh();
        },
      });

      const eyebrow = heroElement.querySelector('[data-hero-eyebrow]');
      const lines = gsap.utils.toArray('[data-hero-line]', heroElement);
      const copy = gsap.utils.toArray('[data-hero-copy]', heroElement);
      const ctas = heroElement.querySelector('[data-hero-cta]');
      const visual = heroElement.querySelector('[data-hero-visual]');
      const visualImg = visual?.querySelector('img');
      const scrollCue = heroElement.querySelector('[data-hero-scroll]');

      if (eyebrow) {
        tl.fromTo(
          eyebrow,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.42, clearProps: 'transform,opacity' }
        );
      }

      if (lines.length) {
        tl.fromTo(
          lines,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: isMobile ? 0.52 : 0.72,
            stagger: 0.08,
            clearProps: 'transform,opacity',
          },
          '-=0.22'
        );
      }

      if (copy.length) {
        tl.fromTo(
          copy,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.08,
            clearProps: 'transform,opacity',
          },
          '-=0.42'
        );
      }

      if (ctas) {
        tl.fromTo(
          ctas,
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, clearProps: 'transform,opacity' },
          '-=0.32'
        );
      }

      if (visual) {
        tl.fromTo(
          visual,
          { clipPath: 'inset(10% 0% 10% 0% round 16px)', opacity: 0.28 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 16px)',
            opacity: 1,
            duration: isMobile ? 0.65 : 0.92,
            clearProps: 'clipPath,opacity',
          },
          0.1
        );
        if (visualImg && !isMobile) {
          tl.fromTo(
            visualImg,
            { scale: 1.08 },
            { scale: 1, duration: 1.05, clearProps: 'transform' },
            0.1
          );
        }
      }

      if (scrollCue) {
        tl.fromTo(
          scrollCue,
          { opacity: 0, y: -6 },
          { opacity: 1, y: 0, duration: 0.4, clearProps: 'transform,opacity' },
          '-=0.25'
        );
      }
    }, heroElement);
  };

  if (typeof window !== 'undefined' && window.__MIRAI_READY__) {
    const frameId = window.requestAnimationFrame(playTimeline);
    return () => {
      window.cancelAnimationFrame(frameId);
      enterCtx?.revert();
      scrubCtx?.revert();
    };
  }

  const onReady = () => playTimeline();
  window.addEventListener('mirai:ready', onReady, { once: true });
  const safetyTimer = window.setTimeout(playTimeline, 1700);

  return () => {
    window.removeEventListener('mirai:ready', onReady);
    window.clearTimeout(safetyTimer);
    enterCtx?.revert();
    scrubCtx?.revert();
  };
}

/**
 * Scrollytelling Highlight Sync
 * Advances active discipline index (0..total-1) smoothly in sync with scroll position.
 */
export function initScrollProgressStep(sectionEl, totalSteps, onStepChange) {
  if (!sectionEl || !totalSteps || prefersReducedMotion()) return () => {};

  const ctx = gsap.context(() => {
    ScrollTrigger.create({
      trigger: sectionEl,
      start: 'top 68%',
      end: 'bottom 32%',
      onUpdate: (self) => {
        const idx = Math.min(
          totalSteps - 1,
          Math.max(0, Math.floor(self.progress * totalSteps))
        );
        onStepChange(idx);
      },
    });
  }, sectionEl);

  return () => ctx.revert();
}

/**
 * Registers Mirai's scroll-triggered animations within a scoped container:
 * - [data-animate="text-mask"] : Masked heading line reveal
 * - [data-animate="reveal-up"] : Smooth fade + vertical translate entrance
 * - [data-animate="stagger-group"] with [data-animate-item] : Staggered boxes/cards
 * - [data-animate="clip-reveal"] : Signature editorial mask / clip-path reveal
 */
export function initScrollAnimations(scopeElement) {
  if (!scopeElement || prefersReducedMotion()) return () => {};

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  const ctx = gsap.context(() => {
    // 1. Masked Heading Reveals
    const textMasks = gsap.utils.toArray('[data-animate="text-mask"]', scopeElement);
    textMasks.forEach((el) => {
      gsap.fromTo(
        el,
        { yPercent: 100, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: isMobile ? 0.5 : 0.72,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            once: true,
          },
        }
      );
    });

    // 2. Smooth Fade + Translate Entrances
    const revealUps = gsap.utils.toArray('[data-animate="reveal-up"]', scopeElement);
    revealUps.forEach((el) => {
      gsap.fromTo(
        el,
        { y: isMobile ? 16 : 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: isMobile ? 0.45 : 0.64,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        }
      );
    });

    // 3. Staggered Box & Card Entrances
    const staggerGroups = gsap.utils.toArray('[data-animate="stagger-group"]', scopeElement);
    staggerGroups.forEach((group) => {
      const items = group.querySelectorAll('[data-animate-item]');
      if (!items.length) return;

      gsap.fromTo(
        items,
        { y: isMobile ? 14 : 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: isMobile ? 0.42 : 0.56,
          stagger: isMobile ? 0.04 : 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 89%',
            once: true,
          },
        }
      );
    });

    // 4. Signature Image Mask / Clip-Path Reveal (vertical sections only)
    const clipReveals = gsap.utils.toArray('[data-animate="clip-reveal"]', scopeElement);
    clipReveals.forEach((wrapper) => {
      const media = wrapper.querySelector('img, video');

      gsap.fromTo(
        wrapper,
        { clipPath: 'inset(10% 0% 10% 0% round 12px)', opacity: 0.35 },
        {
          clipPath: 'inset(0% 0% 0% 0% round 12px)',
          opacity: 1,
          duration: isMobile ? 0.58 : 0.85,
          ease: 'power3.out',
          clearProps: 'clipPath,opacity',
          scrollTrigger: {
            trigger: wrapper,
            start: 'top 90%',
            once: true,
          },
        }
      );

      if (media && !isMobile) {
        gsap.fromTo(
          media,
          { scale: 1.06 },
          {
            scale: 1,
            duration: 0.95,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: wrapper,
              start: 'top 90%',
              once: true,
            },
          }
        );
      }
    });
  }, scopeElement);

  return () => ctx.revert();
}
