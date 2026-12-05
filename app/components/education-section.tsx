import { AnimateOnScroll } from "./animate-on-scroll";
import { Icon } from "./icons";

export function EducationSection() {
  return (
    <section id="education" className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
      <AnimateOnScroll animation="fade-up">
        <div className="text-center">
          <h2 className="text-5xl tracking-tight">Education</h2>
        </div>
      </AnimateOnScroll>

      <AnimateOnScroll animation="fade-up" delay={150}>
        <div className="mx-auto mt-10 max-w-2xl rounded-2xl border border-border bg-card-bg px-8 py-8 hover-lift">
          <div className="flex items-start gap-5">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-accent/10">
              <Icon name="learning" size={32} />
            </div>
            <div>
              <h3 className="text-2xl font-semibold tracking-tight">
                Bangkok University
              </h3>
              <p className="mt-1 text-lg text-muted">
                Bachelor of Science in Game and Interactive Media
              </p>
              <p className="text-muted">
                School of Information Technology and Innovation
              </p>
              <div className="mt-4 flex flex-wrap gap-4">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-tag-bg px-3.5 py-1.5 text-sm font-medium text-accent">
                  Fresh Graduate
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-tag-bg px-3.5 py-1.5 text-sm font-medium text-accent">
                  GPA 3.68
                </span>
              </div>
            </div>
          </div>
        </div>
      </AnimateOnScroll>
    </section>
  );
}
