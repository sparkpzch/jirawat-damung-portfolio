"use client";

import { useMemo, useState, useRef, type MouseEvent } from "react";
import Image from "next/image";
import { AnimateOnScroll } from "./animate-on-scroll";
import { DetailModal } from "./detail-modal";
import {
  experiences,
  experienceGroups,
  projects,
  type Experience,
  type ExperienceGroup,
} from "../data/portfolio-data";
import {
  AdminCardActions,
  AdminAddButton,
  AdminFormModal,
  isAdminMode,
} from "./admin-panel";
import { useLanguage } from "./language-context";

/** Buckets experiences under their group, preserving each group's declared
 *  order and dropping any group that currently has no entries. */
function groupExperiences(items: Experience[], groups: ExperienceGroup[]) {
  return groups
    .map((group) => ({
      group,
      items: items.filter((exp) => exp.groupId === group.id),
    }))
    .filter((bucket) => bucket.items.length > 0);
}

/* ─── Find a matching project for an experience entry ─── */
function findProjectLinks(exp: Experience) {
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

/* ─── Single Experience Card (spotlight hover) ─── */
function ExperienceCard({
  exp,
  onSelect,
  onEdit,
  onDelete,
  t,
  locale,
}: {
  exp: Experience;
  onSelect: () => void;
  onEdit: () => void;
  onDelete: () => void;
  t: (key: string) => string;
  locale: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const id = exp.id.replace("exp-", "");
  const title = locale === "en" ? exp.title : t(`exp-${id}.title`);
  const org = locale === "en" ? exp.org : t(`exp-${id}.org`);
  const period = locale === "en" ? exp.period : t(`exp-${id}.period`);
  const description =
    locale === "en" ? exp.description : t(`exp-${id}.description`);
  const award = exp.award
    ? locale === "en"
      ? exp.award
      : t(`exp-${id}.award`)
    : undefined;

  const handleMouseMove = (e: MouseEvent) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <div className="relative">
      {/* Timeline dot */}
      <div
        aria-hidden="true"
        className="absolute -left-[23px] top-5 z-10 h-2.5 w-2.5 rounded-full border-2 border-accent/60 bg-background"
      />
      <AdminCardActions onEdit={onEdit} onDelete={onDelete} />
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onClick={onSelect}
        className={`spotlight-card group cursor-pointer rounded-xl p-5 transition-all ${
          exp.award
            ? "border-amber-400/30 shadow-sm shadow-amber-400/10 hover:border-amber-400/50 award-card-glow"
            : ""
        }`}
      >
        <div className="flex gap-5">
          {/* Date column */}
          <div className="w-28 shrink-0 pt-0.5">
            <span className="text-xs font-medium uppercase tracking-wide text-muted">
              {period}
            </span>
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-semibold leading-snug text-foreground group-hover:text-accent transition-colors">
              {title}
            </h3>
            <p className="mt-0.5 text-xs font-medium text-accent/80">{org}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted line-clamp-3">
              {description}
            </p>

            {/* Award */}
            {award && (
              <div className="mt-3">
                <span className="award-badge inline-flex items-center gap-1.5 rounded-full bg-linear-to-r from-amber-500 via-yellow-400 to-amber-500 px-3 py-1 text-[11px] font-bold text-amber-950 shadow-sm">
                  {award}
                </span>
              </div>
            )}

            {/* Tags */}
            {exp.tags.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {exp.tags.map((tag) => (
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

          {/* Thumbnail */}
          <div
            className={`relative hidden h-16 w-24 shrink-0 overflow-hidden rounded-lg sm:block ${
              exp.imageFit === "contain" ? "bg-white p-2" : ""
            }`}
          >
            <Image
              src={exp.image}
              alt={exp.title}
              fill
              sizes="96px"
              className={`transition-transform duration-300 group-hover:scale-110 ${
                exp.imageFit === "contain" ? "object-contain" : "object-cover"
              }`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Group header: org name + total time invested ─── */
function ExperienceGroupHeader({
  group,
  t,
  locale,
}: {
  group: ExperienceGroup;
  t: (key: string) => string;
  locale: string;
}) {
  const label =
    locale === "en" ? group.label : t(`expgroup-${group.id}.label`);
  const org = locale === "en" ? group.org : t(`expgroup-${group.id}.org`);
  const duration =
    locale === "en" ? group.duration : t(`expgroup-${group.id}.duration`);

  return (
    <div className="mb-3 flex items-baseline justify-between gap-3">
      <div className="min-w-0">
        <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
          {label}
        </h3>
        <p className="mt-0.5 text-[11px] text-muted">{org}</p>
      </div>
      <span className="shrink-0 rounded-full bg-accent/10 px-2.5 py-1 text-[11px] font-semibold text-accent">
        {duration}
      </span>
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
  const { t, locale } = useLanguage();

  const groupedExperiences = useMemo(
    () => groupExperiences(experiences, experienceGroups),
    [],
  );

  const handleDelete = async (id: string) => {
    await fetch(`/api/admin/experiences?id=${id}`, { method: "DELETE" });
    window.location.reload();
  };

  const handleEdit = (exp: Experience) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const {
      images: _images,
      prizeLinks: _prizeLinks,
      links: _links,
      ...rest
    } = exp;
    setAdminForm({
      open: true,
      initial: {
        ...rest,
        tags: exp.tags.join(", "),
        award: exp.award ?? "",
      },
    });
  };

  return (
    <>
      <section id="experience" className="mb-24">
        <AnimateOnScroll animation="fade-up">
          <h2 className="mb-8 text-sm font-bold uppercase tracking-widest text-foreground lg:sr-only">
            {t("experience.heading")}
          </h2>
        </AnimateOnScroll>

        <div className="flex flex-col gap-8">
          {groupedExperiences.map(({ group, items }, groupIndex) => (
            <AnimateOnScroll
              key={group.id}
              animation="fade-up"
              delay={groupIndex * 60}
            >
              <ExperienceGroupHeader group={group} t={t} locale={locale} />
              <div className="relative flex flex-col gap-3 pl-8">
                {/* Timeline vertical line, scoped to this group */}
                <div
                  aria-hidden="true"
                  className="absolute left-[14px] top-4 bottom-4 w-px bg-gradient-to-b from-transparent via-accent/30 to-transparent"
                />
                {items.map((exp, i) => (
                  <AnimateOnScroll
                    key={exp.id}
                    animation="fade-up"
                    delay={i * 60}
                  >
                    <ExperienceCard
                      exp={exp}
                      onSelect={() => setSelected(exp)}
                      onEdit={() => handleEdit(exp)}
                      onDelete={() => handleDelete(exp.id)}
                      t={t}
                      locale={locale}
                    />
                  </AnimateOnScroll>
                ))}
              </div>
            </AnimateOnScroll>
          ))}
        </div>

        {isAdminMode() && (
          <div className="mt-4 text-center">
            <AdminAddButton
              label="Add Experience"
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
              : t(`exp-${selected.id.replace("exp-", "")}.title`)
            : ""
        }
        subtitle={
          selected
            ? locale === "en"
              ? selected.org
              : t(`exp-${selected.id.replace("exp-", "")}.org`)
            : undefined
        }
        image={selected?.image ?? ""}
        images={selected?.images}
        imageFit={selected?.imageFit}
        description={
          selected
            ? locale === "en"
              ? selected.description
              : t(`exp-${selected.id.replace("exp-", "")}.description`)
            : ""
        }
        tags={selected?.tags ?? []}
        period={
          selected
            ? locale === "en"
              ? selected.period
              : t(`exp-${selected.id.replace("exp-", "")}.period`)
            : undefined
        }
        links={selected ? (selected.links ?? findProjectLinks(selected)) : []}
        extraLinks={selected?.prizeLinks}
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
