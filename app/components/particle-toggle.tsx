"use client";

import { useParticle } from "./particle-context";
import { useLanguage } from "./language-context";

export function ParticleToggle() {
  const { particlesEnabled, setParticlesEnabled } = useParticle();
  const { t } = useLanguage();

  return (
    <button
      onClick={() => setParticlesEnabled(!particlesEnabled)}
      aria-label={
        particlesEnabled
          ? t("nav.particlesDisable") || "Disable Background Particles"
          : t("nav.particlesEnable") || "Enable Background Particles"
      }
      title={
        particlesEnabled
          ? t("nav.particlesDisable") || "Disable Background Particles"
          : t("nav.particlesEnable") || "Enable Background Particles"
      }
      className="flex h-10 w-10 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-foreground/10"
    >
      {particlesEnabled ? (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="currentColor"
          viewBox="0 0 24 24"
          className="w-5 h-5"
        >
          {/* Particles (dots) */}
          <circle cx="5" cy="6" r="1.5" />
          <circle cx="12" cy="4" r="1.2" />
          <circle cx="19" cy="7" r="1.4" />
          <circle cx="7" cy="13" r="1.3" />
          <circle cx="15" cy="12" r="1.6" />
          <circle cx="4" cy="19" r="1.2" />
          <circle cx="11" cy="18" r="1.4" />
          <circle cx="18" cy="17" r="1.3" />
          <circle cx="20" cy="13" r="1.1" />
          {/* Connecting lines */}
          <line
            x1="5"
            y1="6"
            x2="12"
            y2="4"
            stroke="currentColor"
            strokeWidth="0.5"
            opacity="0.5"
          />
          <line
            x1="12"
            y1="4"
            x2="19"
            y2="7"
            stroke="currentColor"
            strokeWidth="0.5"
            opacity="0.4"
          />
          <line
            x1="7"
            y1="13"
            x2="15"
            y2="12"
            stroke="currentColor"
            strokeWidth="0.5"
            opacity="0.5"
          />
          <line
            x1="15"
            y1="12"
            x2="19"
            y2="7"
            stroke="currentColor"
            strokeWidth="0.5"
            opacity="0.3"
          />
          <line
            x1="4"
            y1="19"
            x2="11"
            y2="18"
            stroke="currentColor"
            strokeWidth="0.5"
            opacity="0.4"
          />
          <line
            x1="11"
            y1="18"
            x2="18"
            y2="17"
            stroke="currentColor"
            strokeWidth="0.5"
            opacity="0.5"
          />
          <line
            x1="5"
            y1="6"
            x2="7"
            y2="13"
            stroke="currentColor"
            strokeWidth="0.5"
            opacity="0.3"
          />
        </svg>
      ) : (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="currentColor"
          viewBox="0 0 24 24"
          className="w-5 h-5 opacity-40"
        >
          {/* Particles (dots) — faded */}
          <circle cx="5" cy="6" r="1.5" />
          <circle cx="12" cy="4" r="1.2" />
          <circle cx="19" cy="7" r="1.4" />
          <circle cx="7" cy="13" r="1.3" />
          <circle cx="15" cy="12" r="1.6" />
          <circle cx="4" cy="19" r="1.2" />
          <circle cx="11" cy="18" r="1.4" />
          <circle cx="18" cy="17" r="1.3" />
          {/* Slash through */}
          <line
            x1="3"
            y1="3"
            x2="21"
            y2="21"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      )}
    </button>
  );
}
