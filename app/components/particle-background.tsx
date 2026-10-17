"use client";

import { useEffect, useRef } from "react";
import { useParticle } from "./particle-context";

const WORD = "Jirawat";
/** Element(s) marking where the word sits; the first one with a visible box wins. */
const ANCHOR_SELECTOR = "[data-particle-anchor]";

// ── Formation ─────────────────────────────────────────────────
const MAX_PARTICLES = 2000;
const INK_HEIGHT = 0.8; // em; tallest ink in the word, used to fit the slot height
const REFERENCE_FONT = 140; // px; dot size and depth scale relative to this
const THICKNESS = 0.25; // em; depth of the letter slab
const FOCAL = 900;

// ── Motion ────────────────────────────────────────────────────
const ASSEMBLE_MIN = 0.02; // per-frame spring; the spread staggers the assembly
const ASSEMBLE_MAX = 0.05;
const BURST = 1.2; // word widths the particles start scattered across
const SCROLL_RANGE = 1.1; // viewport heights of scroll to fully scatter the word
const SCATTER_RADIUS = 0.6; // of the larger viewport side, at full scatter
const SCATTER_FADE = 0.55; // opacity lost once fully scattered
const TILT_YAW = 0.42; // rad at the viewport edge
const TILT_PITCH = 0.22;
const IDLE_SWAY = 0.1;
const BREATH = 0.035; // em of depth ripple across the letters
const CURSOR_RADIUS = 100; // px
const CURSOR_PUSH = 2;
const RELAYOUT_THRESHOLD = 8; // px change in the slot before the word is re-sampled

// ── Rendering ─────────────────────────────────────────────────
const COLOR_STEPS = 8;
const GLOW_RATIO = 6; // sprite diameter per unit of particle size
const SPRITE_RES = 32;
const FADE_IN_MS = 1200;

type RGB = readonly [number, number, number];

interface Palette {
  from: RGB;
  to: RGB;
  intensity: number;
  halo: number;
  coreBoost: number;
  blend: GlobalCompositeOperation;
}

const PALETTES: Record<"light" | "dark", Palette> = {
  dark: {
    from: [59, 130, 246],
    to: [94, 234, 212],
    intensity: 0.9,
    halo: 0.12,
    coreBoost: 70,
    blend: "lighter", // overlapping glows bloom against black
  },
  light: {
    from: [15, 32, 92],
    to: [29, 78, 216],
    intensity: 1,
    halo: 0.05,
    coreBoost: -25, // darken the core so dots read as ink on a pale page
    blend: "source-over", // additive blending washes out to white
  },
};

interface Particle {
  hx: number; // home position on the word, relative to its centre
  hy: number;
  hz: number;
  dx: number; // scatter direction (length 0.35–1), scaled by scroll and viewport size
  dy: number;
  dz: number;
  x: number;
  y: number;
  z: number;
  ease: number;
  size: number;
  color: number;
  phase: number;
  pushX: number;
  pushY: number;
  sx: number;
  sy: number;
  scale: number;
  depth: number;
  alpha: number;
}

const between = (min: number, max: number) => min + Math.random() * (max - min);

function currentPalette() {
  return document.documentElement.classList.contains("dark")
    ? PALETTES.dark
    : PALETTES.light;
}

function mix(a: RGB, b: RGB, t: number): RGB {
  return [
    Math.round(a[0] + (b[0] - a[0]) * t),
    Math.round(a[1] + (b[1] - a[1]) * t),
    Math.round(a[2] + (b[2] - a[2]) * t),
  ];
}

/** Pre-rendered glow, so each frame is a cheap drawImage instead of a gradient. */
function makeSprite([r, g, b]: RGB, boost: number) {
  const sprite = document.createElement("canvas");
  sprite.width = SPRITE_RES;
  sprite.height = SPRITE_RES;
  const ctx = sprite.getContext("2d");
  if (!ctx) return sprite;

  const half = SPRITE_RES / 2;
  const core = (c: number) => Math.max(0, Math.min(255, c + boost));
  const gradient = ctx.createRadialGradient(half, half, 0, half, half, half);
  gradient.addColorStop(0, `rgba(${core(r)},${core(g)},${core(b)},1)`);
  gradient.addColorStop(0.2, `rgba(${r},${g},${b},0.85)`);
  gradient.addColorStop(0.45, `rgba(${r},${g},${b},0.25)`);
  gradient.addColorStop(1, `rgba(${r},${g},${b},0)`);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, SPRITE_RES, SPRITE_RES);
  return sprite;
}

function makeSprites(palette: Palette) {
  return Array.from({ length: COLOR_STEPS }, (_, i) =>
    makeSprite(
      mix(palette.from, palette.to, i / (COLOR_STEPS - 1)),
      palette.coreBoost,
    ),
  );
}

interface AnchorBox {
  left: number;
  top: number;
  width: number;
  height: number;
}

/**
 * A slot marked `data-particle-anchor="pinned"` keeps its top-of-page position
 * after it scrolls away (the mobile hero), so the word stays on screen and
 * scatters with scroll the way it does beside the sticky desktop panel.
 */
function readAnchor(): AnchorBox | null {
  for (const el of document.querySelectorAll<HTMLElement>(ANCHOR_SELECTOR)) {
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) continue;
    const pinned = el.dataset.particleAnchor === "pinned";
    return {
      left: rect.left,
      top: pinned ? rect.top + window.scrollY : rect.top,
      width: rect.width,
      height: rect.height,
    };
  }
  return null;
}

/** Rasterises the word to fit the slot and returns points centred on its ink. */
function sampleWord(slotWidth: number, slotHeight: number, fontFamily: string) {
  const empty = { points: [] as [number, number][], inkWidth: 0, fontSize: 0 };
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx || slotWidth < 40 || slotHeight < 16) return empty;

  const probeSize = 100;
  ctx.font = `800 ${probeSize}px ${fontFamily}`;
  const probeWidth = ctx.measureText(WORD).width || probeSize * WORD.length * 0.6;
  const fontSize = Math.min(
    (slotWidth / probeWidth) * probeSize,
    slotHeight / INK_HEIGHT,
  );

  const font = `800 ${fontSize}px ${fontFamily}`;
  ctx.font = font;
  const width = Math.ceil(ctx.measureText(WORD).width + fontSize * 0.2);
  const height = Math.ceil(fontSize * 1.4);
  canvas.width = width;
  canvas.height = height;
  ctx.font = font; // resizing a canvas resets its context state
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(WORD, width / 2, height / 2);
  const { data } = ctx.getImageData(0, 0, width, height);

  let gap = Math.max(2, Math.round(fontSize / 40));
  let points: [number, number][] = [];
  do {
    points = [];
    for (let y = 0; y < height; y += gap) {
      for (let x = 0; x < width; x += gap) {
        if (data[(y * width + x) * 4 + 3] > 128) {
          const jitter = gap * 0.6;
          points.push([
            x + (Math.random() - 0.5) * jitter,
            y + (Math.random() - 0.5) * jitter,
          ]);
        }
      }
    }
    gap += 1;
  } while (points.length > MAX_PARTICLES);
  if (points.length === 0) return empty;

  // Centre on the ink itself; the em box sits higher than the glyphs for this word.
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const [x, y] of points) {
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }
  const midX = (minX + maxX) / 2;
  const midY = (minY + maxY) / 2;
  return {
    points: points.map(([x, y]) => [x - midX, y - midY] as [number, number]),
    inkWidth: maxX - minX,
    fontSize,
  };
}

export function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { particlesEnabled } = useParticle();

  useEffect(() => {
    if (!particlesEnabled) return;
    const canvasEl = canvasRef.current;
    const context = canvasEl?.getContext("2d");
    if (!canvasEl || !context) return;
    const canvas: HTMLCanvasElement = canvasEl;
    const ctx: CanvasRenderingContext2D = context;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let disposed = false;
    let fontsReady = false;
    let built = false;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let palette = currentPalette();
    let sprites = makeSprites(palette);

    const slot = { width: 0, height: 0 };
    const word = { width: 0, fontSize: REFERENCE_FONT };
    const rotation = { yaw: 0, pitch: 0 };
    const pointer = { x: 0, y: 0, nx: 0, ny: 0, active: false };
    let startTime = -1;
    let lastTime = 0;
    let rafId = 0;

    function build(anchor: AnchorBox, scatter: boolean) {
      built = true;
      slot.width = anchor.width;
      slot.height = anchor.height;
      const { points, inkWidth, fontSize } = sampleWord(
        anchor.width,
        anchor.height,
        getComputedStyle(document.body).fontFamily,
      );
      word.width = inkWidth;
      word.fontSize = fontSize;

      const burstRadius = inkWidth * BURST;
      const start = scatter && !reduceMotion ? 1 : 0;
      const sizeScale = Math.min(1, Math.max(0.45, fontSize / REFERENCE_FONT));
      const halfWidth = Math.max(1, inkWidth / 2);

      particles = points.map(([hx, hy]) => {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const reach = between(0.35, 1);
        const dx = reach * Math.sin(phi) * Math.cos(theta);
        const dy = reach * Math.sin(phi) * Math.sin(theta);
        const dz = reach * Math.cos(phi);
        const entry = burstRadius * start;
        const hz = (Math.random() - 0.5) * THICKNESS * fontSize;
        const along = (hx / halfWidth + 1) / 2;
        return {
          hx,
          hy,
          hz,
          dx,
          dy,
          dz,
          x: hx + dx * entry,
          y: hy + dy * entry,
          z: hz + dz * entry,
          ease: between(ASSEMBLE_MIN, ASSEMBLE_MAX),
          size: between(0.9, 2) * sizeScale,
          color: Math.max(
            0,
            Math.min(COLOR_STEPS - 1, Math.floor(along * COLOR_STEPS)),
          ),
          phase: Math.random() * Math.PI * 2,
          pushX: 0,
          pushY: 0,
          sx: 0,
          sy: 0,
          scale: 1,
          depth: FOCAL,
          alpha: 0,
        };
      });
    }

    function step(now: number) {
      if (!fontsReady) return;
      if (startTime < 0) startTime = now;
      const dt = lastTime ? Math.min((now - lastTime) / 16.67, 3) : 1;
      lastTime = now;

      const anchor = readAnchor();
      if (!anchor) {
        ctx.clearRect(0, 0, width, height);
        return;
      }
      const resized =
        Math.abs(anchor.width - slot.width) > RELAYOUT_THRESHOLD ||
        Math.abs(anchor.height - slot.height) > RELAYOUT_THRESHOLD;
      if (!built || resized) build(anchor, !built);

      const progress = Math.min(
        1,
        Math.max(0, window.scrollY / (height * SCROLL_RANGE)),
      );
      const scatterAmount = progress * progress * (3 - 2 * progress);
      const scatterReach = Math.max(width, height) * SCATTER_RADIUS * scatterAmount;

      if (particles.length === 0) {
        ctx.clearRect(0, 0, width, height);
        return;
      }

      const t = now * 0.001;
      const reveal = reduceMotion
        ? 1
        : Math.min(1, (now - startTime) / FADE_IN_MS);

      const idle = reduceMotion ? 0 : Math.sin(t * 0.13) * IDLE_SWAY;
      const targetYaw = (pointer.active ? pointer.nx * TILT_YAW : 0) + idle;
      const targetPitch = pointer.active ? -pointer.ny * TILT_PITCH : 0;
      const ease = reduceMotion ? 1 : 1 - Math.pow(0.95, dt);
      rotation.yaw += (targetYaw - rotation.yaw) * ease;
      rotation.pitch += (targetPitch - rotation.pitch) * ease;
      const cosYaw = Math.cos(rotation.yaw);
      const sinYaw = Math.sin(rotation.yaw);
      const cosPitch = Math.cos(rotation.pitch);
      const sinPitch = Math.sin(rotation.pitch);

      // The word is left-aligned in its slot and vertically centred.
      const cx = anchor.left + word.width / 2;
      const cy = anchor.top + anchor.height / 2;
      const breathAmount = BREATH * word.fontSize;
      const pushDecay = Math.pow(0.9, dt);
      const shade =
        reveal * palette.intensity * (1 - SCATTER_FADE * scatterAmount);

      for (const p of particles) {
        const breath = reduceMotion
          ? 0
          : Math.sin(t * 0.8 + p.hx * 0.03 + p.phase * 0.3) * breathAmount;

        const tx = p.hx + p.dx * scatterReach;
        const ty = p.hy + p.dy * scatterReach;
        const tz = p.hz + p.dz * scatterReach + breath;

        if (reduceMotion) {
          p.x = tx;
          p.y = ty;
          p.z = tz;
        } else {
          const k = 1 - Math.pow(1 - p.ease, dt);
          p.x += (tx - p.x) * k;
          p.y += (ty - p.y) * k;
          p.z += (tz - p.z) * k;
        }

        const x1 = p.x * cosYaw + p.z * sinYaw;
        const z1 = -p.x * sinYaw + p.z * cosYaw;
        const y2 = p.y * cosPitch - z1 * sinPitch;
        const z2 = p.y * sinPitch + z1 * cosPitch;
        p.depth = FOCAL + z2;
        if (p.depth < 80) {
          p.alpha = 0;
          continue;
        }
        p.scale = FOCAL / p.depth;
        const sx = cx + x1 * p.scale;
        const sy = cy + y2 * p.scale;

        let highlight = 0;
        if (pointer.active) {
          const offX = sx + p.pushX - pointer.x;
          const offY = sy + p.pushY - pointer.y;
          const dist = Math.hypot(offX, offY);
          if (dist < CURSOR_RADIUS && dist > 0.5) {
            highlight = 1 - dist / CURSOR_RADIUS;
            const force = highlight * highlight * CURSOR_PUSH * dt;
            p.pushX += (offX / dist) * force;
            p.pushY += (offY / dist) * force;
          }
        }
        p.pushX *= pushDecay;
        p.pushY *= pushDecay;
        p.sx = sx + p.pushX;
        p.sy = sy + p.pushY;

        const depthCue = Math.min(1, Math.max(0.35, 0.3 + 0.7 * p.scale));
        const twinkle = reduceMotion ? 1 : 0.85 + 0.15 * Math.sin(t * 1.3 + p.phase);
        p.alpha = shade * depthCue * twinkle * (1 + highlight * 0.9);
      }

      // Far → near, so nearer glows layer on top.
      particles.sort((a, b) => b.depth - a.depth);
      draw(cx, cy, reveal, scatterAmount);
    }

    function draw(
      cx: number,
      cy: number,
      reveal: number,
      scatterAmount: number,
    ) {
      ctx.clearRect(0, 0, width, height);

      const [hr, hg, hb] = palette.to;
      const halo = ctx.createRadialGradient(cx, cy, 0, cx, cy, word.width * 0.75);
      halo.addColorStop(
        0,
        `rgba(${hr},${hg},${hb},${(palette.halo * reveal * (1 - scatterAmount)).toFixed(3)})`,
      );
      halo.addColorStop(1, `rgba(${hr},${hg},${hb},0)`);
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, width, height);

      ctx.globalCompositeOperation = palette.blend;
      for (const p of particles) {
        if (p.alpha < 0.01) continue;
        const size = Math.max(1.2, p.size * p.scale * GLOW_RATIO);
        const half = size / 2;
        // Culled on actual projected position: perspective can push scattered dots well past the cloud's nominal reach.
        if (
          p.sx < -half ||
          p.sx > width + half ||
          p.sy < -half ||
          p.sy > height + half
        ) {
          continue;
        }
        ctx.globalAlpha = Math.min(1, p.alpha);
        ctx.drawImage(sprites[p.color], p.sx - size / 2, p.sy - size / 2, size, size);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    }

    function applySize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function renderStatic() {
      step(performance.now());
    }

    function frame(now: number) {
      rafId = requestAnimationFrame(frame);
      if (!document.hidden) step(now);
    }

    function onResize() {
      applySize();
      if (reduceMotion) renderStatic();
    }

    function onPointerMove(e: PointerEvent) {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.nx = (e.clientX / width) * 2 - 1;
      pointer.ny = (e.clientY / height) * 2 - 1;
      pointer.active = true;
    }

    function onPointerEnd(e: PointerEvent) {
      if (e.pointerType !== "mouse") pointer.active = false;
    }

    function onPointerLeave() {
      pointer.active = false;
    }

    const themeObserver = new MutationObserver(() => {
      const next = currentPalette();
      if (next === palette) return;
      palette = next;
      sprites = makeSprites(palette);
      if (reduceMotion) renderStatic();
    });

    applySize();
    window.addEventListener("resize", onResize);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    // Sample the word only once the web font is ready, or it rasterises in the fallback face.
    document.fonts.ready.then(() => {
      if (disposed) return;
      fontsReady = true;
      if (reduceMotion) renderStatic();
    });

    if (reduceMotion) {
      // No animation loop, but the scatter still has to follow the scroll position.
      window.addEventListener("scroll", renderStatic, { passive: true });
    } else {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerup", onPointerEnd);
      window.addEventListener("pointercancel", onPointerEnd);
      document.documentElement.addEventListener("pointerleave", onPointerLeave);
      rafId = requestAnimationFrame(frame);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", renderStatic);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerEnd);
      window.removeEventListener("pointercancel", onPointerEnd);
      document.documentElement.removeEventListener(
        "pointerleave",
        onPointerLeave,
      );
      themeObserver.disconnect();
    };
  }, [particlesEnabled]);

  if (!particlesEnabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
}
