"use client";

import { useEffect, useRef } from "react";
import { useParticle } from "./particle-context";

// ── Config ────────────────────────────────────────────────────
const PARTICLE_COUNT_DESKTOP = 120;
const PARTICLE_COUNT_MOBILE = 60;
const MAX_DISTANCE = 140; // px — max line connection distance
const MOUSE_REPEL_RADIUS = 120; // px
const MOUSE_REPEL_STRENGTH = 2.5;
const SPEED_BASE = 0.35;
const LINE_WIDTH = 0.6;

// Theme palettes
const DARK_PARTICLE = { r: 180, g: 200, b: 255 }; // cool blue-white
const LIGHT_PARTICLE = { r: 80, g: 90, b: 140 }; // muted indigo

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  opacity: number;
  pulseOffset: number;
}

export function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { particlesEnabled } = useParticle();

  useEffect(() => {
    if (!particlesEnabled) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let paused = false;

    // ── Fade-in state (prevents warp on resume) ──────────────
    const FADE_DURATION = 600; // ms
    let fadeStartTime = -1;
    let globalAlpha = 0;

    // Mouse state
    const mouse = { x: -9999, y: -9999 };

    // ── Helpers ─────────────────────────────────────────────
    function isDark() {
      return document.documentElement.classList.contains("dark");
    }

    function getColor() {
      return isDark() ? DARK_PARTICLE : LIGHT_PARTICLE;
    }

    // ── Resize & particle init ───────────────────────────────
    let particles: Particle[] = [];

    function initParticles(w: number, h: number) {
      const isMobile = w < 768;
      const count = isMobile ? PARTICLE_COUNT_MOBILE : PARTICLE_COUNT_DESKTOP;
      particles = [];
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = SPEED_BASE * (0.5 + Math.random() * 0.8);
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: 1.5 + Math.random() * 1.5,
          opacity: 0.5 + Math.random() * 0.5,
          pulseOffset: Math.random() * Math.PI * 2,
        });
      }
    }

    function resize() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas!.width = w;
      canvas!.height = h;
      initParticles(w, h);
    }

    resize();

    // ── Event listeners ──────────────────────────────────────
    function onResize() {
      resize();
    }
    function onMouseMove(e: MouseEvent) {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }
    function onMouseLeave() {
      mouse.x = -9999;
      mouse.y = -9999;
    }
    function onTouchMove(e: TouchEvent) {
      if (e.touches.length > 0) {
        mouse.x = e.touches[0].clientX;
        mouse.y = e.touches[0].clientY;
      }
    }
    function onTouchEnd() {
      mouse.x = -9999;
      mouse.y = -9999;
    }
    function onVisChange() {
      paused = document.hidden;
    }

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd);
    document.addEventListener("visibilitychange", onVisChange);

    // ── Theme observer (redraws pick up new color via getColor()) ──
    const observer = new MutationObserver(() => {
      // no-op: colors update automatically in draw()
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    // ── Animation loop ───────────────────────────────────────
    let lastTime = 0;

    function draw(now: number) {
      animId = requestAnimationFrame(draw);
      if (paused) return;

      // Fade-in: ramp globalAlpha from 0 → 1 over FADE_DURATION
      if (fadeStartTime < 0) fadeStartTime = now;
      globalAlpha = Math.min(1, (now - fadeStartTime) / FADE_DURATION);

      const dt = Math.min((now - lastTime) / 16.67, 3); // normalise to 60fps
      lastTime = now;

      // canvas/ctx are guaranteed non-null: guarded above, captured in closure
      const c = canvas as HTMLCanvasElement;
      const g = ctx as CanvasRenderingContext2D;
      const w = c.width;
      const h = c.height;
      const col = getColor();
      const dark = isDark();
      const t = now * 0.001;

      g.clearRect(0, 0, w, h);

      // Update positions
      for (const p of particles) {
        // Mouse repulsion
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < MOUSE_REPEL_RADIUS && dist > 0) {
          const force = MOUSE_REPEL_STRENGTH * (1 - dist / MOUSE_REPEL_RADIUS);
          p.vx += (dx / dist) * force * 0.05;
          p.vy += (dy / dist) * force * 0.05;
        }

        // Gentle noise drift
        const noiseX = Math.sin(t * 0.4 + p.pulseOffset) * 0.012;
        const noiseY = Math.cos(t * 0.3 + p.pulseOffset * 1.3) * 0.012;
        p.vx += noiseX;
        p.vy += noiseY;

        // Speed cap + damping
        const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        const maxSpeed = SPEED_BASE * 3;
        if (speed > maxSpeed) {
          p.vx = (p.vx / speed) * maxSpeed;
          p.vy = (p.vy / speed) * maxSpeed;
        }
        p.vx *= 0.985;
        p.vy *= 0.985;

        p.x += p.vx * dt;
        p.y += p.vy * dt;

        // Wrap edges
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10;
        if (p.y > h + 10) p.y = -10;
      }

      // Draw connecting lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const lx = a.x - b.x;
          const ly = a.y - b.y;
          const lineDist = Math.sqrt(lx * lx + ly * ly);
          if (lineDist < MAX_DISTANCE) {
            const alpha =
              (1 - lineDist / MAX_DISTANCE) *
              0.5 *
              a.opacity *
              b.opacity *
              (dark ? 1 : 0.6) *
              globalAlpha;
            g.strokeStyle = `rgba(${col.r},${col.g},${col.b},${alpha})`;
            g.lineWidth = LINE_WIDTH;
            g.beginPath();
            g.moveTo(a.x, a.y);
            g.lineTo(b.x, b.y);
            g.stroke();
          }
        }
      }

      // Draw particles
      for (const p of particles) {
        // Subtle pulse
        const pulse = 0.8 + 0.2 * Math.sin(t * 1.5 + p.pulseOffset);
        const alpha = p.opacity * pulse * (dark ? 0.85 : 0.55) * globalAlpha;

        // Glow
        const glowSize = p.radius * 4;
        const grd = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowSize);
        grd.addColorStop(0, `rgba(${col.r},${col.g},${col.b},${alpha})`);
        grd.addColorStop(
          0.4,
          `rgba(${col.r},${col.g},${col.b},${alpha * 0.4})`,
        );
        grd.addColorStop(1, `rgba(${col.r},${col.g},${col.b},0)`);

        g.beginPath();
        g.arc(p.x, p.y, glowSize, 0, Math.PI * 2);
        g.fillStyle = grd;
        g.fill();

        // Core dot
        g.beginPath();
        g.arc(p.x, p.y, p.radius * pulse, 0, Math.PI * 2);
        g.fillStyle = `rgba(${col.r},${col.g},${col.b},${alpha})`;
        g.fill();
      }
    }

    animId = requestAnimationFrame(draw);

    // ── Cleanup ──────────────────────────────────────────────
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      document.removeEventListener("visibilitychange", onVisChange);
      observer.disconnect();
    };
  }, [particlesEnabled]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        pointerEvents: "none",
      }}
      aria-hidden="true"
    />
  );
}
