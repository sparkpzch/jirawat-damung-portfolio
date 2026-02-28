"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
  type ReactNode,
} from "react";
import { type Locale, getTranslation } from "../data/translations";

type Overrides = Record<string, Record<string, string>>;

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Always start with "en" on both server and client to avoid hydration mismatch
  const [locale, setLocaleState] = useState<Locale>("en");
  const [overrides, setOverrides] = useState<Overrides>({});

  // After mount, sync locale from localStorage and fetch overrides
  useEffect(() => {
    const saved = localStorage.getItem("language") as Locale | null;
    if (saved === "th") {
      setLocaleState("th");
      document.documentElement.lang = "th";
    }

    // Fetch translation overrides (admin-edited translations)
    fetch("/api/translations")
      .then((res) => (res.ok ? res.json() : { en: {}, th: {} }))
      .then((data: Overrides) => setOverrides(data))
      .catch(() => {});
  }, []);

  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale);
    localStorage.setItem("language", newLocale);
    document.documentElement.lang = newLocale;
  }, []);

  // t() checks overrides first, then falls back to static translations
  const t = useCallback(
    (key: string) => {
      const override = overrides[locale]?.[key];
      if (override) return override;
      return getTranslation(locale, key);
    },
    [locale, overrides],
  );

  const value = useMemo(
    () => ({ locale, setLocale, t }),
    [locale, setLocale, t],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx)
    throw new Error("useLanguage must be used within a LanguageProvider");
  return ctx;
}
