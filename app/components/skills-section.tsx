"use client";

import { AnimateOnScroll } from "./animate-on-scroll";
import { skillCategories } from "../data/portfolio-data";
import { skillCategoryKeyMap } from "../data/translations";
import { useLanguage } from "./language-context";

function SkillTag({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center rounded-lg bg-tag-bg px-3.5 py-1.5 text-sm font-medium text-accent">
      {label}
    </span>
  );
}

export function SkillsSection() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
      <AnimateOnScroll animation="fade-up">
        <div className="text-center">
          <h2 className="text-5xl tracking-tight">{t("skills.heading")}</h2>
        </div>
      </AnimateOnScroll>

      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((cat, i) => (
          <AnimateOnScroll key={cat.title} animation="fade-up" delay={i * 100}>
            <div className="rounded-xl border border-border bg-card-bg px-6 py-6 hover-lift">
              <h3 className="text-2xl tracking-tight text-accent">
                {t(skillCategoryKeyMap[cat.title] ?? cat.title)}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {cat.skills.map((s) => (
                  <SkillTag key={s} label={s} />
                ))}
              </div>
            </div>
          </AnimateOnScroll>
        ))}
      </div>
    </section>
  );
}
