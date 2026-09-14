"use client";

import Image from "next/image";
import { Icon, IconArrowDown } from "./components/icons";
import { SmoothScrollLink } from "./components/smooth-scroll-link";
import { socialLinks, navLinks } from "./data/portfolio-data";
import { navLabelKeyMap } from "./data/translations";
import { useLanguage } from "./components/language-context";
import { useActiveSection } from "./components/active-section";
import { MouseSpotlight } from "./components/mouse-spotlight";
import { ParticleBackground } from "./components/particle-background";
import { DarkModeToggle } from "./components/dark-mode-toggle";
import { LanguageToggle } from "./components/language-toggle";
import { ParticleToggle } from "./components/particle-toggle";
import { AboutSection } from "./components/about-section";
import { ExperienceSection } from "./components/experience-section";
import { ProjectsSection } from "./components/projects-section";
import { SkillsSection } from "./components/skills-section";
import { ContactSection } from "./components/contact-section";
import { AdminToolbar } from "./components/admin-panel";
import { MobileNav } from "./components/navbar";

export default function Home() {
  const { t } = useLanguage();
  const activeSection = useActiveSection();

  return (
    <div className="relative min-h-screen bg-background font-sans">
      <div className="aurora-bg" aria-hidden="true">
        <div className="aurora-grid" />
      </div>
      <ParticleBackground />
      <MouseSpotlight />
      <div className="grain-overlay" aria-hidden="true" />

      {/* Mobile nav */}
      <MobileNav />

      {/* `relative` lifts text above the fixed canvas without a stacking context that would trap modals */}
      <div className="relative mx-auto max-w-screen-xl px-6 md:px-12 lg:grid lg:grid-cols-[minmax(0,3fr)_minmax(0,7fr)] lg:items-start lg:gap-12 xl:px-24">
        {/* ─── Left Panel (sticky on desktop) ─── */}
        <header className="hidden lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:flex-col lg:justify-between lg:overflow-y-auto lg:py-16 lg:[scrollbar-width:thin]">
          <div>
            {/* Profile picture; the particle "Jirawat" is drawn into the empty slot beside it */}
            <div className="mb-6 flex items-center gap-6">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full animate-float">
                <Image
                  src="/images/profile-icon.png"
                  alt="Jirawat Damung"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div data-particle-anchor aria-hidden="true" className="h-20 min-w-0 flex-1" />
            </div>

            {/* Name */}
            <h1 className="text-[2.75rem] font-bold leading-tight tracking-tight">
              {t("hero.greeting")}{" "}
              <span className="text-accent">{t("hero.name")}</span>
            </h1>

            {/* Subtitle */}
            <h2 className="mt-3 text-lg font-medium text-foreground/90">
              {t("hero.subtitle")}
            </h2>

            {/* Bio */}
            <p className="mt-4 max-w-xs text-base leading-relaxed text-muted">
              {t("hero.bio1")}
              <br />
              {t("hero.bio2")}
            </p>

            {/* Navigation */}
            <nav className="mt-12" aria-label="In-page navigation">
              <ul className="flex flex-col">
                {navLinks.map((link) => (
                  <li key={link.targetId}>
                    <SmoothScrollLink
                      targetId={link.targetId}
                      className={`nav-link ${activeSection === link.targetId ? "active" : ""}`}
                    >
                      <span className="nav-line" />
                      <span>{t(navLabelKeyMap[link.label] ?? link.label)}</span>
                    </SmoothScrollLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Bottom: socials + toggles */}
          <div className="flex flex-col gap-6">
            {/* CTA buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <SmoothScrollLink
                targetId="projects"
                className="rounded-lg bg-accent px-5 py-2 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/90"
              >
                {t("hero.viewWork")}
              </SmoothScrollLink>
              <a
                href="https://drive.google.com/drive/folders/1fxZ4rbBJAY6krp_c5tmK2VL0VTwgiyVR?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-accent/50 px-5 py-2 text-sm font-medium text-accent transition-colors hover:bg-accent/10"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                {t("hero.resume")}
              </a>
            </div>

            {/* Social links + toggles */}
            <div className="flex flex-wrap items-center gap-5">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  {...(!link.href.startsWith("mailto:") && {
                    target: "_blank",
                    rel: "noopener noreferrer",
                  })}
                  aria-label={link.label}
                  className="text-muted transition-all duration-200 hover:text-foreground"
                >
                  <Icon name={link.icon} size={22} />
                </a>
              ))}
              <div className="h-5 w-px bg-border" />
              <ParticleToggle />
              <LanguageToggle />
              <DarkModeToggle />
            </div>
          </div>
        </header>

        {/* ─── Mobile Hero (visible only on mobile/tablet) ─── */}
        <div className="pt-20 pb-12 lg:hidden">
          <div className="mb-6 flex items-center gap-6">
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full animate-float">
              <Image
                src="/images/profile-icon.png"
                alt="Jirawat Damung"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div data-particle-anchor="pinned" aria-hidden="true" className="h-20 min-w-0 flex-1" />
          </div>

          <h1 className="text-4xl font-bold leading-tight tracking-tight">
            {t("hero.greeting")}{" "}
            <span className="text-accent">{t("hero.name")}</span>
          </h1>

          <h2 className="mt-3 text-lg font-medium text-foreground/90">
            {t("hero.subtitle")}
          </h2>

          <p className="mt-4 text-base leading-relaxed text-muted">
            {t("hero.bio1")}
            <br />
            {t("hero.bio2")}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <SmoothScrollLink
              targetId="projects"
              className="rounded-lg bg-accent px-5 py-2 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/90"
            >
              {t("hero.viewWork")}
            </SmoothScrollLink>
            <SmoothScrollLink
              targetId="contact"
              className="rounded-lg border border-border px-5 py-2 text-sm font-medium transition-colors hover:bg-foreground/5"
            >
              {t("hero.contact")}
            </SmoothScrollLink>
            <a
              href="https://drive.google.com/drive/folders/1fxZ4rbBJAY6krp_c5tmK2VL0VTwgiyVR?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-accent/50 px-5 py-2 text-sm font-medium text-accent transition-colors hover:bg-accent/10"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              {t("hero.resume")}
            </a>
          </div>

          <div className="mt-6 flex items-center gap-5">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                {...(!link.href.startsWith("mailto:") && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                })}
                aria-label={link.label}
                className="text-muted transition-all duration-200 hover:text-foreground"
              >
                <Icon name={link.icon} size={22} />
              </a>
            ))}
          </div>

          {/* Down arrow */}
          <SmoothScrollLink
            targetId="about"
            aria-label="Scroll down"
            className="mt-10 block animate-bounce text-muted transition-colors hover:text-accent"
          >
            <IconArrowDown size={28} />
          </SmoothScrollLink>
        </div>

        {/* ─── Right Panel (scrollable content) ─── */}
        <main className="lg:py-24">
          <AboutSection />
          <ExperienceSection />
          <ProjectsSection />
          <SkillsSection />
          <ContactSection />
        </main>
      </div>

      <AdminToolbar />
    </div>
  );
}
