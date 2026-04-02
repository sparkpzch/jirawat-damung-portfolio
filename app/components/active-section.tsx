"use client";

import { useState, useEffect } from "react";

const SECTION_IDS = ["about", "experience", "projects", "skills", "contact"];

export function useActiveSection() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    const visibleSections = new Map<string, number>();

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (!el) continue;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            visibleSections.set(id, entry.intersectionRatio);
          } else {
            visibleSections.delete(id);
          }

          // Pick the section with the highest visibility
          let best = "";
          let bestRatio = 0;
          for (const [sectionId, ratio] of visibleSections) {
            if (ratio > bestRatio) {
              best = sectionId;
              bestRatio = ratio;
            }
          }
          if (best) setActiveSection(best);
        },
        { threshold: [0, 0.25, 0.5, 0.75, 1], rootMargin: "-10% 0px -10% 0px" },
      );

      observer.observe(el);
      observers.push(observer);
    }

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return activeSection;
}
