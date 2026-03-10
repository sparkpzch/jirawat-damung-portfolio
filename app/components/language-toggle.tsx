"use client";

import { useSyncExternalStore } from "react";
import { useLanguage } from "./language-context";

export function LanguageToggle() {
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const { locale, setLocale } = useLanguage();

  const toggle = () => {
    setLocale(locale === "en" ? "th" : "en");
  };

  // Avoid hydration mismatch – render nothing until mounted
  if (!mounted) {
    return <div className="h-9 w-9" />;
  }

  return (
    <button
      onClick={toggle}
      aria-label={locale === "en" ? "Switch to Thai" : "เปลี่ยนเป็นภาษาอังกฤษ"}
      className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-xs font-bold text-foreground transition-colors hover:bg-foreground/10"
    >
      {locale === "en" ? "TH" : "EN"}
    </button>
  );
}
