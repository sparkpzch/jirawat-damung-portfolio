"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

interface ParticleContextValue {
  particlesEnabled: boolean;
  setParticlesEnabled: (enabled: boolean) => void;
}

const ParticleContext = createContext<ParticleContextValue | null>(null);

export function ParticleProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("particlesEnabled");
    if (saved !== null) {
      setTimeout(() => setEnabled(saved === "true"), 0);
    }
  }, []);

  const handleSetEnabled = (val: boolean) => {
    setEnabled(val);
    localStorage.setItem("particlesEnabled", val.toString());
  };

  return (
    <ParticleContext.Provider
      value={{
        particlesEnabled: enabled,
        setParticlesEnabled: handleSetEnabled,
      }}
    >
      {children}
    </ParticleContext.Provider>
  );
}

export function useParticle() {
  const ctx = useContext(ParticleContext);
  if (!ctx)
    throw new Error("useParticle must be used within a ParticleProvider");
  return ctx;
}
