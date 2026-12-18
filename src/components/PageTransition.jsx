import { useEffect, useRef } from 'react';
import { animatePageEnter } from '../animations/pageTransitions';

/**
 * Editorial Page-to-Page Transition Shell
 * Pairs a smooth burgundy-obsidian curtain wipe with transform-free content fade
 * so ScrollTrigger pins remain mathematically exact on every route change.
 */
export default function PageTransition({ routeKey, children }) {
  const contentRef = useRef(null);
  const curtainRef = useRef(null);

  useEffect(() => {
    const cleanup = animatePageEnter({
      contentEl: contentRef.current,
      curtainEl: curtainRef.current,
    });
    return cleanup;
  }, [routeKey]);

  return (
    <>
      <div
        ref={curtainRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40 bg-mirai-bg border-b border-mirai-accent/60"
        style={{ transform: 'scaleY(0)' }}
      />
      <div ref={contentRef} className="page-transition-shell">
        {children}
      </div>
    </>
  );
}
