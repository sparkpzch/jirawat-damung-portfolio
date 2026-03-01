"use client";

import { useState, useEffect, useRef } from "react";
import { navLinks } from "../data/portfolio-data";
import { navLabelKeyMap } from "../data/translations";
import { SmoothScrollLink } from "./smooth-scroll-link";
import { DarkModeToggle } from "./dark-mode-toggle";
import { LanguageToggle } from "./language-toggle";
import { ParticleToggle } from "./particle-toggle";
import { useLanguage } from "./language-context";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  // Close menu on Escape key
  useEffect(() => {
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setIsOpen(false);
    }
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, []);

  return (
    <nav
      ref={menuRef}
      className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md"
    >
      <div className="flex items-center justify-between px-6 py-4 lg:px-20">
        <SmoothScrollLink
          targetId="top"
          className="text-xl font-semibold tracking-tight text-foreground"
        >
          {t("nav.title")}
        </SmoothScrollLink>

        {/* Desktop nav */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <SmoothScrollLink
              key={link.targetId}
              targetId={link.targetId}
              className="text-base font-medium text-foreground/80 transition-colors hover:text-foreground"
            >
              {t(navLabelKeyMap[link.label] ?? link.label)}
            </SmoothScrollLink>
          ))}
          <ParticleToggle />
          <LanguageToggle />
          <DarkModeToggle />
        </div>

        {/* Mobile: particle toggle + language toggle + dark mode toggle + hamburger */}
        <div className="flex items-center gap-3 md:hidden">
          <ParticleToggle />
          <LanguageToggle />
          <DarkModeToggle />
          <button
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-foreground/10"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      <div
        className={`overflow-hidden border-t border-border transition-all duration-300 ease-in-out md:hidden ${
          isOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0 border-t-0"
        }`}
      >
        <div className="flex flex-col gap-1 px-6 py-4">
          {navLinks.map((link) => (
            <SmoothScrollLink
              key={link.targetId}
              targetId={link.targetId}
              className="rounded-lg px-4 py-3 text-base font-medium text-foreground/80 transition-colors hover:bg-foreground/5 hover:text-foreground"
              onClick={() => setIsOpen(false)}
            >
              {t(navLabelKeyMap[link.label] ?? link.label)}
            </SmoothScrollLink>
          ))}
        </div>
      </div>
    </nav>
  );
}
