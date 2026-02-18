import Image from "next/image";
import { Icon } from "./icons";
import { AnimateOnScroll } from "./animate-on-scroll";
import { highlights } from "../data/portfolio-data";

export function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
      <div className="rounded-[20px] bg-section-bg px-6 py-12 lg:px-12">
        {/* Heading */}
        <AnimateOnScroll animation="fade-up">
          <div className="text-center">
            <h2 className="text-5xl tracking-tight">About Me</h2>
            <p className="mt-2 text-base text-muted">
              work hard in silence make your success be your noise
            </p>
          </div>
        </AnimateOnScroll>

        {/* Bio + Photo */}
        <div className="mt-10 flex flex-col items-center gap-10 lg:flex-row">
          <AnimateOnScroll
            animation="slide-left"
            className="flex-1 space-y-1 text-lg leading-7 text-muted"
          >
            <p>
              I am a former Research Assistant at{" "}
              <strong className="text-foreground">
                Bangkok University&apos;s Center of Specialty Innovation (CoSI)
              </strong>
            </p>
            <p>I have worked on impactful projects including</p>
            <p>
              <strong className="text-foreground">Stin-Counseling</strong>{" "}
              medical training platform
            </p>
            <p>
              for{" "}
              <strong className="text-foreground">
                Chulalongkorn Hospital Thai Red Cross Society
              </strong>
            </p>
            <p>
              <strong className="text-foreground">School of Survival</strong>{" "}
              game with Dentsu (focusing on Run Hide Fight safety) and{" "}
              <strong className="text-foreground">CoSI-Drone Pilot</strong> VR
              simulation in collaboration with
            </p>
            <p>
              <strong className="text-foreground">
                the Defence Technology Institute (DTI)
              </strong>
            </p>
            <p>
              I am passionate about AI technology, Network Security and always
              learn new things to improve my skills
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

        {/* Highlight Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {highlights.map((h, i) => (
            <AnimateOnScroll key={h.title} animation="fade-up" delay={i * 150}>
              <div className="flex flex-col items-center rounded-2xl border border-border bg-card-bg px-6 py-6 text-center hover-lift">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/10">
                  <Icon name={h.icon} size={32} />
                </div>
                <h3 className="mt-4 text-xl tracking-tight">{h.title}</h3>
                <p className="mt-3 text-base leading-6 text-muted">
                  {h.description}
                </p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
