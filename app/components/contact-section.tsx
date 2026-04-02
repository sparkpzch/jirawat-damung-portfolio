"use client";

import { useRef, type MouseEvent } from "react";
import { Icon } from "./icons";
import { AnimateOnScroll } from "./animate-on-scroll";
import { GitHubContributions } from "./github-contributions";
import { contactInfo } from "../data/portfolio-data";
import { contactLabelKeyMap } from "../data/translations";
import { useLanguage } from "./language-context";

function ContactCard({
  icon,
  label,
  value,
  href,
}: {
  icon: string;
  label: string;
  value: string;
  href?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  const content = (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className="spotlight-card group flex items-center gap-4 rounded-xl p-4"
    >
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10">
        <Icon name={icon} size={18} />
      </div>
      <div className="min-w-0">
        <p className="text-xs font-medium text-muted">{label}</p>
        <p className="text-sm font-medium text-foreground group-hover:text-accent transition-colors truncate">
          {value}
        </p>
      </div>
    </div>
  );

  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        className="block no-underline text-inherit"
      >
        {content}
      </a>
    );
  }

  return content;
}

export function ContactSection() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="mb-12">
      <AnimateOnScroll animation="fade-up">
        <h2 className="mb-8 text-sm font-bold uppercase tracking-widest text-foreground lg:sr-only">
          {t("contact.heading")}
        </h2>
      </AnimateOnScroll>

      {/* Contact cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {contactInfo.map((item, i) => {
          const translatedLabel = t(
            contactLabelKeyMap[item.label] ?? item.label,
          );
          const translatedValue =
            item.label === "Location"
              ? t("contact.locationValue")
              : item.value;

          return (
            <AnimateOnScroll key={item.label} animation="fade-up" delay={i * 60}>
              <ContactCard
                icon={item.icon}
                label={translatedLabel}
                value={translatedValue}
                href={item.href}
              />
            </AnimateOnScroll>
          );
        })}
      </div>

      {/* GitHub contributions */}
      <AnimateOnScroll animation="fade-up" delay={200}>
        <div className="mt-8">
          <GitHubContributions />
        </div>
      </AnimateOnScroll>
    </section>
  );
}
