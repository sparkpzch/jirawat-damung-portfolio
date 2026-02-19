import Image from "next/image";
import { Icon } from "./icons";
import { AnimateOnScroll } from "./animate-on-scroll";

export function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
      <div className="rounded-[20px] bg-section-bg px-6 py-12 lg:px-12">
        {/* Heading */}
        <AnimateOnScroll animation="fade-up">
          <div className="text-center">
            <h2 className="text-5xl tracking-tight">About Me</h2>
          </div>
        </AnimateOnScroll>

        {/* Bio + Photo */}
        <div className="mt-10 flex flex-col items-center gap-10 lg:flex-row">
          <AnimateOnScroll
            animation="slide-left"
            className="flex-1 space-y-4 text-lg leading-7 text-muted"
          >
            <p>
              As a former Research Assistant at{" "}
              <strong className="text-foreground">
                Bangkok University&apos;s Center of Specialty Innovation (CoSI)
              </strong>
              , I have worked on a range of impactful projects — from building{" "}
              <strong className="text-foreground">Stin-Counseling</strong>, a
              medical training platform for{" "}
              <strong className="text-foreground">
                Chulalongkorn Hospital Thai Red Cross Society
              </strong>
              , to developing{" "}
              <strong className="text-foreground">CoSI-Drone Pilot</strong>, a
              VR flight simulator in collaboration with{" "}
              <strong className="text-foreground">
                the Defence Technology Institute (DTI)
              </strong>
              , and the{" "}
              <strong className="text-foreground">School of Survival</strong>{" "}
              game with Dentsu focusing on Run Hide Fight safety education.
            </p>
            <p>
              I am passionate about AI technology and Network Security, and I am
              always eager to learn new things that help me build better,
              real-world software.
            </p>
          </AnimateOnScroll>
          <AnimateOnScroll
            animation="slide-right"
            className="w-full max-w-92.5"
          >
            <div className="relative aspect-37/40 w-full overflow-hidden rounded-2xl">
              <Image
                src="/images/Profile-Picture-3.png"
                alt="Jirawat Damung"
                fill
                className="object-cover"
              />
            </div>
          </AnimateOnScroll>
        </div>

        {/* Education + Languages */}
        <AnimateOnScroll animation="fade-up" delay={150}>
          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
            {/* Education */}
            <div className="rounded-2xl border border-border bg-card-bg px-8 py-8 hover-lift">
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
                      3rd Year
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-tag-bg px-3.5 py-1.5 text-sm font-medium text-accent">
                      GPA 3.67
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Languages (Spoken) */}
            <div className="rounded-2xl border border-border bg-card-bg px-8 py-8 hover-lift">
              <div className="flex items-start gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-accent/10">
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 8l6 6M4 14l6-6 2 3M2 5h12M7 2l1 3" />
                    <path d="M22 22l-5-10-5 10M14.5 19h7" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight">
                    Languages
                  </h3>
                  <div className="mt-4 flex flex-col gap-3">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-tag-bg px-3.5 py-1.5 text-sm font-medium text-accent">
                        🇹🇭 Thai
                      </span>
                      <span className="text-sm text-muted">Native</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-tag-bg px-3.5 py-1.5 text-sm font-medium text-accent">
                        🇬🇧 English
                      </span>
                      <span className="text-sm text-muted">Proficient</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
