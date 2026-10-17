"use client";

import { useLanguage } from "./language-context";

const CREDIT_LINK =
  "font-medium text-foreground/80 transition-colors hover:text-accent";

const builtWith = [
  { label: "Next.js", href: "https://nextjs.org" },
  { label: "Tailwind CSS", href: "https://tailwindcss.com" },
  { label: "Motion", href: "https://motion.dev" },
  { label: "Three.js", href: "https://threejs.org" },
];

export function SiteFooter() {
  const { t } = useLanguage();

  return (
    <footer className="max-w-md text-sm leading-relaxed text-muted">
      <p>
        {t("footer.inspired")}{" "}
        <a
          href="https://brittanychiang.com"
          target="_blank"
          rel="noopener noreferrer"
          className={CREDIT_LINK}
        >
          Brittany Chiang
        </a>
        . {t("footer.builtWith")}{" "}
        {builtWith.map((item, i) => (
          <span key={item.label}>
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={CREDIT_LINK}
            >
              {item.label}
            </a>
            {i < builtWith.length - 2 ? ", " : i === builtWith.length - 2 ? " & " : "."}
          </span>
        ))}
      </p>
    </footer>
  );
}
