"use client";

import Image from "next/image";
import { Icon, IconArrowDown } from "./icons";
import { SmoothScrollLink } from "./smooth-scroll-link";
import { socialLinks } from "../data/portfolio-data";
import { useLanguage } from "./language-context";

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section
      id="hero"
      className="flex min-h-[calc(100vh-64px)] flex-col items-center justify-center px-6 py-24 text-center"
    >
      <div className="relative mb-8 h-32 w-32 overflow-hidden rounded-full animate-float">
        <Image
          src="/images/profile-icon.png"
          alt="Jirawat Damang"
          fill
          className="object-cover"
          priority
        />
      </div>

      <h1 className="text-5xl leading-tight tracking-tight lg:text-6xl">
        {t("hero.greeting")}{" "}
        <span className="text-accent">{t("hero.name")}</span>
      </h1>

      <p className="mt-6 text-2xl font-bold leading-8 text-muted">
        {t("hero.subtitle")}
      </p>

      <div className="mx-auto mt-8 max-w-3xl space-y-1 text-lg leading-7 text-muted">
        <p>{t("hero.bio1")}</p>
        <p>{t("hero.bio2")}</p>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <SmoothScrollLink
          targetId="contact"
          className="rounded-lg border border-border px-6 py-2.5 text-sm font-medium transition-colors hover:bg-foreground/5"
        >
          {t("hero.contact")}
        </SmoothScrollLink>
      </div>

      <div className="mt-10 flex items-center gap-6">
        {socialLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            {...(!link.href.startsWith("mailto:") && {
              target: "_blank",
              rel: "noopener noreferrer",
            })}
            aria-label={link.label}
            className="transition-all duration-300 hover:opacity-70 hover:scale-110"
          >
            <Icon name={link.icon} size={24} />
          </a>
        ))}
      </div>

      {/* Down Arrow */}
      <SmoothScrollLink
        targetId="about"
        aria-label="Scroll down"
        className="mt-12 animate-bounce text-muted transition-colors hover:text-accent"
      >
        <IconArrowDown size={32} />
      </SmoothScrollLink>
    </section>
  );
}
