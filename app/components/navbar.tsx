"use client";

import { useState, useEffect, useRef } from "react";
import { navLinks } from "../data/portfolio-data";
import { navLabelKeyMap } from "../data/translations";
import { SmoothScrollLink } from "./smooth-scroll-link";
import { DarkModeToggle } from "./dark-mode-toggle";
import { LanguageToggle } from "./language-toggle";
import { ParticleToggle } from "./particle-toggle";
import { useLanguage } from "./language-context";
import { ResumeButton } from "./resume-button";

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  // Track scroll for backdrop blur
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
      className={`fixed top-0 left-0 right-0 z-50 lg:hidden transition-all duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-lg border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="flex items-center justify-between px-6 py-3">
        <SmoothScrollLink
          targetId="top"
          className="text-sm font-bold tracking-tight text-foreground"
        >
          {t("nav.title")}
        </SmoothScrollLink>

        <div className="flex items-center gap-2">
          <ParticleToggle />
          <LanguageToggle />
          <DarkModeToggle />
          <button
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-foreground/10"
          >
            <svg
              className="h-5 w-5"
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
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-1 bg-background/95 backdrop-blur-lg px-6 py-4 border-t border-border">
          {navLinks.map((link) => (
            <SmoothScrollLink
              key={link.targetId}
              targetId={link.targetId}
              className="rounded-lg px-4 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-foreground/5 hover:text-foreground"
              onClick={() => setIsOpen(false)}
            >
              {t(navLabelKeyMap[link.label] ?? link.label)}
            </SmoothScrollLink>
          ))}
          <ResumeButton variant="menu" onClick={() => setIsOpen(false)} />
        </div>
      </div>
    </nav>
  );
}

// Keep backward compatibility export
export const Navbar = MobileNav;
