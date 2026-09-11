"use client";

import { useState, useCallback, useEffect, type FormEvent } from "react";
import { getTranslation } from "../data/translations";
import { experienceGroups, type ExperienceGroupId } from "../data/portfolio-data";

/* ─── Types ─── */
interface ProjectForm {
  id?: string;
  title: string;
  description: string;
  image: string;
  tags: string;
  github: string;
  info: string;
}

interface ExperienceForm {
  id?: string;
  groupId: ExperienceGroupId;
  title: string;
  org: string;
  period: string;
  description: string;
  tags: string;
  image: string;
  award: string;
}

type FormType = "project" | "experience";

const emptyProject: ProjectForm = {
  title: "",
  description: "",
  image: "",
  tags: "",
  github: "",
  info: "",
};

const emptyExperience: ExperienceForm = {
  groupId: experienceGroups[0].id,
  title: "",
  org: "",
  period: "",
  description: "",
  tags: "",
  image: "",
  award: "",
};

/* ─── Check if admin mode is enabled ─── */
export function isAdminMode() {
  return process.env.NEXT_PUBLIC_ADMIN_MODE === "true";
}

/* ─── Admin Edit / Delete Buttons (overlay on cards) ─── */
export function AdminCardActions({
  onEdit,
  onDelete,
}: {
  onEdit: () => void;
  onDelete: () => void;
}) {
  if (!isAdminMode()) return null;

  return (
    <div className="absolute top-2 left-2 z-20 flex gap-1.5">
      <button
        onClick={(e) => {
          e.stopPropagation();
          onEdit();
        }}
        className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-500/90 text-white shadow-md backdrop-blur-sm transition-transform hover:scale-110"
        title="Edit"
      >
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
        </svg>
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation();
          if (confirm("Are you sure you want to delete this item?")) {
            onDelete();
          }
        }}
        className="flex h-7 w-7 items-center justify-center rounded-full bg-red-500/90 text-white shadow-md backdrop-blur-sm transition-transform hover:scale-110"
        title="Delete"
      >
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="3 6 5 6 21 6" />
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        </svg>
      </button>
    </div>
  );
}

/* ─── Admin Add Buttons ─── */
export function AdminAddButton({
  label,
  onClick,
}: {
  label: string;
  onClick: () => void;
}) {
  if (!isAdminMode()) return null;

  return (
    <button
      onClick={onClick}
      className="mt-6 inline-flex items-center gap-2 rounded-xl border-2 border-dashed border-accent/40 px-5 py-3 text-sm font-medium text-accent transition-all hover:border-accent hover:bg-accent/5"
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      >
        <line x1="12" y1="5" x2="12" y2="19" />
        <line x1="5" y1="12" x2="19" y2="12" />
      </svg>
      {label}
    </button>
  );
}

/* ─── Admin Form Modal ─── */
export function AdminFormModal({
  type,
  initial,
  onClose,
  onSaved,
}: {
  type: FormType;
  initial?: ProjectForm | ExperienceForm;
  onClose: () => void;
  onSaved: () => void;
}) {
  const isEditing = !!initial?.id;
  const [saving, setSaving] = useState(false);

  const [projectForm, setProjectForm] = useState<ProjectForm>(
    type === "project"
      ? ((initial as ProjectForm) ?? emptyProject)
      : emptyProject,
  );

  const [experienceForm, setExperienceForm] = useState<ExperienceForm>(
    type === "experience"
      ? ((initial as ExperienceForm) ?? emptyExperience)
      : emptyExperience,
  );

  // ── EN/TH toggle for experience editing ──
  const [editLocale, setEditLocale] = useState<"en" | "th">("en");
  const [thForm, setThForm] = useState<ExperienceForm>(emptyExperience);

  // Load Thai translations from translations.ts (single source of truth)
  useEffect(() => {
    if (type !== "experience" || !initial?.id) return;
    const id = initial.id.replace("exp-", "");
    setThForm({
      id: initial.id,
      groupId: (initial as ExperienceForm).groupId ?? experienceGroups[0].id,
      title: getTranslation("th", `exp-${id}.title`),
      org: getTranslation("th", `exp-${id}.org`),
      period: getTranslation("th", `exp-${id}.period`),
      description: getTranslation("th", `exp-${id}.description`),
      tags: (initial as ExperienceForm).tags ?? "",
      image: (initial as ExperienceForm).image ?? "",
      award: getTranslation("th", `exp-${id}.award`),
    });
  }, [type, initial]);

  const handleSubmit = useCallback(
    async (e: FormEvent) => {
      e.preventDefault();
      setSaving(true);

      try {
        const endpoint =
          type === "project" ? "/api/admin/projects" : "/api/admin/experiences";

        const method = isEditing ? "PUT" : "POST";

        const body =
          type === "project"
            ? {
                ...projectForm,
                tags: projectForm.tags
                  .split(",")
                  .map((t) => t.trim())
                  .filter(Boolean),
              }
            : {
                ...experienceForm,
                tags: experienceForm.tags
                  .split(",")
                  .map((t) => t.trim())
                  .filter(Boolean),
              };

        // Save Thai translations if editing experience
        if (type === "experience" && isEditing && experienceForm.id) {
          const id = experienceForm.id.replace("exp-", "");
          const thKeys: Record<string, string> = {
            [`exp-${id}.title`]: thForm.title,
            [`exp-${id}.org`]: thForm.org,
            [`exp-${id}.period`]: thForm.period,
            [`exp-${id}.description`]: thForm.description,
          };
          if (thForm.award) {
            thKeys[`exp-${id}.award`] = thForm.award;
          }
          await fetch("/api/admin/translations", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ locale: "th", keys: thKeys }),
          });
        }

        const res = await fetch(endpoint, {
          method,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });

        if (!res.ok) {
          const err = await res.json();
          alert(`Error: ${err.error || "Failed to save"}`);
          return;
        }

        onSaved();
        onClose();
      } catch {
        alert(
          "Failed to save — make sure you are on localhost with admin mode enabled.",
        );
      } finally {
        setSaving(false);
      }
    },
    [type, projectForm, experienceForm, thForm, isEditing, onClose, onSaved],
  );

  return (
    <div
      className="fixed inset-0 z-200 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      <div
        className="relative z-10 w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-2xl border border-border bg-background p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-xl font-semibold tracking-tight">
          {isEditing ? "Edit" : "Add"}{" "}
          {type === "project" ? "Project" : "Experience"}
        </h3>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {type === "project" ? (
            <>
              <FormField
                label="Title"
                value={projectForm.title}
                onChange={(v) => setProjectForm((f) => ({ ...f, title: v }))}
              />
              <FormTextarea
                label="Description"
                value={projectForm.description}
                onChange={(v) =>
                  setProjectForm((f) => ({ ...f, description: v }))
                }
              />
              <FormField
                label="Image Path"
                value={projectForm.image}
                onChange={(v) => setProjectForm((f) => ({ ...f, image: v }))}
                placeholder="/images/my-project.png"
              />
              <FormField
                label="Tags (comma separated)"
                value={projectForm.tags}
                onChange={(v) => setProjectForm((f) => ({ ...f, tags: v }))}
                placeholder="React, Node.js, AWS"
              />
              <FormField
                label="GitHub URL"
                value={projectForm.github}
                onChange={(v) => setProjectForm((f) => ({ ...f, github: v }))}
                placeholder="https://github.com/..."
              />
              <FormField
                label="Visit / Info URL"
                value={projectForm.info}
                onChange={(v) => setProjectForm((f) => ({ ...f, info: v }))}
                placeholder="https://..."
              />
            </>
          ) : (
            <>
              {/* EN/TH toggle for experience form */}
              {isEditing && (
                <div className="flex items-center gap-1 rounded-lg border border-border p-0.5 w-fit">
                  <button
                    type="button"
                    onClick={() => setEditLocale("en")}
                    className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                      editLocale === "en"
                        ? "bg-accent text-accent-foreground"
                        : "text-muted hover:text-foreground"
                    }`}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditLocale("th")}
                    className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                      editLocale === "th"
                        ? "bg-accent text-accent-foreground"
                        : "text-muted hover:text-foreground"
                    }`}
                  >
                    TH
                  </button>
                </div>
              )}

              {editLocale === "en" ? (
                <>
                  <FormField
                    label="Title"
                    value={experienceForm.title}
                    onChange={(v) =>
                      setExperienceForm((f) => ({ ...f, title: v }))
                    }
                  />
                  <FormField
                    label="Organization"
                    value={experienceForm.org}
                    onChange={(v) =>
                      setExperienceForm((f) => ({ ...f, org: v }))
                    }
                  />
                  <FormField
                    label="Period"
                    value={experienceForm.period}
                    onChange={(v) =>
                      setExperienceForm((f) => ({ ...f, period: v }))
                    }
                    placeholder="Jan 2024 – Dec 2024"
                  />
                  <FormTextarea
                    label="Description"
                    value={experienceForm.description}
                    onChange={(v) =>
                      setExperienceForm((f) => ({ ...f, description: v }))
                    }
                  />
                  <FormField
                    label="Award (optional)"
                    value={experienceForm.award}
                    onChange={(v) =>
                      setExperienceForm((f) => ({ ...f, award: v }))
                    }
                    placeholder="🏆 Best Award"
                  />
                </>
              ) : (
                <>
                  <FormField
                    label="Title (ภาษาไทย)"
                    value={thForm.title}
                    onChange={(v) => setThForm((f) => ({ ...f, title: v }))}
                  />
                  <FormField
                    label="Organization (ภาษาไทย)"
                    value={thForm.org}
                    onChange={(v) => setThForm((f) => ({ ...f, org: v }))}
                  />
                  <FormField
                    label="Period (ภาษาไทย)"
                    value={thForm.period}
                    onChange={(v) => setThForm((f) => ({ ...f, period: v }))}
                    placeholder="ม.ค. 2567 – ธ.ค. 2567"
                  />
                  <FormTextarea
                    label="Description (ภาษาไทย)"
                    value={thForm.description}
                    onChange={(v) =>
                      setThForm((f) => ({ ...f, description: v }))
                    }
                  />
                  <FormField
                    label="Award (ภาษาไทย, optional)"
                    value={thForm.award}
                    onChange={(v) => setThForm((f) => ({ ...f, award: v }))}
                    placeholder="🏆 รางวัลดีเด่น"
                  />
                </>
              )}

              {/* Shared fields (same for both languages) */}
              <FormSelect
                label="Group"
                value={experienceForm.groupId}
                onChange={(v) =>
                  setExperienceForm((f) => ({
                    ...f,
                    groupId: v as ExperienceGroupId,
                  }))
                }
                options={experienceGroups.map((g) => ({
                  value: g.id,
                  label: g.label,
                }))}
              />
              <FormField
                label="Image Path"
                value={experienceForm.image}
                onChange={(v) => setExperienceForm((f) => ({ ...f, image: v }))}
                placeholder="/images/my-experience.png"
              />
              <FormField
                label="Tags (comma separated)"
                value={experienceForm.tags}
                onChange={(v) => setExperienceForm((f) => ({ ...f, tags: v }))}
                placeholder="Unity, C#"
              />
            </>
          )}

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-foreground/5"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-accent px-5 py-2 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/90 disabled:opacity-50"
            >
              {saving ? "Saving..." : isEditing ? "Save Changes" : "Add"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ─── Floating Admin Toolbar ─── */
export function AdminToolbar() {
  if (!isAdminMode()) return null;

  return (
    <div className="fixed bottom-4 left-1/2 z-150 -translate-x-1/2 rounded-full border border-amber-400/50 bg-amber-950/90 px-5 py-2.5 shadow-lg backdrop-blur-sm">
      <div className="flex items-center gap-2">
        <div className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
        <span className="text-xs font-medium text-amber-200">
          Admin Mode — Local Dev Only
        </span>
      </div>
    </div>
  );
}

/* ─── Reusable Form Fields ─── */
function FormField({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-muted">{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-1 w-full rounded-lg border border-border bg-card-bg px-3 py-2 text-sm text-foreground outline-none transition-colors focus:border-accent"
      />
    </div>
  );
}

function FormSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-muted">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-lg border border-border bg-card-bg px-3 py-2 text-sm text-foreground outline-none transition-colors focus:border-accent"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function FormTextarea({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-muted">{label}</label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={4}
        className="mt-1 w-full rounded-lg border border-border bg-card-bg px-3 py-2 text-sm text-foreground outline-none transition-colors focus:border-accent resize-y"
      />
    </div>
  );
}
