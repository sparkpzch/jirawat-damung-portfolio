"use client";

import { useState } from "react";
import Image from "next/image";
import { Icon } from "./icons";
import { AnimateOnScroll } from "./animate-on-scroll";
import { useLanguage } from "./language-context";

const profilePhotos = [
  "/images/Me.JPG",
  "/images/Presentation.JPG",
  "/images/Vut1.JPG",
  "/images/Profile-Picture-3.png",
  "/images/Internship2.jpg",
];

function ProfileGallery() {
  const [index, setIndex] = useState(0);

  const goPrev = () =>
    setIndex((i) => (i > 0 ? i - 1 : profilePhotos.length - 1));
  const goNext = () =>
    setIndex((i) => (i < profilePhotos.length - 1 ? i + 1 : 0));

  return (
    <div className="relative aspect-[37/40] w-full max-w-xs overflow-hidden rounded-2xl group">
      <Image
        src={profilePhotos[index]}
        alt="Jirawat Damung"
        fill
        className="object-cover"
      />

      {/* Navigation arrows */}
      <button
        onClick={goPrev}
        aria-label="Previous photo"
        className="absolute left-2 top-1/2 -translate-y-1/2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-all hover:bg-black/70 opacity-0 group-hover:opacity-100 max-sm:opacity-100"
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
        className="absolute right-2 top-1/2 -translate-y-1/2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-all hover:bg-black/70 opacity-0 group-hover:opacity-100 max-sm:opacity-100"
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

      {/* Dot indicators */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex gap-1.5">
        {profilePhotos.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`Go to photo ${i + 1}`}
            className={`h-2 w-2 rounded-full transition-all ${
              i === index ? "bg-white w-4" : "bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export function AboutSection() {
  const { t } = useLanguage();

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
        <div className="space-y-4 text-base leading-relaxed text-muted">
          <p dangerouslySetInnerHTML={{ __html: t("about.bio1") }} />
          <p dangerouslySetInnerHTML={{ __html: t("about.bio2") }} />
          <p dangerouslySetInnerHTML={{ __html: t("about.bio3") }} />
        </div>
      </AnimateOnScroll>

      {/* Profile picture gallery */}
      <AnimateOnScroll animation="fade-up" delay={100}>
        <div className="mt-8">
          <ProfileGallery />
        </div>
      </AnimateOnScroll>

      {/* Education + Languages as compact cards */}
      <AnimateOnScroll animation="fade-up" delay={150}>
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Education */}
          <div className="spotlight-card group rounded-xl p-6">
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
                    {t("about.year")}
                  </span>
                  <span className="inline-flex items-center rounded-full bg-tag-bg px-2.5 py-1 text-[11px] font-medium text-accent">
                    GPA 3.68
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
              <div>
                <h3 className="text-sm font-semibold tracking-tight text-foreground">
                  {t("about.languages")}
                </h3>
                <div className="mt-3 flex flex-col gap-2">
                  <span className="inline-flex w-fit items-center rounded-full bg-tag-bg px-2.5 py-1 text-[11px] font-medium text-accent">
                    {t("about.english")}
                  </span>
                  <span className="inline-flex w-fit items-center rounded-full bg-tag-bg px-2.5 py-1 text-[11px] font-medium text-accent">
                    {t("about.thai")}
                  </span>
                  <span className="inline-flex w-fit items-center rounded-full bg-tag-bg px-2.5 py-1 text-[11px] font-medium text-accent">
                    {t("about.japanese")}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AnimateOnScroll>
    </section>
  );
}
