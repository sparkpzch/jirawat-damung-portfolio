"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimateOnScroll } from "./animate-on-scroll";
import { DetailModal } from "./detail-modal";
import { experiences, projects, type Experience } from "../data/portfolio-data";
import {
  AdminCardActions,
  AdminAddButton,
  AdminFormModal,
  isAdminMode,
} from "./admin-panel";

/* ─── Find a matching project for an experience entry ─── */
function findProjectLinks(exp: Experience) {
  // Match by shared image path or overlapping title keywords
  const match = projects.find(
    (p) =>
      p.image === exp.image ||
      exp.title.toLowerCase().includes(p.title.toLowerCase().split(" ")[0]),
  );
  if (!match) return [];
  const links: { label: string; href: string }[] = [];
  if (match.github) links.push({ label: "GitHub", href: match.github });
  if (match.info) links.push({ label: "Visit", href: match.info });
  return links;
}

/* ─── Single Timeline Entry ─── */
function TimelineEntry({
  exp,
  isLast,
  index,
  onSelect,
  onEdit,
  onDelete,
}: {
  exp: Experience;
  isLast: boolean;
  index: number;
  onSelect: () => void;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const isEven = index % 2 === 0;

  return (
    <div className="relative flex gap-6">
      {/* Timeline rail */}
      <div className="flex flex-col items-center">
        {/* Dot — golden for awarded entries */}
        <div
          className={`relative z-10 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 shadow-sm ${
            exp.award
              ? "border-amber-400 bg-amber-400/20 shadow-amber-400/30"
              : "border-accent bg-background shadow-accent/20"
          }`}
        >
          <div
            className={`h-2.5 w-2.5 rounded-full ${
              exp.award ? "bg-amber-400" : "bg-accent"
            }`}
          />
        </div>
        {/* Line */}
        {!isLast && <div className="w-0.5 flex-1 bg-border" />}
      </div>

      {/* Content */}
      <div className={`pb-12 ${isLast ? "pb-0" : ""} flex-1`}>
        {/* Date badge */}
        <span className="inline-block rounded-full bg-tag-bg px-3 py-1 text-xs font-medium text-accent">
          {exp.period}
        </span>

        {/* Card — clickable */}
        <div className="relative">
          <AdminCardActions onEdit={onEdit} onDelete={onDelete} />
          <button
            onClick={onSelect}
            className={`group mt-3 block w-full cursor-pointer overflow-hidden rounded-2xl border text-left transition-all hover:shadow-lg ${
              exp.award
                ? "border-amber-400/50 shadow-md shadow-amber-400/10 hover:border-amber-400/70 hover:shadow-amber-400/20 award-card-glow"
                : "border-border bg-card-bg hover:border-accent/40 hover:shadow-accent/5"
            }`}
          >
            {/* Image — scroll-revealed */}
            <AnimateOnScroll
              animation={isEven ? "slide-left" : "slide-right"}
              delay={100}
            >
              <div className="relative h-44 w-full overflow-hidden sm:h-52">
                <Image
                  src={exp.image}
                  alt={exp.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 600px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-card-bg/60 to-transparent" />
                {/* Award badge overlay */}
                {exp.award && (
                  <div className="absolute top-3 right-3 z-10">
                    <span className="award-badge inline-flex items-center gap-1.5 rounded-full bg-linear-to-r from-amber-500 via-yellow-400 to-amber-500 px-3.5 py-1.5 text-xs font-bold text-amber-950 shadow-lg shadow-amber-500/30">
                      {exp.award}
                    </span>
                  </div>
                )}
              </div>
            </AnimateOnScroll>

            {/* Text */}
            <div className="space-y-2 p-5">
              <h3 className="text-lg font-semibold leading-snug tracking-tight">
                {exp.title}
              </h3>
              <p className="text-sm font-medium text-accent">{exp.org}</p>
              <p className="text-sm leading-6 text-muted line-clamp-2">
                {exp.description}
              </p>
              {exp.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-border px-2 py-0.5 text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── Experience Section ─── */
export function ExperienceSection() {
  const [selected, setSelected] = useState<Experience | null>(null);
  const [adminForm, setAdminForm] = useState<{
    open: boolean;
    initial?: Record<string, string>;
  }>({ open: false });

  const handleDelete = async (id: string) => {
    await fetch(`/api/admin/experiences?id=${id}`, { method: "DELETE" });
    window.location.reload();
  };

  const handleEdit = (exp: Experience) => {
    setAdminForm({
      open: true,
      initial: {
        ...exp,
        tags: exp.tags.join(", "),
        award: exp.award ?? "",
      },
    });
  };

  return (
    <>
      <section id="experience" className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
        <AnimateOnScroll animation="fade-up">
          <div className="text-center">
            <h2 className="text-5xl tracking-tight">Experience</h2>
          </div>
        </AnimateOnScroll>

        {/* Vertical timeline */}
        <div className="mx-auto mt-12 max-w-2xl">
          {experiences.map((exp, i) => (
            <AnimateOnScroll key={exp.id} animation="fade-up" delay={i * 80}>
              <TimelineEntry
                exp={exp}
                isLast={i === experiences.length - 1}
                index={i}
                onSelect={() => setSelected(exp)}
                onEdit={() => handleEdit(exp)}
                onDelete={() => handleDelete(exp.id)}
              />
            </AnimateOnScroll>
          ))}
        </div>

        {isAdminMode() && (
          <div className="mx-auto mt-4 max-w-2xl text-center">
            <AdminAddButton
              label="Add Experience"
              onClick={() => setAdminForm({ open: true })}
            />
          </div>
        )}
      </section>

      {/* Detail modal — same style as Projects */}
      <DetailModal
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.title ?? ""}
        subtitle={selected?.org}
        image={selected?.image ?? ""}
        description={selected?.description ?? ""}
        tags={selected?.tags ?? []}
        period={selected?.period}
        links={selected ? findProjectLinks(selected) : []}
      />

      {/* Admin form modal */}
      {adminForm.open && (
        <AdminFormModal
          type="experience"
          initial={adminForm.initial as never}
          onClose={() => setAdminForm({ open: false })}
          onSaved={() => window.location.reload()}
        />
      )}
    </>
  );
}
