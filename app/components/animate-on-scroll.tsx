"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface AnimateOnScrollProps {
  children: ReactNode;
  className?: string;
  animation?: "fade-up" | "fade-in" | "slide-left" | "slide-right" | "scale-in";
  delay?: number;
  duration?: number;
  threshold?: number;
}

export function AnimateOnScroll({
  children,
  className = "",
  animation = "fade-up",
  delay = 0,
  duration = 600,
  threshold = 0.1,
}: AnimateOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold, rootMargin: "0px 0px -60px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <div
      ref={ref}
      className={`${className} ${isVisible ? `animate-${animation}` : "opacity-0 translate-y-4"}`}
      style={{
        animationDelay: isVisible ? `${delay}ms` : "0ms",
        animationDuration: isVisible ? `${duration}ms` : "300ms",
        animationFillMode: "both",
        transition: isVisible
          ? "none"
          : `opacity 300ms ease, transform 300ms ease`,
      }}
    >
      {children}
    </div>
  );
}

/* Staggered children — wraps each child with a delay */
export function StaggerChildren({
  children,
  className = "",
  animation = "fade-up" as AnimateOnScrollProps["animation"],
  stagger = 100,
  baseDelay = 0,
  duration = 500,
}: {
  children: ReactNode;
  className?: string;
  animation?: AnimateOnScrollProps["animation"];
  stagger?: number;
  baseDelay?: number;
  duration?: number;
}) {
  const items = Array.isArray(children) ? children : [children];

  return (
    <>
      {items.map((child, i) => (
        <AnimateOnScroll
          key={i}
          className={className}
          animation={animation}
          delay={baseDelay + i * stagger}
          duration={duration}
        >
          {child}
        </AnimateOnScroll>
      ))}
    </>
  );
}
