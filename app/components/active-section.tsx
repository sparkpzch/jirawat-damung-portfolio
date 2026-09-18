"use client";

import { useState, useEffect } from "react";

const SECTION_IDS = ["about", "experience", "projects", "skills", "contact"];

/** Where on screen a section is considered "the one being read". */
const READING_LINE = 0.35; // of the viewport height, from the top

/**
 * Tracks which section the reader is on.
 *
 * Measured from the scroll position each frame rather than through an
 * IntersectionObserver: the observer only fires when a threshold is crossed,
 * so between two thresholds the highlight sits on the previous section and the
 * indicator looks like it is lagging a beat behind the scroll. Reading
 * `getBoundingClientRect()` for five elements once per frame is cheap, and the
 * state only changes when the active id actually changes.
 */
export function useActiveSection() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const line = window.innerHeight * READING_LINE;
      const doc = document.documentElement;

      let current = SECTION_IDS[0];
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        // The last section whose top has crossed the reading line wins.
        if (el.getBoundingClientRect().top - line <= 0) current = id;
      }

      // The final sections are shorter than a viewport, so their tops never
      // reach the line; at the end of the page the last one is always active.
      if (window.scrollY + window.innerHeight >= doc.scrollHeight - 2) {
        current = SECTION_IDS[SECTION_IDS.length - 1];
      }

      setActiveSection(current);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer.disconnect();
    };
  }, []);

  return activeSection;
}
