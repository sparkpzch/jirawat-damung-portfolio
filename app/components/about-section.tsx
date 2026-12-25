"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Icon, IconArrowUpRight } from "./icons";
import { AnimateOnScroll } from "./animate-on-scroll";
import { useLanguage } from "./language-context";
import { certificates } from "../data/portfolio-data";

const profilePhotos = [
  "/images/Me.JPG",
  "/images/Presentation.JPG",
  "/images/Vut1.JPG",
  "/images/Profile-Picture-3.png",
  "/images/Internship2.jpg",
];

function ProfileGallery() {
  const [index, setIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollToIndex = (target: number) => {
    const track = trackRef.current;
    if (track) {
      track.scrollTo({ left: target * track.clientWidth, behavior: "smooth" });
    }
    setIndex(target);
  };

  const goPrev = () =>
    scrollToIndex(index > 0 ? index - 1 : profilePhotos.length - 1);
  const goNext = () =>
    scrollToIndex(index < profilePhotos.length - 1 ? index + 1 : 0);

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    const nextIdx = Math.round(track.scrollLeft / track.clientWidth);
    if (nextIdx !== index && nextIdx >= 0 && nextIdx < profilePhotos.length) {
      setIndex(nextIdx);
    }
  };

  return (
    <div className="group relative rounded-2xl bg-linear-to-br from-accent/70 via-accent-2/40 to-transparent p-px shadow-xl shadow-accent/10">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[calc(1rem-1px)] bg-card-bg">
        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="flex h-full w-full overflow-x-auto snap-x snap-mandatory scroll-smooth overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {profilePhotos.map((src, i) => (
            <div
              key={src}
              className="relative h-full w-full shrink-0 snap-center snap-always overflow-hidden"
            >
              <Image
                src={src}
                alt={`Jirawat Damang ${i + 1}`}
                fill
                sizes="(min-width: 640px) 280px, 320px"
                className="object-cover select-none pointer-events-none transition-transform duration-700 group-hover:scale-105"
                draggable={false}
              />
            </div>
          ))}
        </div>

        {/* Keeps the white indicator dots legible over bright photos */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-black/45 to-transparent" />

        <button
          onClick={goPrev}
          aria-label="Previous photo"
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-all hover:bg-black/70 opacity-0 group-hover:opacity-100 [@media(hover:none)]:opacity-100"
        >
          <svg
            width="16"
            height="16"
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
        <button
          onClick={goNext}
          aria-label="Next photo"
          className="absolute right-2 top-1/2 -translate-y-1/2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-all hover:bg-black/70 opacity-0 group-hover:opacity-100 [@media(hover:none)]:opacity-100"
        >
          <svg
            width="16"
            height="16"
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

        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex gap-1.5">
          {profilePhotos.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollToIndex(i)}
              aria-label={`Go to photo ${i + 1}`}
              className={`h-2 w-2 rounded-full transition-all ${
                i === index ? "bg-white w-4" : "bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function AboutSection() {
  const { t, locale } = useLanguage();

  return (
    <section id="about" className="mb-24">
      <AnimateOnScroll animation="fade-up">
        {/* Section heading (visible on mobile, sr-only on desktop like Brittany Chiang) */}
        <h2 className="mb-8 text-sm font-bold uppercase tracking-widest text-foreground lg:sr-only">
          {t("about.heading")}
        </h2>
      </AnimateOnScroll>

      {/* Bio */}
      <AnimateOnScroll animation="fade-up" delay={50}>
        <div className="prose-justify space-y-4 text-base leading-relaxed text-muted">
          <p dangerouslySetInnerHTML={{ __html: t("about.bio1") }} />
          <p dangerouslySetInnerHTML={{ __html: t("about.bio2") }} />
        </div>
      </AnimateOnScroll>

      {/* Photo beside education + languages, so the row reads as one balanced block */}
      <AnimateOnScroll animation="fade-up" delay={100}>
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <div className="mx-auto w-full max-w-xs sm:max-w-none">
            <ProfileGallery />
          </div>

          <div className="flex flex-col gap-4">
            {/* Education */}
            <div className="spotlight-card group flex-1 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                  <Icon name="learning" size={22} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold tracking-tight text-foreground">
                    {t("about.university")}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {t("about.degree")}
                  </p>
                  <p className="text-xs text-muted">{t("about.school")}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="inline-flex items-center rounded-full bg-tag-bg px-2.5 py-1 text-[11px] font-medium text-accent">
                      GPA 3.69
                    </span>
                    <span className="inline-flex items-center rounded-full bg-tag-bg px-2.5 py-1 text-[11px] font-medium text-accent">
                      {t("about.graduated")}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Languages */}
            <div className="spotlight-card group rounded-xl p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-accent"
                  >
                    <path d="M5 8l6 6M4 14l6-6 2 3M2 5h12M7 2l1 3" />
                    <path d="M22 22l-5-10-5 10M14.5 19h7" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold tracking-tight text-foreground">
                    {t("about.languages")}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="inline-flex max-w-full items-center rounded-full bg-tag-bg px-2.5 py-1 text-[11px] font-medium leading-snug text-accent break-words">
                      {t("about.thai")}
                    </span>
                    <span className="inline-flex max-w-full items-center rounded-full bg-tag-bg px-2.5 py-1 text-[11px] font-medium leading-snug text-accent break-words">
                      {t("about.english")}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AnimateOnScroll>

      {/* Certificates */}
      <AnimateOnScroll animation="fade-up" delay={150}>
        <div className="mt-4 spotlight-card rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-accent"
              >
                <circle cx="12" cy="8" r="6" />
                <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
              </svg>
            </div>
            <h3 className="text-sm font-semibold tracking-tight text-foreground">
              {t("about.certificates")}
            </h3>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {certificates.map((cert) => (
              <a
                key={cert.id}
                href={cert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/cert flex flex-col justify-between rounded-lg border border-border/70 bg-background/40 p-4 transition-colors hover:border-accent/50 hover:bg-accent/5"
              >
                <div>
                  <p className="text-xs font-semibold leading-snug text-foreground group-hover/cert:text-accent transition-colors">
                    {cert.title}
                  </p>
                  <p className="mt-1 text-[11px] text-muted">
                    {cert.issuer} ·{" "}
                    {locale === "en" ? cert.issued : t(`${cert.id}.issued`)}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-medium text-accent">
                  {t("about.verifyCredential")}
                  <IconArrowUpRight size={12} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </AnimateOnScroll>
    </section>
  );
}
