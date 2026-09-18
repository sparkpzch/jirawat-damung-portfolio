"use client";

import { useEffect, useRef } from "react";

/**
 * Top-of-page reading progress bar.
 *
 * Written against the DOM instead of React state: a scroll handler that calls
 * setState re-renders the tree on every frame, and the extra work is what makes
 * the bar visibly trail the scroll position. Here each frame only writes one
 * `transform`, which the compositor can apply without layout or paint — and no
 * CSS transition, so the bar lands on the true position instead of easing
 * towards it a beat late.
 */
export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    let frame = 0;

    const render = () => {
      frame = 0;
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        scrollable > 0
          ? Math.min(1, Math.max(0, window.scrollY / scrollable))
          : 0;
      bar.style.transform = `scaleX(${progress})`;
    };

    // Scroll events can fire several times per frame (and during iOS momentum
    // scrolling), so collapse them into a single write per paint.
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };

    render();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    // Lazy images and fold-out sections change the page height without a
    // scroll or resize event; without this the bar drifts out of sync.
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-60 h-[3px]"
    >
      <div className="h-full w-full bg-foreground/5">
        <div
          ref={barRef}
          className="h-full w-full origin-left bg-linear-to-r from-accent/70 via-accent to-accent-2 will-change-transform"
          style={{ transform: "scaleX(0)" }}
        />
      </div>
    </div>
  );
}
