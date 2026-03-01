"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useParticle } from "./particle-context";

const PARTICLE_COUNT = 500;
const MOUSE_RADIUS = 150; // px radius of influence
const MOUSE_STRENGTH = 0.03; // spring strength toward mouse
const DRIFT_SPEED = 0.3; // base drift speed
const RETURN_SPEED = 0.01; // how fast particles return to drifting
const PARTICLE_SIZE = 8;

export function ParticleBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { particlesEnabled } = useParticle();

  useEffect(() => {
    if (!particlesEnabled) return;

    const container = containerRef.current;
    if (!container) return;

    // ── Scene setup ──
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(
      -window.innerWidth / 2,
      window.innerWidth / 2,
      window.innerHeight / 2,
      -window.innerHeight / 2,
      0.1,
      1000,
    );
    camera.position.z = 100;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // ── Circular particle texture ──
    const canvas2d = document.createElement("canvas");
    canvas2d.width = 64;
    canvas2d.height = 64;
    const ctx = canvas2d.getContext("2d")!;
    const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, "rgba(255,255,255,1)");
    gradient.addColorStop(0.3, "rgba(255,255,255,0.8)");
    gradient.addColorStop(0.7, "rgba(255,255,255,0.3)");
    gradient.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 64, 64);
    const particleTexture = new THREE.CanvasTexture(canvas2d);

    // ── Theme detection ──
    function isDark() {
      return document.documentElement.classList.contains("dark");
    }

    function getParticleColor(): THREE.Color {
      if (isDark()) {
        return new THREE.Color(0xffffff); // glow white in dark mode
      } else {
        return new THREE.Color(0x6d28d9); // subtle purple in light mode
      }
    }

    function getParticleOpacity(): number {
      return isDark() ? 0.9 : 0.3;
    }

    // ── Particles ──
    const isMobile = window.innerWidth < 768;
    const currentParticleCount = isMobile ? 150 : PARTICLE_COUNT;
    const currentParticleSize = isMobile ? 4 : PARTICLE_SIZE;

    const positions = new Float32Array(currentParticleCount * 3);
    const velocities: { x: number; y: number }[] = [];
    const basePositions: { x: number; y: number }[] = [];

    for (let i = 0; i < currentParticleCount; i++) {
      const x = (Math.random() - 0.5) * window.innerWidth;
      const y = (Math.random() - 0.5) * window.innerHeight;
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = 0;

      const angle = Math.random() * Math.PI * 2;
      velocities.push({
        x: Math.cos(angle) * DRIFT_SPEED * (0.5 + Math.random() * 0.5),
        y: Math.sin(angle) * DRIFT_SPEED * (0.5 + Math.random() * 0.5),
      });

      basePositions.push({ x, y });
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      size: currentParticleSize,
      map: particleTexture,
      transparent: true,
      opacity: getParticleOpacity(),
      color: getParticleColor(),
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: false,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // ── Mouse tracking ──
    const mouse = { x: 9999, y: 9999 }; // offscreen initially

    function onMouseMove(e: MouseEvent) {
      mouse.x = e.clientX - window.innerWidth / 2;
      mouse.y = -(e.clientY - window.innerHeight / 2);
    }

    function onMouseLeave() {
      mouse.x = 9999;
      mouse.y = 9999;
    }

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseleave", onMouseLeave);

    // ── Theme observer ──
    const observer = new MutationObserver(() => {
      material.color = getParticleColor();
      material.opacity = getParticleOpacity();
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    // ── Resize ──
    function onResize() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.left = -w / 2;
      camera.right = w / 2;
      camera.top = h / 2;
      camera.bottom = -h / 2;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
    window.addEventListener("resize", onResize);

    // ── Animation loop ──
    let animId: number;
    let paused = false;

    function onVisChange() {
      paused = document.hidden;
    }
    document.addEventListener("visibilitychange", onVisChange);

    function animate() {
      animId = requestAnimationFrame(animate);
      if (paused) return;

      const posArr = geometry.attributes.position.array as Float32Array;
      const halfW = window.innerWidth / 2;
      const halfH = window.innerHeight / 2;

      for (let i = 0; i < currentParticleCount; i++) {
        const ix = i * 3;
        const iy = ix + 1;

        let px = posArr[ix];
        let py = posArr[iy];

        // Distance to mouse
        const dx = mouse.x - px;
        const dy = mouse.y - py;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < MOUSE_RADIUS) {
          // Repel from mouse with spring force
          const force = MOUSE_STRENGTH * (1 - dist / MOUSE_RADIUS);
          velocities[i].x -= dx * force; // Changed from += dx to -= dx to push away
          velocities[i].y -= dy * force; // Changed from += dy to -= dy to push away
        }

        // Add gentle drift
        const time = Date.now() * 0.001;
        const noiseX = Math.sin(time * 0.5 + i * 1.37) * 0.05;
        const noiseY = Math.cos(time * 0.4 + i * 2.13) * 0.05;
        velocities[i].x += noiseX;
        velocities[i].y += noiseY;

        // Damping
        velocities[i].x *= 0.96;
        velocities[i].y *= 0.96;

        // Gentle return force toward original position
        velocities[i].x += (basePositions[i].x - px) * RETURN_SPEED;
        velocities[i].y += (basePositions[i].y - py) * RETURN_SPEED;

        px += velocities[i].x;
        py += velocities[i].y;

        // Wrap around edges smoothly out of view
        const margin = 100;
        if (px > halfW + margin) {
          px = -halfW - margin;
          basePositions[i].x = px;
        }
        if (px < -halfW - margin) {
          px = halfW + margin;
          basePositions[i].x = px;
        }
        if (py > halfH + margin) {
          py = -halfH - margin;
          basePositions[i].y = py;
        }
        if (py < -halfH - margin) {
          py = halfH + margin;
          basePositions[i].y = py;
        }

        posArr[ix] = px;
        posArr[iy] = py;
      }

      geometry.attributes.position.needsUpdate = true;
      renderer.render(scene, camera);
    }

    animate();

    // ── Cleanup ──
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisChange);
      observer.disconnect();
      geometry.dispose();
      material.dispose();
      particleTexture.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [particlesEnabled]);

  return (
    <div
      ref={containerRef}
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
