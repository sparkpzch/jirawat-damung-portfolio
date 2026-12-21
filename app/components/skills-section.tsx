"use client";

import { useRef, type MouseEvent } from "react";
import { AnimateOnScroll } from "./animate-on-scroll";
import { skillCategories } from "../data/portfolio-data";
import { skillCategoryKeyMap } from "../data/translations";
import { useLanguage } from "./language-context";

function SkillCategory({
  title,
  skills,
  translatedTitle,
}: {
  title: string;
  skills: string[];
  translatedTitle: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className="spotlight-card group rounded-xl p-5"
    >
      <h3 className="text-xs font-bold uppercase tracking-widest text-accent">
        {translatedTitle}
      </h3>
      <div className="mt-3 flex flex-wrap gap-2">
        {skills.map((s) => (
          <span
            key={s}
            className="inline-flex max-w-full items-center rounded-full bg-tag-bg px-3 py-1 text-xs font-medium leading-snug text-foreground/80 break-words transition-colors group-hover:text-foreground"
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

export function SkillsSection() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="mb-24">
      <AnimateOnScroll animation="fade-up">
        <h2 className="mb-8 text-sm font-bold uppercase tracking-widest text-foreground lg:sr-only">
          {t("skills.heading")}
        </h2>
      </AnimateOnScroll>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {skillCategories.map((cat, i) => (
          <AnimateOnScroll key={cat.title} animation="fade-up" delay={i * 60}>
            <SkillCategory
              title={cat.title}
              skills={cat.skills}
              translatedTitle={t(skillCategoryKeyMap[cat.title] ?? cat.title)}
            />
          </AnimateOnScroll>
        ))}
      </div>
    </section>
  );
}
