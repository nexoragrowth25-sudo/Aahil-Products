"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import {
  ArrowUpRight,
  Box,
  ChevronLeft,
  ChevronRight,
  Grid,
  Loader2,
  Maximize2,
  MessageCircle,
  Minimize2,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Sun,
} from "lucide-react";
import {
  ENGINEERING_DRAWINGS,
  type DocumentItem,
  type DrawingGroup,
} from "@/data/documents";
import { buildWhatsAppUrl } from "@/data/site";
import { getProductBySlug } from "@/data/products";

const MODELS = ENGINEERING_DRAWINGS.filter((d) => Boolean(d.glbUrl));
const GROUPS: ("All" | DrawingGroup)[] = [
  "All",
  "Fence Assemblies",
  "Mesh Systems",
  "Posts, Fixing & Gates",
  "Boundary Wall & Barriers",
];

function disposeObjectTree(root: THREE.Object3D) {
  root.traverse((obj) => {
    if ((obj as THREE.Mesh).isMesh) {
      const mesh = obj as THREE.Mesh;
      mesh.geometry?.dispose();
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      mats.forEach((m) => {
        if (!m) return;
        const std = m as THREE.MeshStandardMaterial;
        std.map?.dispose();
        std.normalMap?.dispose();
        std.roughnessMap?.dispose();
        std.metalnessMap?.dispose();
        m.dispose();
      });
    }
  });
}

function ThreeViewport({
  glbUrl,
  posterUrl,
  title,
  autoRotate,
  wireframe,
  darkStudio,
  resetSignal,
  fullscreen,
}: {
  glbUrl: string;
  posterUrl?: string;
  title: string;
  autoRotate: boolean;
  wireframe: boolean;
  darkStudio: boolean;
  resetSignal: number;
  fullscreen: boolean;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const modelRootRef = useRef<THREE.Group | null>(null);
  const defaultCamPosRef = useRef<THREE.Vector3>(new THREE.Vector3(3, 2, 4));
  const defaultTargetRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 0.8, 0));
  const gridRef = useRef<THREE.GridHelper | null>(null);
  const wireframeRef = useRef(wireframe);

  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  wireframeRef.current = wireframe;

  // Lightweight, lag-free Three.js setup with deferred shader init & full GPU cleanup
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let rafId = 0;
    let ro: ResizeObserver | null = null;
    let renderer: THREE.WebGLRenderer | null = null;
    let controls: OrbitControls | null = null;
    let pmrem: THREE.PMREMGenerator | null = null;
    let envTex: THREE.Texture | null = null;

    const initTimer = window.setTimeout(() => {
      if (disposed || !containerRef.current) return;

      const width = Math.max(container.clientWidth, 320);
      const height = Math.max(container.clientHeight, 260);

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(darkStudio ? "#151618" : "#EFEFED");
      sceneRef.current = scene;

      const camera = new THREE.PerspectiveCamera(38, width / height, 0.05, 400);
      camera.position.set(3, 2, 4);
      cameraRef.current = camera;

      try {
        renderer = new THREE.WebGLRenderer({
          antialias: true,
          powerPreference: "default",
          preserveDrawingBuffer: false,
        });
      } catch {
        setError("WebGL 3D rendering is unavailable in this browser.");
        setLoading(false);
        return;
      }

      // Cap pixel ratio at 1.5 for silky smooth rendering without freezing high-DPI screens
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(width, height, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      renderer.domElement.style.display = "block";
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      container.innerHTML = "";
      container.appendChild(renderer.domElement);

      pmrem = new THREE.PMREMGenerator(renderer);
      const roomEnv = new RoomEnvironment();
      envTex = pmrem.fromScene(roomEnv, 0.04).texture;
      roomEnv.dispose();
      scene.environment = envTex;

      scene.add(new THREE.HemisphereLight(0xffffff, 0x3b4048, 0.92));

      const keyLight = new THREE.DirectionalLight(0xffffff, 1.75);
      keyLight.position.set(6, 10, 7);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0xdfe8f5, 0.85);
      rimLight.position.set(-7, 5, -6);
      scene.add(rimLight);

      const grid = new THREE.GridHelper(
        8,
        16,
        darkStudio ? 0x3b3f45 : 0xc4c6c8,
        darkStudio ? 0x26282c : 0xdcdedb
      );
      grid.position.y = -0.002;
      scene.add(grid);
      gridRef.current = grid;

      controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.enablePan = true;
      controls.minDistance = 0.6;
      controls.maxDistance = 40;
      controls.autoRotate = autoRotate;
      controls.autoRotateSpeed = 1.15;
      controlsRef.current = controls;

      let resizePending = false;
      const syncSize = () => {
        resizePending = false;
        if (disposed || !container || !renderer) return;
        const w = Math.max(container.clientWidth, 1);
        const h = Math.max(container.clientHeight, 1);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      };

      ro = new ResizeObserver(() => {
        if (!resizePending) {
          resizePending = true;
          requestAnimationFrame(syncSize);
        }
      });
      ro.observe(container);

      const animate = () => {
        if (disposed) return;
        rafId = requestAnimationFrame(animate);
        controls?.update();
        renderer?.render(scene, camera);
      };
      rafId = requestAnimationFrame(animate);

      setReady(true);
    }, 80);

    return () => {
      disposed = true;
      window.clearTimeout(initTimer);
      cancelAnimationFrame(rafId);
      ro?.disconnect();
      if (modelRootRef.current) {
        sceneRef.current?.remove(modelRootRef.current);
        disposeObjectTree(modelRootRef.current);
        modelRootRef.current = null;
      }
      if (gridRef.current) {
        gridRef.current.geometry.dispose();
        (gridRef.current.material as THREE.Material).dispose();
        gridRef.current = null;
      }
      controls?.dispose();
      envTex?.dispose();
      pmrem?.dispose();
      if (renderer) {
        renderer.dispose();
        renderer.forceContextLoss();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      }
      sceneRef.current = null;
      cameraRef.current = null;
      controlsRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync studio theme & grid
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene || !ready) return;
    scene.background = new THREE.Color(darkStudio ? "#151618" : "#EFEFED");
    if (gridRef.current) {
      scene.remove(gridRef.current);
      gridRef.current.geometry.dispose();
      (gridRef.current.material as THREE.Material).dispose();
    }
    const grid = new THREE.GridHelper(
      8,
      16,
      darkStudio ? 0x3b3f45 : 0xbec0c2,
      darkStudio ? 0x26282c : 0xdadcd9
    );
    grid.position.y = -0.002;
    scene.add(grid);
    gridRef.current = grid;
  }, [darkStudio, ready]);

  useEffect(() => {
    if (controlsRef.current) controlsRef.current.autoRotate = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    const root = modelRootRef.current;
    if (!root) return;
    root.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        mats.forEach((m) => {
          if (m && "wireframe" in m) {
            (m as THREE.MeshStandardMaterial).wireframe = wireframe;
          }
        });
      }
    });
  }, [wireframe]);

  useEffect(() => {
    if (resetSignal === 0) return;
    if (cameraRef.current && controlsRef.current) {
      cameraRef.current.position.copy(defaultCamPosRef.current);
      controlsRef.current.target.copy(defaultTargetRef.current);
      controlsRef.current.update();
    }
  }, [resetSignal]);

  useEffect(() => {
    if (!ready) return;
    const t = window.setTimeout(() => {
      window.dispatchEvent(new Event("resize"));
    }, 60);
    return () => window.clearTimeout(t);
  }, [fullscreen, ready]);

  // Swap GLB model cleanly whenever active slide changes
  useEffect(() => {
    if (!ready) return;
    const scene = sceneRef.current;
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    if (!scene || !camera || !controls) return;

    let cancelled = false;
    setLoading(true);
    setProgress(0);
    setError(null);

    if (modelRootRef.current) {
      scene.remove(modelRootRef.current);
      disposeObjectTree(modelRootRef.current);
      modelRootRef.current = null;
    }

    const loader = new GLTFLoader();
    loader.load(
      glbUrl,
      (gltf) => {
        if (cancelled) {
          disposeObjectTree(gltf.scene);
          return;
        }
        const root = gltf.scene;

        root.traverse((obj) => {
          if ((obj as THREE.Mesh).isMesh) {
            const mesh = obj as THREE.Mesh;
            const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
            mats.forEach((mat) => {
              if (!mat) return;
              mat.side = THREE.DoubleSide;
              if ("wireframe" in mat) {
                (mat as THREE.MeshStandardMaterial).wireframe = wireframeRef.current;
              }
              if ((mat as THREE.MeshStandardMaterial).isMeshStandardMaterial) {
                const std = mat as THREE.MeshStandardMaterial;
                if (std.metalness === 0 && std.roughness === 1) {
                  std.metalness = 0.28;
                  std.roughness = 0.5;
                }
              }
            });
          }
        });

        const box = new THREE.Box3().setFromObject(root);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        const maxDim = Math.max(size.x, size.y, size.z, 0.001);
        const scale = 3.4 / maxDim;

        const wrapper = new THREE.Group();
        root.scale.setScalar(scale);
        root.position.set(
          -center.x * scale,
          -box.min.y * scale,
          -center.z * scale
        );
        wrapper.add(root);

        const framedBox = new THREE.Box3().setFromObject(wrapper);
        const framedCenter = new THREE.Vector3();
        framedBox.getCenter(framedCenter);
        const framedSize = new THREE.Vector3();
        framedBox.getSize(framedSize);

        scene.add(wrapper);
        modelRootRef.current = wrapper;

        const fovRad = THREE.MathUtils.degToRad(camera.fov);
        const radius = Math.max(framedSize.x, framedSize.y, framedSize.z) * 0.62;
        const dist = Math.max((radius / Math.tan(fovRad / 2)) * 1.38, 3.0);
        const camPos = new THREE.Vector3(
          dist * 0.85,
          framedCenter.y + dist * 0.45,
          dist * 0.95
        );
        camera.position.copy(camPos);
        defaultCamPosRef.current.copy(camPos);
        defaultTargetRef.current.copy(framedCenter);
        controls.target.copy(framedCenter);
        controls.update();

        setLoading(false);
      },
      (evt) => {
        if (!cancelled && evt.total > 0) {
          setProgress(Math.round((evt.loaded / evt.total) * 100));
        }
      },
      () => {
        if (!cancelled) {
          setError("Unable to load 3D model file.");
          setLoading(false);
        }
      }
    );

    return () => {
      cancelled = true;
    };
  }, [glbUrl, ready]);

  return (
    <div className="relative h-full w-full select-none bg-[#151618]">
      <div
        ref={containerRef}
        className="h-full w-full cursor-grab active:cursor-grabbing"
      />

      {/* Instant HD poster shown smoothly while each GLB streams in (zero blank flash!) */}
      {loading && (
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center ${
            darkStudio ? "bg-[#151618]" : "bg-[#EFEFED]"
          }`}
        >
          {posterUrl && (
            <Image
              src={posterUrl}
              alt={title}
              fill
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="object-contain opacity-65"
            />
          )}
          <div className="relative z-10 inline-flex items-center gap-2.5 rounded-full bg-black/75 px-4 py-2 text-[12px] font-medium text-white border border-white/15">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>
              Loading 3D{progress > 0 ? ` · ${progress}%` : "…"}
            </span>
          </div>
        </div>
      )}

      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#151618] p-6 text-center text-[13.5px] text-white/80">
          {error}
        </div>
      )}
    </div>
  );
}

export function ModelShowcase3D() {
  const [group, setGroup] = useState<"All" | DrawingGroup>("All");
  const [selectedId, setSelectedId] = useState<string>(MODELS[0]?.id || "");
  const [autoRotate, setAutoRotate] = useState(true);
  const [wireframe, setWireframe] = useState(false);
  const [darkStudio, setDarkStudio] = useState(true);
  const [resetSignal, setResetSignal] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);

  const railRef = useRef<HTMLDivElement | null>(null);
  const tileRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const filteredModels = useMemo(() => {
    if (group === "All") return MODELS;
    return MODELS.filter((m) => m.group === group);
  }, [group]);

  const activeIndex = useMemo(() => {
    const idx = filteredModels.findIndex((m) => m.id === selectedId);
    return idx >= 0 ? idx : 0;
  }, [filteredModels, selectedId]);

  const active: DocumentItem | undefined = filteredModels[activeIndex] || MODELS[0];

  const relatedProduct = active?.relatedProductSlugs?.[0]
    ? getProductBySlug(active.relatedProductSlugs[0])
    : undefined;

  const selectPart = useCallback((id: string) => {
    setSelectedId(id);
    setResetSignal(0);
    const btn = tileRefs.current[id];
    if (btn) {
      btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  }, []);

  const stepModel = useCallback(
    (delta: -1 | 1) => {
      if (filteredModels.length === 0) return;
      const next = (activeIndex + delta + filteredModels.length) % filteredModels.length;
      selectPart(filteredModels[next].id);
    },
    [activeIndex, filteredModels, selectPart]
  );

  // When changing category filter, jump smoothly to first model in that group
  const handleGroupChange = (g: "All" | DrawingGroup) => {
    setGroup(g);
    const list = g === "All" ? MODELS : MODELS.filter((m) => m.group === g);
    if (list[0]) {
      setSelectedId(list[0].id);
      setResetSignal(0);
      if (railRef.current) railRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  };

  const scrollRail = (dir: -1 | 1) => {
    railRef.current?.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  if (!active || !active.glbUrl) return null;

  return (
    <section id="3d-models" className="space-y-6 scroll-mt-24">
      {/* Compact Header + Category Filter Pills */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#141414] px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-white">
            <Box className="h-3.5 w-3.5" />
            <span>Interactive 3D Space · {MODELS.length} Models</span>
          </div>
          <h2 className="text-[clamp(1.75rem,3vw,2.35rem)] font-normal leading-[1.15] tracking-[-0.025em] text-[#141414]">
            Explore our 3D CAD models
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {GROUPS.map((g) => {
            const count =
              g === "All" ? MODELS.length : MODELS.filter((m) => m.group === g).length;
            const isActive = group === g;
            return (
              <button
                key={g}
                type="button"
                onClick={() => handleGroupChange(g)}
                className={`rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#141414] text-white"
                    : "bg-[#F5F5F3] text-[#42454A] hover:bg-[#EAEAE6]"
                }`}
              >
                {g} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Unified Always-Open 3D Viewer + Direct Bottom Part Slider */}
      <div
        className={`${
          fullscreen
            ? "fixed inset-3 z-[95] flex flex-col shadow-2xl"
            : "flex flex-col"
        } overflow-hidden rounded-[26px] border border-black/[0.12] bg-[#151618]`}
      >
        {/* Top Main Row: Live 3D Stage + Right Details Sidebar */}
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 ${
            fullscreen ? "flex-1 min-h-0" : ""
          }`}
        >
          {/* Live Interactive 3D Canvas */}
          <div
            className={`relative lg:col-span-8 ${
              fullscreen ? "min-h-[340px] h-full" : "h-[400px] sm:h-[470px] lg:h-[520px]"
            }`}
          >
            <ThreeViewport
              glbUrl={active.glbUrl}
              posterUrl={active.modelThumbUrl || active.thumbUrl}
              title={active.title}
              autoRotate={autoRotate}
              wireframe={wireframe}
              darkStudio={darkStudio}
              resetSignal={resetSignal}
              fullscreen={fullscreen}
            />

            {/* Top-Left Live Hint + Current Slide Counter */}
            <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2 rounded-full bg-black/68 px-3.5 py-1.5 text-[11px] font-medium text-white border border-white/12">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>
                {activeIndex + 1} / {filteredModels.length} · Drag to rotate · Scroll to zoom
              </span>
            </div>

            {/* Direct Side Prev / Next Part Switcher Arrows on Canvas */}
            {filteredModels.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => stepModel(-1)}
                  aria-label="Previous 3D part"
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/68 border border-white/15 text-white hover:bg-white hover:text-[#141414] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => stepModel(1)}
                  aria-label="Next 3D part"
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/68 border border-white/15 text-white hover:bg-white hover:text-[#141414] transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            {/* Bottom Studio Controls */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 rounded-full bg-black/72 border border-white/15 px-2.5 py-1.5 text-white">
              <button
                type="button"
                onClick={() => setAutoRotate((v) => !v)}
                title={autoRotate ? "Pause rotation" : "Auto-rotate"}
                className={`flex h-8 items-center gap-1.5 rounded-full px-3 text-[11.5px] font-medium transition-colors cursor-pointer ${
                  autoRotate ? "bg-white text-[#141414]" : "hover:bg-white/15"
                }`}
              >
                {autoRotate ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                <span className="hidden sm:inline">Orbit</span>
              </button>

              <button
                type="button"
                onClick={() => setWireframe((v) => !v)}
                title="Toggle wireframe"
                className={`flex h-8 items-center gap-1.5 rounded-full px-3 text-[11.5px] font-medium transition-colors cursor-pointer ${
                  wireframe ? "bg-white text-[#141414]" : "hover:bg-white/15"
                }`}
              >
                <Grid className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Wireframe</span>
              </button>

              <button
                type="button"
                onClick={() => setDarkStudio((v) => !v)}
                title="Toggle lighting backdrop"
                className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/15 transition-colors cursor-pointer"
              >
                {darkStudio ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
              </button>

              <button
                type="button"
                onClick={() => setResetSignal((n) => n + 1)}
                title="Reset camera angle"
                className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/15 transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={() => setFullscreen((v) => !v)}
                title={fullscreen ? "Exit fullscreen" : "Expand fullscreen"}
                className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/15 transition-colors cursor-pointer"
              >
                {fullscreen ? (
                  <Minimize2 className="h-3.5 w-3.5" />
                ) : (
                  <Maximize2 className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          </div>

          {/* Right Model Info Sidebar */}
          <aside className="lg:col-span-4 bg-[#1C1B19] border-t lg:border-t-0 lg:border-l border-white/10 p-6 sm:p-7 text-white flex flex-col justify-between gap-5 overflow-y-auto">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-block rounded-full border border-white/20 px-3 py-1 text-[10.5px] font-medium uppercase tracking-[0.12em] text-white/80">
                  {active.group}
                </span>
                <span className="text-[11.5px] text-white/50">
                  Part {activeIndex + 1} of {filteredModels.length}
                </span>
              </div>

              <h3 className="text-[24px] sm:text-[26px] font-normal leading-[1.2] tracking-[-0.02em] text-white">
                {active.title}
              </h3>

              <p className="text-[13.5px] leading-[1.68] text-white/72 font-light">
                {active.description}
              </p>

              <div className="divide-y divide-white/10 border-t border-b border-white/10 text-[12.5px]">
                <div className="flex justify-between py-2.5">
                  <span className="text-white/50">3D Model Format</span>
                  <span className="font-medium text-white">GLB · {active.glbSize}</span>
                </div>
                {relatedProduct && (
                  <div className="flex justify-between items-center py-2.5">
                    <span className="text-white/50">Related Product</span>
                    <Link
                      href={`/products/${relatedProduct.slug}`}
                      className="inline-flex items-center gap-1 font-medium text-white hover:underline underline-offset-4"
                    >
                      <span>{relatedProduct.shortName}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => stepModel(-1)}
                  className="flex items-center justify-center gap-1 rounded-full border border-white/20 py-2.5 text-[12px] font-medium text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() => stepModel(1)}
                  className="flex items-center justify-center gap-1 rounded-full border border-white/20 py-2.5 text-[12px] font-medium text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <span>Next Part</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
              <a
                href={buildWhatsAppUrl(active.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-[13px] font-medium text-[#141414] hover:bg-[#EAEAE7] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Enquire on WhatsApp</span>
              </a>
            </div>
          </aside>
        </div>

        {/* Direct Attached Horizontal Part Slider Strip (Zero Scrolling Up & Down!) */}
        <div className="relative border-t border-white/10 bg-[#121315] px-2 sm:px-3 py-3 flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollRail(-1)}
            aria-label="Scroll parts left"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white hover:bg-white hover:text-[#141414] transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div
            ref={railRef}
            className="no-scrollbar flex flex-1 items-stretch gap-2.5 overflow-x-auto scroll-smooth py-0.5"
          >
            {filteredModels.map((m, idx) => {
              const isSelected = m.id === active.id;
              return (
                <button
                  key={m.id}
                  ref={(el) => {
                    tileRefs.current[m.id] = el;
                  }}
                  type="button"
                  onClick={() => selectPart(m.id)}
                  className={`group flex w-[142px] sm:w-[158px] shrink-0 flex-col overflow-hidden rounded-[14px] border text-left transition-all cursor-pointer ${
                    isSelected
                      ? "border-white bg-white text-[#141414] shadow-[0_6px_18px_rgba(255,255,255,0.18)]"
                      : "border-white/10 bg-white/[0.05] text-white/80 hover:border-white/30 hover:bg-white/[0.1]"
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#151618]">
                    <Image
                      src={m.modelThumbUrl || m.thumbUrl}
                      alt={m.title}
                      fill
                      loading="lazy"
                      sizes="170px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span
                      className={`absolute top-1.5 left-1.5 rounded-full px-1.5 py-0.5 text-[9px] font-semibold ${
                        isSelected
                          ? "bg-white text-[#141414]"
                          : "bg-black/65 text-white/90"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="px-2.5 py-2">
                    <div className="text-[11px] font-medium leading-tight line-clamp-1">
                      {m.title}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollRail(1)}
            aria-label="Scroll parts right"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white hover:bg-white hover:text-[#141414] transition-colors cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
