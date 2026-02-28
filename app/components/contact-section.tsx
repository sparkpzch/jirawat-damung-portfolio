"use client";

import { Icon } from "./icons";
import { AnimateOnScroll } from "./animate-on-scroll";
import { GitHubContributions } from "./github-contributions";
import { contactInfo } from "../data/portfolio-data";
import { contactLabelKeyMap } from "../data/translations";
import { useLanguage } from "./language-context";

export function ContactSection() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
      <AnimateOnScroll animation="fade-up">
        <h2 className="text-center text-5xl tracking-tight">
          {t("contact.heading")}
        </h2>
      </AnimateOnScroll>

      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-2">
        {/* Left — Contact Information */}
        <div>
          <AnimateOnScroll animation="fade-up" delay={100}>
            <h3 className="text-2xl font-normal tracking-tight">
              {t("contact.info")}
            </h3>
          </AnimateOnScroll>

          <div className="mt-6 flex flex-col gap-6">
            {contactInfo.map((item, i) => {
              const translatedLabel = t(
                contactLabelKeyMap[item.label] ?? item.label,
              );
              const translatedValue =
                item.label === "Location"
                  ? t("contact.locationValue")
                  : item.value;

              return (
                <AnimateOnScroll
                  key={item.label}
                  animation="slide-right"
                  delay={i * 100}
                >
                  {item.href ? (
                    <a
                      href={item.href}
                      target={
                        item.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        item.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="flex items-center gap-4 rounded-2xl border border-border bg-card-bg px-6 py-6 hover-lift cursor-pointer no-underline text-inherit"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent/10">
                        <Icon name={item.icon} size={20} />
                      </div>
                      <div>
                        <p className="font-semibold">{translatedLabel}</p>
                        <p className="text-muted">{translatedValue}</p>
                      </div>
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 rounded-2xl border border-border bg-card-bg px-6 py-6 hover-lift">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent/10">
                        <Icon name={item.icon} size={20} />
                      </div>
                      <div>
                        <p className="font-semibold">{translatedLabel}</p>
                        <p className="text-muted">{translatedValue}</p>
                      </div>
                    </div>
                  )}
                </AnimateOnScroll>
              );
            })}
          </div>
        </div>

        {/* Right — GitHub Contributions + Google Maps */}
        <div className="flex flex-col gap-6">
          <AnimateOnScroll animation="fade-up" delay={200}>
            <GitHubContributions />
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
