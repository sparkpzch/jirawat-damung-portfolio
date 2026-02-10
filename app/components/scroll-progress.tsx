"use client";

import { useEffect, useRef, useState } from "react";

interface ScrollProgressProps {
  targetId: string;
}

export function ScrollProgress({ targetId }: ScrollProgressProps) {
  const [progress, setProgress] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const handleScroll = () => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (!el) return;

        const rect = el.getBoundingClientRect();
        const viewportH = window.innerHeight;

        // Progress: 0 when the section top hits the bottom of the viewport,
        //           1 when the section bottom leaves the top of the viewport.
        const sectionStart = rect.top - viewportH; // negative once section enters
        const sectionEnd = rect.bottom; // positive while section is onscreen

        if (sectionStart < 0 && sectionEnd > 0) {
          // We are inside the section
          setIsInView(true);
          const traveled = -sectionStart;
          const total = rect.height + viewportH;
          setProgress(Math.min(1, Math.max(0, traveled / total)));
        } else {
          setIsInView(false);
          if (sectionStart >= 0) setProgress(0);
          if (sectionEnd <= 0) setProgress(1);
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    handleScroll();
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [targetId]);

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-60 h-1 transition-opacity duration-300 ${
        isInView ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <div className="h-full w-full bg-gray-200/50">
        <div
          className="h-full bg-linear-to-r from-accent/70 via-accent to-accent/70 will-change-[width]"
          style={{
            width: `${progress * 100}%`,
            transition: "width 80ms linear",
          }}
        />
      </div>
    </div>
  );
}
