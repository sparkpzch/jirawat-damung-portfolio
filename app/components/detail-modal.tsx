"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useCallback, useState, useRef } from "react";
import { IconGitHub } from "./icons";
import {
  projects,
  type Experience,
  type Project,
} from "../data/portfolio-data";
import { type Locale } from "../data/translations";

export interface DetailModalItem {
  title: string;
  subtitle?: string;
  image?: string;
  images?: string[];
  description: string;
  tags: string[];
  period?: string;
  imageFit?: "cover" | "contain";
  links?: { label: string; href: string }[];
  extraLinks?: { label: string; href: string }[];
}

export function projectToModalItem(
  project: Project,
  locale: Locale,
  t: (key: string) => string,
): DetailModalItem {
  const id = project.id.replace("proj-", "");
  return {
    title: locale === "en" ? project.title : t(`proj-${id}.title`),
    image: project.image,
    images: project.images,
    description:
      locale === "en" ? project.description : t(`proj-${id}.description`),
    tags: project.tags,
    period: project.period
      ? locale === "en"
        ? project.period
        : t(`proj-${id}.period`)
      : undefined,
    links: [
      ...(project.github
        ? [{ label: t("projects.github"), href: project.github }]
        : []),
      ...(project.info
        ? [
            {
              label: t(project.infoLabel ?? "projects.moreInformation"),
              href: project.info,
            },
          ]
        : []),
    ],
    extraLinks: project.prizeLinks,
  };
}

export function experienceToModalItem(
  exp: Experience,
  locale: Locale,
  t: (key: string) => string,
): DetailModalItem {
  if (exp.projectId) {
    const linked = projects.find((p) => p.id === exp.projectId);
    if (linked) {
      return projectToModalItem(linked, locale, t);
    }
  }

  const id = exp.id.replace("exp-", "");
  return {
    title: locale === "en" ? exp.title : t(`exp-${id}.title`),
    subtitle: locale === "en" ? exp.org : t(`exp-${id}.org`),
    image: exp.image,
    images: exp.images,
    imageFit: exp.imageFit,
    description: locale === "en" ? exp.description : t(`exp-${id}.description`),
    tags: exp.tags,
    period: locale === "en" ? exp.period : t(`exp-${id}.period`),
    links: exp.links ?? [],
    extraLinks: exp.prizeLinks,
  };
}

interface DetailModalProps extends DetailModalItem {
  isOpen: boolean;
  onClose: () => void;
}

export function DetailModal(props: DetailModalProps) {
  const { isOpen, onClose } = props;

  const handleEsc = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose],
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("keydown", handleEsc);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [isOpen, handleEsc]);

  if (!isOpen) return null;

  // Render inner content as a separate component so useState resets on each mount
  return <DetailModalContent {...props} />;
}

/* ─── Inner content — remounts each time the modal opens, resetting all state ─── */
function DetailModalContent({
  onClose,
  title,
  period,
  image,
  images,
  description,
  tags,
  imageFit = "cover",
  links,
  extraLinks,
}: DetailModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  // Determine the image list: prefer `images` array, fallback to single `image`
  const imageList = images && images.length > 0 ? images : image ? [image] : [];
  const hasMultipleImages = imageList.length > 1;

  const scrollToIndex = (idx: number) => {
    const track = trackRef.current;
    if (track) {
      track.scrollTo({ left: idx * track.clientWidth, behavior: "smooth" });
    }
    setCurrentImageIndex(idx);
  };

  const goNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    const next = currentImageIndex < imageList.length - 1 ? currentImageIndex + 1 : 0;
    scrollToIndex(next);
  };

  const goPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    const prev = currentImageIndex > 0 ? currentImageIndex - 1 : imageList.length - 1;
    scrollToIndex(prev);
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    const idx = Math.round(track.scrollLeft / track.clientWidth);
    if (idx !== currentImageIndex && idx >= 0 && idx < imageList.length) {
      setCurrentImageIndex(idx);
    }
  };

  // Merge links and extraLinks
  const allLinks = [...(links ?? []), ...(extraLinks ?? [])];

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-backdrop-in" />

      {/* Modal Card */}
      <div
        className="relative z-10 w-full max-w-lg max-h-[90dvh] flex flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-2xl animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-foreground/5 text-foreground/60 transition-colors hover:bg-foreground/10 hover:text-foreground"
          aria-label="Close modal"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M12 4L4 12M4 4l8 8"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>

        {/* Image / Image Carousel */}
        {imageList.length > 0 && (
          <div className="relative h-48 sm:h-72 w-full overflow-hidden group shrink-0">
            <div
              ref={trackRef}
              onScroll={hasMultipleImages ? handleScroll : undefined}
              className="flex h-full w-full overflow-x-auto snap-x snap-mandatory scroll-smooth overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {imageList.map((src, idx) => (
                <div
                  key={`${src}-${idx}`}
                  className={`relative h-full w-full shrink-0 snap-center snap-always ${
                    imageFit === "contain" ? "bg-white p-8" : ""
                  }`}
                >
                  <Image
                    src={src}
                    alt={`${title} - image ${idx + 1}`}
                    fill
                    sizes="(max-width: 640px) 100vw, 512px"
                    className={`select-none pointer-events-none ${
                      imageFit === "contain" ? "object-contain" : "object-cover"
                    }`}
                    draggable={false}
                  />
                </div>
              ))}
            </div>

            {/* Navigation arrows (only when multiple images) */}
            {hasMultipleImages && (
              <>
                {/* Previous arrow */}
                <button
                  onClick={goPrev}
                  className="absolute left-2 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-all hover:bg-black/70 opacity-0 group-hover:opacity-100 [@media(hover:none)]:opacity-100"
                  aria-label="Previous image"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M15 18l-6-6 6-6" />
                  </svg>
                </button>

                {/* Next arrow */}
                <button
                  onClick={goNext}
                  className="absolute right-2 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-all hover:bg-black/70 opacity-0 group-hover:opacity-100 [@media(hover:none)]:opacity-100"
                  aria-label="Next image"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </button>

                {/* Dot indicators */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex gap-1.5">
                  {imageList.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={(e) => {
                        e.stopPropagation();
                        scrollToIndex(idx);
                      }}
                      className={`h-2 w-2 rounded-full transition-all ${
                        idx === currentImageIndex
                          ? "bg-white w-4"
                          : "bg-white/50 hover:bg-white/80"
                      }`}
                      aria-label={`Go to image ${idx + 1}`}
                    />
                  ))}
                </div>

                {/* Image counter */}
                <div className="absolute top-3 left-3 z-20 rounded-full bg-black/50 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                  {currentImageIndex + 1} / {imageList.length}
                </div>
              </>
            )}
          </div>
        )}

        {/* Content: Title → Tags → Description → Visit */}
        <div className="px-4 pb-4 pt-4 sm:px-8 sm:pb-6 sm:pt-6 overflow-y-auto">
          {/* Title & Period */}
          <h3 className="pr-8 text-2xl font-semibold tracking-tight">
            {title}
          </h3>
          {period && (
            <p className="mt-1 text-xs font-medium text-accent/80">{period}</p>
          )}

          {/* Tech stack tags */}
          {tags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="max-w-full rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold leading-snug text-accent break-words"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Description */}
          <p className="mt-4 text-base leading-7 text-muted">{description}</p>

          {/* Visit button(s) — includes links + extraLinks */}
          {allLinks.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-3">
              {allLinks.map((link) => {
                // Prize links get gold/amber, GitHub links get the outlined GitHub icon button
                const isPrize = extraLinks?.some((el) => el.href === link.href);
                const isGitHub = link.href.includes("github.com");
                const linkClass = `inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-colors ${
                  isPrize
                    ? "bg-linear-to-r from-amber-500 via-yellow-400 to-amber-500 text-amber-950 hover:from-amber-600 hover:via-yellow-500 hover:to-amber-600 shadow-md shadow-amber-500/20"
                    : isGitHub
                      ? "border border-border text-muted hover:text-foreground hover:bg-foreground/5"
                      : "bg-accent text-accent-foreground hover:bg-accent/90"
                }`;
                const linkBody = isGitHub ? (
                  <>
                    <IconGitHub size={16} />
                    {link.label}
                  </>
                ) : (
                  <>
                    {isPrize && <span className="text-base">🏆</span>}
                    {link.label}
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M7 17L17 7M7 7h10v10" />
                    </svg>
                  </>
                );
                if (link.href.startsWith("/")) {
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={onClose}
                      className={linkClass}
                    >
                      {linkBody}
                    </Link>
                  );
                }
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {linkBody}
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
