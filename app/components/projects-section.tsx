"use client";

import { useState } from "react";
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
  const id = project.id.replace("proj-", "");
  const title = locale === "en" ? project.title : t(`proj-${id}.title`);
  const description =
    locale === "en" ? project.description : t(`proj-${id}.description`);
  return (
    <div
      className={`relative flex flex-1 flex-col overflow-hidden rounded-2xl border hover-lift ${
        project.featured
          ? "border-accent/40 bg-card-bg shadow-2xl shadow-accent/20 ring-1 ring-accent/30"
          : "border-border bg-card-bg"
      }`}
    >
      {project.featured && (
        <div className="absolute top-4 right-4 z-20 pointer-events-none">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-lg shadow-accent/40">
            <span>✨</span> Interactive 3D - Experimental
          </span>
        </div>
      )}
      <AdminCardActions onEdit={onEdit} onDelete={onDelete} />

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
          {title}
        </h3>
        <p className="text-base leading-6 text-muted">{description}</p>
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
            {t("projects.github")}
          </a>
        )}
        {project.info && project.info.startsWith("/") ? (
          <Link
            href={project.info}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-accent py-1.5 text-sm font-medium text-white transition-colors hover:bg-accent/90"
          >
            <IconArrowUpRight size={16} className="text-white" />
            {project.github
              ? t("projects.moreInfo")
              : t("projects.moreInformation")}
          </Link>
        ) : project.info ? (
          <a
            href={project.info}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-accent py-1.5 text-sm font-medium text-white transition-colors hover:bg-accent/90"
          >
            <IconArrowUpRight size={16} className="text-white" />
            {project.github
              ? t("projects.moreInfo")
              : t("projects.moreInformation")}
          </a>
        ) : null}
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
      <section id="projects" className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
        <div className="rounded-[20px] bg-projects-bg px-6 py-12 lg:px-12">
          <AnimateOnScroll animation="fade-up">
            <div className="text-center">
              <h2 className="text-5xl tracking-tight">
                {t("projects.heading")}
              </h2>
            </div>
          </AnimateOnScroll>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, i) => (
              <AnimateOnScroll
                key={project.id}
                className="flex"
                animation="fade-up"
                delay={i * 120}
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
        </div>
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
        links={[
          ...(selected?.github
            ? [{ label: t("projects.github"), href: selected.github }]
            : []),
          ...(selected?.info
            ? [
                {
                  label: t("projects.moreInformation"),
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
