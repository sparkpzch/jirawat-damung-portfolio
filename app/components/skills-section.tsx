import { AnimateOnScroll } from "./animate-on-scroll";
import { skillCategories } from "../data/portfolio-data";

function SkillTag({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center rounded-lg bg-tag-bg px-3.5 py-1.5 text-sm font-medium text-accent">
      {label}
    </span>
  );
}

export function SkillsSection() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
      <AnimateOnScroll animation="fade-up">
        <div className="text-center">
          <h2 className="text-5xl tracking-tight">Skills &amp; Technologies</h2>
          <p className="mt-3 text-base text-muted">
            A comprehensive toolkit for building modern applications
          </p>
        </div>
      </AnimateOnScroll>

      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
        {skillCategories.map((cat, i) => (
          <AnimateOnScroll key={cat.title} animation="fade-up" delay={i * 100}>
            <div className="rounded-xl border border-border bg-card-bg px-6 py-6 hover-lift">
              <h3 className="text-2xl tracking-tight text-accent">
                {cat.title}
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
