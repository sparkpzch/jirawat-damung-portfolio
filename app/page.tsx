import Image from "next/image";
import {
  Icon,
  IconGitHub,
  IconArrowUpRight,
  IconArrowDown,
} from "./components/icons";
import { AnimateOnScroll } from "./components/animate-on-scroll";
import { ScrollProgress } from "./components/scroll-progress";
import { DarkModeToggle } from "./components/dark-mode-toggle";
import { GitHubContributions } from "./components/github-contributions";
import { SmoothScrollLink } from "./components/smooth-scroll-link";

const navLinks = [
  { label: "About", targetId: "about" },
  { label: "Skills", targetId: "skills" },
  { label: "Projects", targetId: "projects" },
  { label: "Contact", targetId: "contact" },
];

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/sparkpzch",
    icon: "github",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/jirawat-damung-023791343/",
    icon: "linkedin",
  },
  {
    label: "Email",
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=jirawatdamung@gmail.com",
    icon: "email",
  },
];

const highlights = [
  {
    icon: "coding",
    title: "Coding Skills",
    description:
      "C#, TypeScript, and Python, Next.js, Unity, AWS, AI integration and more",
  },
  {
    icon: "learning",
    title: "Continuous Learning",
    description:
      "I enjoy learning new technologies to constantly improve my skills and create better software",
  },
  {
    icon: "teamwork",
    title: "Teamwork & Collaboration",
    description:
      "Experienced in working with experts from different fields to turn their ideas into working software",
  },
];

const skillCategories = [
  {
    title: "Frontend",
    skills: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Backend",
    skills: [
      "Node.js",
      "C#",
      "Python",
      "REST APIs",
      "PostgreSQL",
      "Database Management",
    ],
  },
  {
    title: "DevOps & Tools",
    skills: ["Docker", "AWS", "Git", "CI/CD", "Linux"],
  },
  {
    title: "Other",
    skills: [
      "Unity",
      "System Design",
      "AI Integration",
      "UI/UX",
      "WebSockets",
      "Network Security Basics",
    ],
  },
];

interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  github?: string;
  info?: string;
}

const projects: Project[] = [
  {
    title: "Stin-Counseling",
    description:
      "A web-based training platform designed for psychiatric medical students to practice counseling skills. I architected the Full-Stack solution using Next.js and Node.js, managed data with AWS (RDS/S3) and established CI/CD pipelines for automated deployment.",
    image: "/images/project-stin-counseling.png",
    tags: ["React", "Node.js", "MySQL", "NextJS", "AWS", "RESTful APIs"],
    info: "https://www.stin-counseling.site/",
  },
  {
    title: "Good Nurse",
    description:
      "Developed a simulation game designed to train nurses in critical medication selection and decision-making processes. I implemented core gameplay mechanics and UX/UI using Unity (C#) to ensure an interactive and effective learning experience.",
    image: "/images/project-good-nurse.png",
    tags: ["Unity", "C#", "HTML5"],
    info: "https://good-nurse.itch.io/good-nurse",
  },
  {
    title: "School of Survival",
    description:
      'Programmed a Roblox simulation to educate users on the "Run Hide Fight" active shooter response strategy. I utilized Lua scripting to gamify complex safety protocols making them accessible and engaging for a wide audience.',
    image: "/images/project-school-of-survival.png",
    tags: ["Lua", "Roblox"],
    info: "https://www.roblox.com/games/16880223610/School-of-Survival",
  },
  {
    title: "CoSI Drone Pilot",
    description:
      "Developed a Virtual Reality (VR) drone flight simulator to train pilots in a risk-free environment. I implemented realistic flight physics and controller input systems to ensure an immersive training experience.",
    image: "/images/project-cosi-drone.png",
    tags: ["Unity", "C#", "MySQL"],
    info: "https://cosi.bu.ac.th/projects/cosi-pilot",
  },
  {
    title: "IEEE ChatGPT4PCG Competition",
    description:
      "Awarded for advanced Prompt Engineering skills in controlling Large Language Models (LLMs). Successfully utilized AI to generate precise procedural content demonstrating the ability to guide AI behavior for specific design goals.",
    image: "/images/project-chatgpt4pcg.png",
    tags: ["Python", "Large Language Models"],
    info: "https://chatgpt4pcg.github.io/",
  },
  {
    title: "Center of Specialty Innovation",
    description:
      'Conducted technical research and collaborated with cross functional teams to deliver functional prototypes including a VR drone flight simulator for the DTI (Unity/C#) and a "Run Hide Fight" safety game for Dentsu (Roblox/Lua).',
    image: "/images/project-cosi-innovation.png",
    info: "https://cosi.bu.ac.th/",
    tags: [],
  },
];

const contactInfo = [
  {
    icon: "email",
    label: "Email",
    value: "jirawatdamung@gmail.com",
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=jirawatdamung@gmail.com",
  },
  {
    icon: "phone",
    label: "Phone",
    value: "(+66) 92 597 6004",
    href: "tel:+66925976004",
  },
  {
    icon: "linkedin",
    label: "LinkedIn",
    value: "Jirawat Damung",
    href: "https://www.linkedin.com/in/jirawat-damung-023791343/",
  },
  {
    icon: "location",
    label: "Location",
    value: "Bangkok, Thailand",
  },
];

/* ──────────────────────── components ──────────────────────── */

function SkillTag({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center rounded-lg bg-tag-bg px-3.5 py-1.5 text-sm font-medium text-accent">
      {label}
    </span>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-border bg-card-bg hover-lift">
      {/* Image */}
      <div className="relative h-48 w-full shrink-0 overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-5 px-6 pt-3 pb-0">
        <h3 className="text-center text-[22px] leading-8 tracking-tight">
          {project.title}
        </h3>
        <p className="text-base leading-6 text-muted">{project.description}</p>
        {project.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-border px-2.5 py-0.5 text-xs font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 px-6 py-3 mt-auto">
        {project.github && (
          <a
            href={project.github}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-border py-1.5 text-sm font-medium transition-colors hover:bg-foreground/5"
          >
            <IconGitHub size={16} />
            GitHub
          </a>
        )}
        {project.info && (
          <a
            href={project.info}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-accent py-1.5 text-sm font-medium text-white transition-colors hover:bg-accent/90"
          >
            <IconArrowUpRight size={16} className="text-white" />
            {project.github ? "More Info" : "More Information"}
          </a>
        )}
      </div>
    </div>
  );
}

/* ──────────────────────── page ──────────────────────── */

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans">
      {/* ─── Scroll Progress (Projects) ─── */}
      <ScrollProgress targetId="projects" />

      {/* ───── Navigation ───── */}
      <nav className="sticky top-0 z-50 flex items-center justify-between border-b border-border bg-background/80 px-6 py-4 backdrop-blur-md lg:px-20">
        <SmoothScrollLink
          targetId="top"
          className="text-xl font-semibold tracking-tight text-foreground"
        >
          Jirawat Damung
        </SmoothScrollLink>
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <SmoothScrollLink
              key={link.targetId}
              targetId={link.targetId}
              className="text-base font-medium text-foreground/80 transition-colors hover:text-foreground"
            >
              {link.label}
            </SmoothScrollLink>
          ))}
          <DarkModeToggle />
        </div>
      </nav>

      {/* ───── Hero / Intro ───── */}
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
          Full-Stack Developer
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

        <div className="mt-10 flex items-center gap-4">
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

      {/* ───── About ───── */}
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
                  Bangkok University&apos;s Center of Specialty Innovation
                  (CoSI)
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
              <div className="relative aspect-[37/40] w-full overflow-hidden rounded-2xl">
                <Image
                  src="/images/profile-picture.png"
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
              <AnimateOnScroll
                key={h.title}
                animation="fade-up"
                delay={i * 150}
              >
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

      {/* ───── Skills ───── */}
      <section id="skills" className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
        <AnimateOnScroll animation="fade-up">
          <div className="text-center">
            <h2 className="text-5xl tracking-tight">
              Skills &amp; Technologies
            </h2>
            <p className="mt-3 text-base text-muted">
              A comprehensive toolkit for building modern applications
            </p>
          </div>
        </AnimateOnScroll>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {skillCategories.map((cat, i) => (
            <AnimateOnScroll
              key={cat.title}
              animation="fade-up"
              delay={i * 100}
            >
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

      {/* ───── Projects ───── */}
      <section id="projects" className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
        <div className="rounded-[20px] bg-projects-bg px-6 py-12 lg:px-12">
          <AnimateOnScroll animation="fade-up">
            <div className="text-center">
              <h2 className="text-5xl tracking-tight">Projects</h2>
              <p className="mt-3 text-base text-muted">
                Some of my recent work that I&apos;m proud to share
              </p>
            </div>
          </AnimateOnScroll>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, i) => (
              <AnimateOnScroll
                key={project.title}
                className="flex"
                animation="fade-up"
                delay={i * 120}
              >
                <ProjectCard project={project} />
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ───── Contact ───── */}
      <section id="contact" className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
        <AnimateOnScroll animation="fade-up">
          <h2 className="text-center text-5xl tracking-tight">Contact</h2>
        </AnimateOnScroll>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-2">
          {/* Left — Contact Information */}
          <div>
            <AnimateOnScroll animation="fade-up" delay={100}>
              <h3 className="text-2xl font-normal tracking-tight">
                Contact Information
              </h3>
            </AnimateOnScroll>

            <div className="mt-6 flex flex-col gap-6">
              {contactInfo.map((item, i) => (
                <AnimateOnScroll
                  key={item.label}
                  animation="slide-right"
                  delay={i * 100}
                >
                  <div className="flex items-center gap-4 rounded-2xl border border-border bg-card-bg px-6 py-6 hover-lift">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent/10">
                      <Icon name={item.icon} size={20} />
                    </div>
                    <div>
                      <p className="font-semibold">{item.label}</p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-muted transition-colors hover:text-foreground"
                          target={
                            item.href.startsWith("http") ? "_blank" : undefined
                          }
                          rel={
                            item.href.startsWith("http")
                              ? "noopener noreferrer"
                              : undefined
                          }
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-muted">{item.value}</p>
                      )}
                    </div>
                  </div>
                </AnimateOnScroll>
              ))}
            </div>
          </div>

          {/* Right — GitHub Contributions */}
          <div>
            <AnimateOnScroll animation="fade-up" delay={200}>
              <GitHubContributions />
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* ───── Footer ───── */}
      <footer className="border-t border-border py-8 text-center text-sm text-muted">
        &copy; {new Date().getFullYear()} Jirawat Damung. All rights reserved.
      </footer>
    </div>
  );
}
