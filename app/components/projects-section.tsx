"use client";

import { useState, useRef, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { IconGitHub, IconArrowUpRight } from "./icons";
import { AnimateOnScroll } from "./animate-on-scroll";
import { DetailModal } from "./detail-modal";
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
  // A project can name its own label ("Visit GitHub", "Explore in 3D");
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

  return (
    <div className="relative w-full">
      <AdminCardActions onEdit={onEdit} onDelete={onDelete} />
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        className={`spotlight-card group w-full rounded-xl transition-all ${
          project.featured
            ? "border-accent/30 ring-1 ring-accent/20 shadow-lg shadow-accent/10"
            : ""
        }`}
      >
        {project.featured ? (
          /* ── Featured card: horizontal layout ── */
          <div className="flex flex-col sm:flex-row">
            {/* Image — left side on sm+ */}
            <button
              onClick={onSelect}
              className="relative h-44 w-full shrink-0 overflow-hidden rounded-t-xl sm:h-auto sm:w-[55%] sm:rounded-l-xl sm:rounded-tr-none cursor-pointer"
              aria-label={`View details of ${project.title}`}
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 640px) 100vw, 330px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-card-bg/30 to-transparent sm:bg-linear-to-r" />
            </button>

            {/* Content — right side */}
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                {/* Badge & Period */}
                <div className="flex flex-wrap items-center gap-2">
                  {project.badge && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent-foreground shadow-md shadow-accent/40">
                      {project.badge}
                    </span>
                  )}
                  {period && (
                    <span className="text-xs font-medium text-muted">
                      {period}
                    </span>
                  )}
                </div>

                <button
                  onClick={onSelect}
                  className="mt-3 block w-full text-left cursor-pointer"
                >
                  <h3 className="text-base font-semibold tracking-tight text-foreground group-hover:text-accent transition-colors">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {description}
                  </p>
                </button>

                {project.tags.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-accent/10 px-2.5 py-0.5 text-[11px] font-medium text-accent"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-5 flex items-center gap-2">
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
                    className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-xs font-medium text-accent-foreground transition-colors hover:bg-accent/90"
                  >
                    <IconArrowUpRight size={14} className="text-accent-foreground" />
                    {infoLabel}
                  </Link>
                ) : project.info ? (
                  <a
                    href={project.info}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-xs font-medium text-accent-foreground transition-colors hover:bg-accent/90"
                  >
                    <IconArrowUpRight size={14} className="text-accent-foreground" />
                    {infoLabel}
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        ) : (
          /* ── Regular card: vertical layout ── */
          <>
            {/* Image */}
            <button
              onClick={onSelect}
              className="relative h-40 w-full overflow-hidden rounded-t-xl cursor-pointer"
              aria-label={`View details of ${project.title}`}
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, 300px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-card-bg/40 to-transparent" />
            </button>

            {/* Content */}
            <div className="flex flex-1 flex-col p-5">
              <button
                onClick={onSelect}
                className="block w-full text-left cursor-pointer"
              >
                <h3 className="text-sm font-semibold tracking-tight text-foreground group-hover:text-accent transition-colors">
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
                      className="rounded-full bg-accent/10 px-2.5 py-0.5 text-[11px] font-medium text-accent"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Actions */}
              <div className="mt-auto pt-4 flex items-center gap-2">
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
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [adminForm, setAdminForm] = useState<{
    open: boolean;
    initial?: Record<string, string | boolean>;
  }>({ open: false });
  const { t, locale } = useLanguage();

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
          {projects.map((project, i) => (
            <AnimateOnScroll
              key={project.id}
              className={`flex ${project.featured ? "sm:col-span-2" : ""}`}
              animation="fade-up"
              delay={i * 80}
            >
              <ProjectCard
                project={project}
                onSelect={() => setSelected(project)}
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

      {/* Detail modal */}
      <DetailModal
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        title={
          selected
            ? locale === "en"
              ? selected.title
              : t(`proj-${selected.id.replace("proj-", "")}.title`)
            : ""
        }
        image={selected?.image ?? ""}
        images={selected?.images}
        description={
          selected
            ? locale === "en"
              ? selected.description
              : t(`proj-${selected.id.replace("proj-", "")}.description`)
            : ""
        }
        tags={selected?.tags ?? []}
        period={
          selected?.period
            ? locale === "en"
              ? selected.period
              : t(`proj-${selected.id.replace("proj-", "")}.period`)
            : undefined
        }
        links={[
          ...(selected?.github
            ? [{ label: t("projects.github"), href: selected.github }]
            : []),
          ...(selected?.info
            ? [
                {
                  label: t(
                    selected.infoLabel ?? "projects.moreInformation",
                  ),
                  href: selected.info,
                },
              ]
            : []),
        ]}
        extraLinks={selected?.prizeLinks}
      />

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
