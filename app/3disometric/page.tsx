"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";

export default function IsometricPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [isMobile] = useState(() => {
    if (typeof window === "undefined") return false;
    return (
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent,
      ) || window.innerWidth < 768
    );
  });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // ── Mobile / GPU detection ──
    const mobile =
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent,
      ) || window.innerWidth < 768;

    // ── Theme ──
    const isDark = () => document.documentElement.classList.contains("dark");

    // ── Scene ──
    const scene = new THREE.Scene();
    scene.background = isDark()
      ? new THREE.Color(0x0f0f14)
      : new THREE.Color(0xf5f5f7);

    // ── Camera (isometric-like perspective) ──
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      1000,
    );
    camera.position.set(5, 5, 5);
    camera.lookAt(0, 0, 0);

    // ── Renderer (with mobile-safe fallback) ──
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !mobile, // disable on mobile to save GPU memory
        alpha: false,
        powerPreference: mobile ? "low-power" : "high-performance",
      });
    } catch {
      queueMicrotask(() => {
        setError(
          "Your browser could not create a WebGL context. Try closing other tabs or using a different browser.",
        );
        setLoading(false);
      });
      return;
    }

    // Lower pixel ratio on mobile to reduce GPU workload (~44 % less pixels)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.5 : 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = mobile
      ? THREE.BasicShadowMap
      : THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // ── Handle WebGL context loss (prevents silent crash / auto-reload) ──
    const onContextLost = (e: Event) => {
      e.preventDefault(); // prevent browser auto-reload
      setError(
        "The 3D renderer ran out of GPU memory. Try closing other apps or tabs and reload the page.",
      );
      setLoading(false);
    };
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);

    // ── Lights ──
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const shadowSize = mobile ? 1024 : 2048;
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.5);
    directionalLight.position.set(5, 10, 7);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = shadowSize;
    directionalLight.shadow.mapSize.height = shadowSize;
    directionalLight.shadow.camera.near = 0.1;
    directionalLight.shadow.camera.far = 50;
    directionalLight.shadow.camera.left = -10;
    directionalLight.shadow.camera.right = 10;
    directionalLight.shadow.camera.top = 10;
    directionalLight.shadow.camera.bottom = -10;
    scene.add(directionalLight);

    const fillLight = new THREE.DirectionalLight(0x8888ff, 0.3);
    fillLight.position.set(-5, 3, -5);
    scene.add(fillLight);

    // ── Controls ──
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 2;
    controls.maxDistance = 20;
    controls.maxPolarAngle = Math.PI / 2;
    controls.target.set(0, 1, 0);
    controls.update();

    // ── Grid helper ──
    const gridHelper = new THREE.GridHelper(
      10,
      10,
      isDark() ? 0x333344 : 0xccccdd,
      isDark() ? 0x222233 : 0xddddee,
    );
    gridHelper.position.y = -0.01;
    scene.add(gridHelper);

    // ── Load the GLB model ──
    const manager = new THREE.LoadingManager();
    // Silently handle any non-critical resource errors (e.g. missing optional textures)
    manager.onError = (url) => {
      console.warn("[GLTFLoader] Could not load resource:", url);
    };

    const loader = new GLTFLoader(manager);

    // Set up DRACOLoader for compressed geometry (common in Sketchfab exports)
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath(
      "https://www.gstatic.com/draco/versioned/decoders/1.5.6/",
    );
    dracoLoader.preload();
    loader.setDRACOLoader(dracoLoader);

    loader.load(
      "/models/IsometricHome.glb",
      (gltf) => {
        const model = gltf.scene;

        // Center the model
        const box = new THREE.Box3().setFromObject(model);
        const center = box.getCenter(new THREE.Vector3());
        const size = box.getSize(new THREE.Vector3());
        model.position.sub(center);
        model.position.y += size.y / 2;

        // Enable shadows + fix materials
        model.traverse((child) => {
          const mesh = child as THREE.Mesh;
          if (mesh.isMesh) {
            mesh.castShadow = true;
            mesh.receiveShadow = true;

            // Ensure materials are array-safe
            const mats = Array.isArray(mesh.material)
              ? mesh.material
              : [mesh.material];
            for (const mat of mats) {
              if (
                mat &&
                (mat as THREE.MeshStandardMaterial).isMeshStandardMaterial
              ) {
                (mat as THREE.MeshStandardMaterial).needsUpdate = true;
              }
            }
          }
        });

        scene.add(model);

        // Adjust camera to fit model
        const maxDim = Math.max(size.x, size.y, size.z);
        const fov = camera.fov * (Math.PI / 180);
        let cameraZ = Math.abs(maxDim / Math.sin(fov / 2)) * 0.4;
        cameraZ = Math.max(cameraZ, 2);
        camera.position.set(cameraZ, cameraZ * 0.8, cameraZ);
        controls.target.set(0, size.y * 0.3, 0);
        controls.update();

        dracoLoader.dispose();
        setLoading(false);
      },
      (xhr) => {
        if (xhr.lengthComputable) {
          // Clamp to 100 — compressed responses can report loaded > total
          setProgress(
            Math.min(Math.round((xhr.loaded / xhr.total) * 100), 100),
          );
        }
      },
      (err) => {
        console.error("Error loading model:", err);
        dracoLoader.dispose();
        setError("Failed to load 3D model. Please check the file.");
        setLoading(false);
      },
    );

    // ── Theme observer ──
    const observer = new MutationObserver(() => {
      scene.background = isDark()
        ? new THREE.Color(0x0f0f14)
        : new THREE.Color(0xf5f5f7);
      scene.remove(gridHelper);
      const newGrid = new THREE.GridHelper(
        10,
        10,
        isDark() ? 0x333344 : 0xccccdd,
        isDark() ? 0x222233 : 0xddddee,
      );
      newGrid.position.y = -0.01;
      scene.add(newGrid);
      Object.assign(gridHelper, newGrid);
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    // ── Resize ──
    function onResize() {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
    window.addEventListener("resize", onResize);

    // ── Animation ──
    let animId: number;
    function animate() {
      animId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    }
    animate();

    // ── Cleanup ──
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
      observer.disconnect();
      controls.dispose();
      renderer.domElement.removeEventListener(
        "webglcontextlost",
        onContextLost,
      );
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 backdrop-blur-md bg-background/80 border-b border-border">
        <Link
          href="/"
          className="flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-foreground"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Portfolio
        </Link>
        <h1 className="text-lg font-semibold">
          3D Isometric — <span className="text-accent">Blender</span>
        </h1>
        <div className="w-24" /> {/* spacer for center alignment */}
      </header>

      {/* 3D Viewer */}
      <div
        ref={containerRef}
        className="w-full h-screen pt-16"
        style={{ touchAction: "none" }}
      >
        {/* Loading overlay */}
        {loading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-background/90 z-10">
            <div className="relative h-16 w-16">
              <div className="absolute inset-0 rounded-full border-4 border-border" />
              <div
                className="absolute inset-0 rounded-full border-4 border-accent border-t-transparent animate-spin"
                style={{ animationDuration: "1s" }}
              />
            </div>
            <p className="text-sm text-muted">
              Loading 3D Model… {progress > 0 && `${progress}%`}
            </p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-background/90 z-10">
            <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-6 py-4 text-center max-w-md">
              <p className="text-red-500 font-medium">{error}</p>
              <p className="text-sm text-muted mt-2">
                Make sure{" "}
                <code className="text-accent">
                  public/models/IsometricHome.glb
                </code>{" "}
                exists.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Controls hint */}
      {!loading && !error && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-20 rounded-xl border border-border bg-card-bg/90 backdrop-blur-md px-5 py-3 text-xs text-muted flex items-center gap-4 shadow-lg">
          {isMobile ? (
            <>
              <span>👆 Drag to rotate</span>
              <span className="w-px h-4 bg-border" />
              <span>✌️ Two-finger pan</span>
              <span className="w-px h-4 bg-border" />
              <span>🤏 Pinch to zoom</span>
            </>
          ) : (
            <>
              <span>🖱️ Drag to rotate</span>
              <span className="w-px h-4 bg-border" />
              <span>📌 Right-click to pan</span>
              <span className="w-px h-4 bg-border" />
              <span>🔍 Scroll to zoom</span>
            </>
          )}
        </div>
      )}
    </div>
  );
}
