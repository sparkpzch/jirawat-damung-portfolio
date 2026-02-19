"use client";

import { useState } from "react";
import Image from "next/image";
import { IconGitHub, IconArrowUpRight } from "./icons";
import { AnimateOnScroll } from "./animate-on-scroll";
import { DetailModal } from "./detail-modal";
import { projects, type Project } from "../data/portfolio-data";

function ProjectCard({
  project,
  onSelect,
}: {
  project: Project;
  onSelect: () => void;
}) {
  return (
    <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-border bg-card-bg hover-lift">
      {/* Image — clickable */}
      <button
        onClick={onSelect}
        className="relative h-48 w-full shrink-0 overflow-hidden cursor-pointer"
        aria-label={`View details of ${project.title}`}
      >
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 hover:scale-105"
        />
      </button>

      {/* Content — clickable */}
      <button
        onClick={onSelect}
        className="flex flex-1 flex-col gap-5 px-6 pt-3 pb-0 text-left cursor-pointer"
      >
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
      </button>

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

export function ProjectsSection() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <>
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
                <ProjectCard
                  project={project}
                  onSelect={() => setSelected(project)}
                />
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Detail modal */}
      <DetailModal
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.title ?? ""}
        image={selected?.image ?? ""}
        description={selected?.description ?? ""}
        tags={selected?.tags ?? []}
        links={[
          ...(selected?.github
            ? [{ label: "GitHub", href: selected.github }]
            : []),
          ...(selected?.info
            ? [{ label: "More Information", href: selected.info }]
            : []),
        ]}
      />
    </>
  );
}
