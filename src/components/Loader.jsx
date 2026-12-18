import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { siteConfig } from '../config/siteConfig';
import { prefersReducedMotion } from '../animations/scrollAnimations';
import MiraiMarkLoaderSvg from './MiraiMarkLoaderSvg';

const SESSION_KEY = 'mirai_loader_seen';

/**
 * Configurable Initial Website Loader
 * - 'monogram' : Smooth GSAP stroke-masked Mirai vector mark (Mirai_Mark_Loader geometry)
 * - 'custom'   : User-supplied asset via siteConfig.loader.customAsset
 * - 'none'     : Disabled
 */
export default function Loader() {
  const { mode, customAsset, customAlt, minDurationMs, maxDurationMs, showOncePerSession } =
    siteConfig.loader;

  const [shouldRender, setShouldRender] = useState(() => {
    if (mode === 'none' || prefersReducedMotion()) {
      if (typeof window !== 'undefined') window.__MIRAI_READY__ = true;
      return false;
    }
    if (showOncePerSession && typeof window !== 'undefined') {
      try {
        if (window.sessionStorage.getItem(SESSION_KEY) === '1') {
          window.__MIRAI_READY__ = true;
          return false;
        }
      } catch {
        // Ignore storage restriction
      }
    }
    return true;
  });

  const [customAssetFailed, setCustomAssetFailed] = useState(false);
  const overlayRef = useRef(null);
  const svgRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    if (!shouldRender) {
      if (typeof window !== 'undefined') {
        window.__MIRAI_READY__ = true;
        window.dispatchEvent(new CustomEvent('mirai:ready'));
      }
      return undefined;
    }

    let cancelled = false;
    let dismissed = false;
    let exitTl = null;
    const startTime = performance.now();

    const useCustom = mode === 'custom' && customAsset && !customAssetFailed;

    // 1. Choreograph silky GSAP reveal of Mirai's vector mark
    const ctx = gsap.context(() => {
      if (glowRef.current) {
        gsap.fromTo(
          glowRef.current,
          { scale: 0.72, opacity: 0 },
          { scale: 1, opacity: 0.85, duration: 0.9, ease: 'power2.out' }
        );
      }

      if (!useCustom && svgRef.current) {
        const leftMatte = svgRef.current.querySelector('[data-mark-matte="left"]');
        const rightMatte = svgRef.current.querySelector('[data-mark-matte="right"]');
        const markGroup = svgRef.current.querySelector('[data-mark-group]');
        const dot = svgRef.current.querySelector('[data-mark-dot]');

        if (leftMatte && rightMatte) {
          const leftLen = leftMatte.getTotalLength();
          const rightLen = rightMatte.getTotalLength();

          gsap.set(leftMatte, {
            strokeDasharray: leftLen,
            strokeDashoffset: leftLen,
          });
          gsap.set(rightMatte, {
            strokeDasharray: rightLen,
            strokeDashoffset: rightLen,
          });
          if (dot) {
            gsap.set(dot, {
              scale: 0,
              svgOrigin: '855.16 792.49',
              opacity: 0,
            });
          }
          if (markGroup) {
            gsap.set(markGroup, {
              scale: 0.93,
              svgOrigin: '540 540',
            });
          }

          const tl = gsap.timeline();

          if (markGroup) {
            tl.to(
              markGroup,
              {
                scale: 1,
                duration: 1.05,
                ease: 'power2.out',
              },
              0
            );
          }

          tl.to(
            leftMatte,
            {
              strokeDashoffset: 0,
              duration: 0.62,
              ease: 'power3.inOut',
            },
            0.04
          )
            .to(
              rightMatte,
              {
                strokeDashoffset: 0,
                duration: 0.68,
                ease: 'power3.inOut',
              },
              0.26
            );

          if (dot) {
            tl.to(
              dot,
              {
                scale: 1,
                opacity: 1,
                duration: 0.44,
                ease: 'back.out(1.65)',
              },
              0.68
            );
          }
        }
      }
    }, overlayRef);

    // 2. Smooth exit once initial resources & mark reveal settle
    const triggerDismiss = () => {
      if (cancelled || dismissed) return;
      const elapsed = performance.now() - startTime;
      const remaining = Math.max(0, (minDurationMs || 1150) - elapsed);

      window.setTimeout(() => {
        if (cancelled || dismissed) return;
        dismissed = true;

        try {
          if (showOncePerSession) {
            window.sessionStorage.setItem(SESSION_KEY, '1');
          }
        } catch {
          // Ignore storage restriction
        }

        exitTl = gsap.timeline({
          onComplete: () => {
            if (!cancelled) setShouldRender(false);
          },
        });

        if (!useCustom && svgRef.current) {
          const leftMatte = svgRef.current.querySelector('[data-mark-matte="left"]');
          const rightMatte = svgRef.current.querySelector('[data-mark-matte="right"]');
          const dot = svgRef.current.querySelector('[data-mark-dot]');

          if (dot) {
            exitTl.to(
              dot,
              {
                scale: 0,
                opacity: 0,
                duration: 0.24,
                ease: 'power2.in',
              },
              0
            );
          }
          if (leftMatte) {
            const len = leftMatte.getTotalLength();
            exitTl.to(
              leftMatte,
              {
                strokeDashoffset: -len,
                duration: 0.36,
                ease: 'power3.in',
              },
              0.04
            );
          }
          if (rightMatte) {
            const len = rightMatte.getTotalLength();
            exitTl.to(
              rightMatte,
              {
                strokeDashoffset: -len,
                duration: 0.38,
                ease: 'power3.in',
              },
              0.08
            );
          }
        }

        if (overlayRef.current) {
          exitTl.to(
            overlayRef.current,
            {
              opacity: 0,
              duration: 0.38,
              ease: 'power2.inOut',
              onStart: () => {
                window.__MIRAI_READY__ = true;
                window.dispatchEvent(new CustomEvent('mirai:ready'));
              },
            },
            0.18
          );
        } else {
          window.__MIRAI_READY__ = true;
          window.dispatchEvent(new CustomEvent('mirai:ready'));
        }
      }, remaining);
    };

    const maxTimer = window.setTimeout(triggerDismiss, maxDurationMs || 2100);

    const fontsReady =
      typeof document !== 'undefined' && document.fonts?.ready
        ? document.fonts.ready.catch(() => {})
        : Promise.resolve();

    const docLoaded =
      typeof document !== 'undefined' && document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise((resolve) => {
            window.addEventListener('load', resolve, { once: true });
          });

    Promise.all([fontsReady, docLoaded]).then(triggerDismiss);

    return () => {
      cancelled = true;
      window.clearTimeout(maxTimer);
      exitTl?.kill();
      ctx.revert();
    };
  }, [shouldRender, mode, customAsset, customAssetFailed, minDurationMs, maxDurationMs, showOncePerSession]);

  if (!shouldRender || mode === 'none') return null;

  const useCustomAsset = mode === 'custom' && customAsset && !customAssetFailed;

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-live="polite"
      aria-label="Loading Mirai"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-mirai-bg overflow-hidden"
    >
      {/* Subtle burgundy ambient pulse behind the mark */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute h-64 w-64 rounded-full bg-mirai-burgundy/30 blur-[80px]"
      />

      <div className="relative z-10 flex flex-col items-center justify-center px-6">
        {useCustomAsset ? (
          <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-mirai-text p-4 shadow-2xl">
            <img
              src={customAsset}
              alt={customAlt || 'Mirai loading emblem'}
              className="h-full w-full object-contain"
              onError={() => setCustomAssetFailed(true)}
            />
          </div>
        ) : (
          <MiraiMarkLoaderSvg ref={svgRef} className="w-24 h-24 sm:w-28 sm:h-28" />
        )}
        <span className="sr-only">Loading Mirai Creative Agency</span>
      </div>
    </div>
  );
}
