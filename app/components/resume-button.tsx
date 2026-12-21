"use client";

import { useLanguage } from "./language-context";

const RESUME_HREF = "/Jirawat-Damang-Resume.pdf";

function IconFileText({ size = 15 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  );
}

function IconExternal({ size = 13 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0 opacity-75 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    >
      <path d="M7 17L17 7M7 7h10v10" />
    </svg>
  );
}

export function ResumeButton({
  variant,
  onClick,
}: {
  variant: "floating" | "hero" | "menu";
  onClick?: () => void;
}) {
  const { t } = useLanguage();
  const label = t("hero.resume");

  if (variant === "floating") {
    return (
      <a
        href={RESUME_HREF}
        target="_blank"
        rel="noopener noreferrer"
        className="group hidden lg:inline-flex fixed top-6 right-6 z-40 items-center gap-2 rounded-full border border-accent/30 bg-card-bg/80 px-4 py-2.5 text-xs font-semibold text-foreground shadow-lg shadow-black/10 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent hover:shadow-accent/15"
      >
        <IconFileText size={15} />
        <span>{label}</span>
        <IconExternal size={13} />
      </a>
    );
  }

  if (variant === "hero") {
    return (
      <a
        href={RESUME_HREF}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex items-center gap-2 rounded-lg border border-accent/40 bg-accent/10 px-5 py-2 text-sm font-medium text-accent transition-colors hover:bg-accent/15"
      >
        <IconFileText size={15} />
        <span>{label}</span>
        <IconExternal size={13} />
      </a>
    );
  }

  return (
    <a
      href={RESUME_HREF}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className="group mt-1 flex items-center justify-between rounded-lg border border-accent/30 bg-accent/10 px-4 py-2.5 text-sm font-medium text-accent transition-colors hover:bg-accent/15"
    >
      <span className="inline-flex items-center gap-2">
        <IconFileText size={15} />
        <span>{label}</span>
      </span>
      <IconExternal size={14} />
    </a>
  );
}
