"use client";

import { useMemo, useState, useRef, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { IconGitHub, IconArrowUpRight } from "./icons";
import { AnimateOnScroll } from "./animate-on-scroll";
import { projects, type Project } from "../data/portfolio-data";
import {
  AdminCardActions,
  AdminAddButton,
  AdminFormModal,
  isAdminMode,
} from "./admin-panel";
import { useLanguage } from "./language-context";
import { type Locale } from "../data/translations";

function ProjectCard({
  project,
  onSelect,
  onEdit,
  onDelete,
  t,
  locale,
}: {
  project: Project;
  onSelect: () => void;
  onEdit: () => void;
  onDelete: () => void;
  t: (key: string) => string;
  locale: Locale;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const id = project.id.replace("proj-", "");
  const title = locale === "en" ? project.title : t(`proj-${id}.title`);
  const period = project.period
    ? locale === "en"
      ? project.period
      : t(`proj-${id}.period`)
    : undefined;
  const description =
    locale === "en" ? project.description : t(`proj-${id}.description`);
  // A project can name its own label ("Explore in 3D", "Visit");
  // otherwise fall back to the generic wording.
  const infoLabel = t(
    project.infoLabel ??
      (project.github ? "projects.moreInfo" : "projects.moreInformation"),
  );

  const handleMouseMove = (e: MouseEvent) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  const hasActions = Boolean(project.github || project.info);

  return (
    <div className="relative h-full w-full">
      <AdminCardActions onEdit={onEdit} onDelete={onDelete} />
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        className="spotlight-card group flex h-full w-full flex-col rounded-xl transition-all"
      >
        {/* Image */}
        <button
          onClick={onSelect}
          className="relative h-44 w-full shrink-0 overflow-hidden rounded-t-xl cursor-pointer"
          aria-label={`View details of ${project.title}`}
        >
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 640px) 100vw, 380px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-linear-to-t from-card-bg/40 to-transparent" />
          {project.badge && (
            <span className="absolute left-3 top-3 z-10 inline-flex max-w-[calc(100%-1.5rem)] items-center rounded-full bg-background/85 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-foreground backdrop-blur-sm border border-border/70 break-words">
              {project.badge}
            </span>
          )}
        </button>

        {/* Content */}
        <div className="flex flex-1 flex-col p-5">
          <button
            onClick={onSelect}
            className="block w-full text-left cursor-pointer"
          >
            <h3 className="text-sm font-semibold leading-snug tracking-tight text-foreground group-hover:text-accent transition-colors">
              {title}
            </h3>
            {period && (
              <p className="mt-1 text-xs font-medium text-accent/80">
                {period}
              </p>
            )}
            <p className="mt-2 text-sm leading-relaxed text-muted line-clamp-3">
              {description}
            </p>
          </button>

          {/* Tags */}
          {project.tags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="max-w-full rounded-full bg-accent/10 px-2.5 py-0.5 text-[11px] font-medium leading-snug text-accent break-words"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Actions */}
          {hasActions && (
            <div className="mt-auto pt-4 flex flex-wrap items-center gap-2">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:text-foreground hover:bg-foreground/5"
                >
                  <IconGitHub size={14} />
                  {t("projects.github")}
                </a>
              )}
              {project.info && project.info.startsWith("/") ? (
                <Link
                  href={project.info}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 text-xs font-medium text-accent-foreground transition-colors hover:bg-accent/90"
                >
                  <IconArrowUpRight size={14} className="text-accent-foreground" />
                  {infoLabel}
                </Link>
              ) : project.info ? (
                <a
                  href={project.info}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 text-xs font-medium text-accent-foreground transition-colors hover:bg-accent/90"
                >
                  <IconArrowUpRight size={14} className="text-accent-foreground" />
                  {infoLabel}
                </a>
              ) : null}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection({
  onSelect,
}: {
  onSelect: (project: Project) => void;
}) {
  const [adminForm, setAdminForm] = useState<{
    open: boolean;
    initial?: Record<string, string | boolean>;
  }>({ open: false });
  const { t, locale } = useLanguage();

  // Always sort Num, A-Z so future projects added later stay in order automatically
  const sortedProjects = useMemo(
    () =>
      [...projects].sort((a, b) =>
        a.title.localeCompare(b.title, "en", {
          numeric: true,
          sensitivity: "base",
        }),
      ),
    [],
  );

  const handleDelete = async (id: string) => {
    await fetch(`/api/admin/projects?id=${id}`, { method: "DELETE" });
    window.location.reload();
  };

  const handleEdit = (project: Project) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { images: _images, prizeLinks: _prizeLinks, ...rest } = project;
    setAdminForm({
      open: true,
      initial: {
        ...rest,
        tags: project.tags.join(", "),
        github: project.github ?? "",
        info: project.info ?? "",
      },
    });
  };

  return (
    <>
      <section id="projects" className="mb-24">
        <AnimateOnScroll animation="fade-up">
          <h2 className="mb-8 text-sm font-bold uppercase tracking-widest text-foreground lg:sr-only">
            {t("projects.heading")}
          </h2>
        </AnimateOnScroll>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {sortedProjects.map((project, i) => (
            <AnimateOnScroll
              key={project.id}
              className="flex"
              animation="fade-up"
              delay={(i % 2) * 80}
            >
              <ProjectCard
                project={project}
                onSelect={() => onSelect(project)}
                onEdit={() => handleEdit(project)}
                onDelete={() => handleDelete(project.id)}
                t={t}
                locale={locale}
              />
            </AnimateOnScroll>
          ))}
        </div>

        {isAdminMode() && (
          <div className="mt-8 text-center">
            <AdminAddButton
              label="Add Project"
              onClick={() => setAdminForm({ open: true })}
            />
          </div>
        )}
      </section>

      {/* Admin form modal */}
      {adminForm.open && (
        <AdminFormModal
          type="project"
          initial={adminForm.initial as never}
          onClose={() => setAdminForm({ open: false })}
          onSaved={() => window.location.reload()}
        />
      )}
    </>
  );
}
