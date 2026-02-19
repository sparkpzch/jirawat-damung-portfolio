import Image from "next/image";
import { Icon, IconArrowDown } from "./icons";
import { SmoothScrollLink } from "./smooth-scroll-link";
import { socialLinks } from "../data/portfolio-data";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="flex min-h-[calc(100vh-64px)] flex-col items-center justify-center px-6 py-24 text-center"
    >
      <div className="relative mb-8 h-32 w-32 overflow-hidden rounded-full animate-float">
        <Image
          src="/images/profile-icon.png"
          alt="Jirawat Damung"
          fill
          className="object-cover"
          priority
        />
      </div>

      <h1 className="text-5xl leading-tight tracking-tight lg:text-6xl">
        Hi, I&apos;m <span className="text-accent">Jirawat Damung</span>
      </h1>

      <p className="mt-6 text-2xl font-bold leading-8 text-muted">
        Full-Stack Developer &amp; Gamification Specialist
      </p>

      <div className="mx-auto mt-8 max-w-3xl space-y-1 text-lg leading-7 text-muted">
        <p>3rd-year student and Global AI Competition winner</p>
        <p>I specialize in Full-Stack and Unity development</p>
        <p>
          Previously, as a Research Assistant, I built simulation software for
          major organizations like Chulalongkorn Hospital and the Defence
          Technology Institute (DTI)
        </p>
        <p>
          I am passionate about using AI and Network Security to create
          practical real-world software
        </p>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <SmoothScrollLink
          targetId="projects"
          className="rounded-lg bg-accent px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent/90"
        >
          View My Work
        </SmoothScrollLink>
        <SmoothScrollLink
          targetId="contact"
          className="rounded-lg border border-border px-6 py-2.5 text-sm font-medium transition-colors hover:bg-foreground/5"
        >
          Contact
        </SmoothScrollLink>
        <a
          href="https://drive.google.com/drive/folders/1fxZ4rbBJAY6krp_c5tmK2VL0VTwgiyVR?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-accent px-6 py-2.5 text-sm font-medium text-accent transition-colors hover:bg-accent/10"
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
          Download Resume
        </a>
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
