"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Factory,
  MapPin,
  Maximize2,
  Pause,
  Play,
  X,
} from "lucide-react";
import { PLANT_MACHINERY, type GalleryItem } from "@/data/gallery";

export function PlantMachinerySlider() {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const pausedByHoverRef = useRef(false);
  const pausedByManualRef = useRef(false);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dragRef = useRef({ active: false, startX: 0, startScroll: 0, moved: 0 });

  const [autoPlay, setAutoPlay] = useState(true);
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  const track = [...PLANT_MACHINERY, ...PLANT_MACHINERY];

  const pauseBriefly = useCallback(() => {
    pausedByManualRef.current = true;
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      pausedByManualRef.current = false;
    }, 2200);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 44;

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const half = el.scrollWidth / 2;
      if (
        autoPlay &&
        !selected &&
        !pausedByHoverRef.current &&
        !pausedByManualRef.current &&
        !dragRef.current.active &&
        half > 0
      ) {
        el.scrollLeft += speedPxPerSec * dt;
        if (el.scrollLeft >= half) {
          el.scrollLeft -= half;
        }
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(rafId);
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, [autoPlay, selected]);

  const handleScrollWrap = () => {
    const el = scrollRef.current;
    if (!el) return;
    const half = el.scrollWidth / 2;
    if (half <= 0) return;
    if (el.scrollLeft >= half) {
      el.scrollLeft -= half;
    } else if (el.scrollLeft <= 0 && dragRef.current.active) {
      el.scrollLeft += half;
    }
  };

  const scrollByStep = (direction: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    pauseBriefly();
    const half = el.scrollWidth / 2;
    if (direction === -1 && el.scrollLeft < 320 && half > 0) {
      el.scrollLeft += half;
    }
    el.scrollBy({ left: direction * 340, behavior: "smooth" });
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const el = scrollRef.current;
    if (!el) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startScroll: el.scrollLeft,
      moved: 0,
    };
    pausedByManualRef.current = true;
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || !scrollRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    dragRef.current.moved = Math.max(dragRef.current.moved, Math.abs(dx));
    scrollRef.current.scrollLeft = dragRef.current.startScroll - dx;
  };

  const endDrag = () => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    pauseBriefly();
  };

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  return (
    <section className="border-t border-black/[0.07] bg-[#F5F5F3]/75 overflow-hidden">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 pt-14 lg:pt-16 pb-7">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="inline-flex items-center gap-2 text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#7A7E84]">
              <Factory className="h-3.5 w-3.5 text-[#141414]" />
              <span>In-House Infrastructure · {PLANT_MACHINERY.length} Units</span>
            </p>
            <h2 className="text-[clamp(1.85rem,3vw,2.5rem)] font-normal leading-[1.12] tracking-[-0.025em] text-[#141414]">
              Plant &amp; <span className="font-editorial">machinery</span>
            </h2>
            <p className="text-[14px] leading-[1.68] text-[#5F6368]">
              Dedicated weaving, PVC coating, barbed wire, welding, threading, and power press
              lines operating at our Khalapur, Raigad facility — auto-rotating or drag / use
              arrows to inspect manually.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <div className="inline-flex items-center gap-1 rounded-full border border-black/[0.1] bg-white p-1 shadow-xs">
              <button
                type="button"
                onClick={() => scrollByStep(-1)}
                aria-label="Scroll machinery left"
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#141414] hover:bg-[#F5F5F3] transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setAutoPlay((v) => !v)}
                aria-label={autoPlay ? "Pause auto-scroll" : "Resume auto-scroll"}
                className="flex h-8 items-center gap-1 rounded-full px-2.5 text-[11.5px] font-medium text-[#141414] hover:bg-[#F5F5F3] transition-colors cursor-pointer"
              >
                {autoPlay ? (
                  <Pause className="h-3.5 w-3.5" />
                ) : (
                  <Play className="h-3.5 w-3.5" />
                )}
                <span className="hidden sm:inline">{autoPlay ? "Auto" : "Paused"}</span>
              </button>
              <button
                type="button"
                onClick={() => scrollByStep(1)}
                aria-label="Scroll machinery right"
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#141414] hover:bg-[#F5F5F3] transition-colors cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <Link
              href="/gallery?tab=plant"
              className="group inline-flex items-center gap-1.5 rounded-full bg-[#141414] px-5 py-2.5 text-[12.5px] font-medium text-white hover:bg-[#2F3134] transition-colors"
            >
              <span>Full gallery</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Single-line Auto + Manual Horizontal Slider */}
      <div
        className="relative pb-14 lg:pb-16 pt-2"
        onMouseEnter={() => {
          pausedByHoverRef.current = true;
        }}
        onMouseLeave={() => {
          pausedByHoverRef.current = false;
          endDrag();
        }}
      >
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-20 bg-gradient-to-r from-[#F5F5F3] via-[#F5F5F3]/70 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-20 bg-gradient-to-l from-[#F5F5F3] via-[#F5F5F3]/70 to-transparent" />

        <div
          ref={scrollRef}
          onScroll={handleScrollWrap}
          onWheel={() => pauseBriefly()}
          onTouchStart={() => pauseBriefly()}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          className="no-scrollbar flex overflow-x-auto select-none cursor-grab active:cursor-grabbing px-5 sm:px-8 lg:px-10"
        >
          {track.map((machine, idx) => (
            <div key={`${machine.id}-${idx}`} className="pr-5 shrink-0">
              <button
                type="button"
                draggable={false}
                onClick={() => {
                  if (dragRef.current.moved > 6) return;
                  setSelected(machine);
                }}
                className="group/card flex h-full w-[285px] sm:w-[316px] flex-col overflow-hidden rounded-[22px] border border-black/[0.08] bg-white text-left shadow-[0_6px_22px_rgba(0,0,0,0.035)] transition-all duration-300 hover:-translate-y-1 hover:border-black/20 hover:shadow-[0_18px_36px_rgba(0,0,0,0.09)] cursor-pointer"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1D2024] pointer-events-none">
                  <Image
                    src={machine.src}
                    alt={machine.title}
                    fill
                    loading="lazy"
                    draggable={false}
                    sizes="340px"
                    className="object-cover transition-transform duration-500 ease-out group-hover/card:scale-105"
                  />
                  <span className="opacity-0 group-hover/card:opacity-100 transition-opacity absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#141414] shadow-sm">
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4.5 gap-1.5">
                  <h3 className="text-[14.5px] font-medium leading-snug text-[#141414] line-clamp-1">
                    {machine.title}
                  </h3>
                  {machine.description && (
                    <p className="text-[12px] leading-relaxed text-[#6B6E73] line-clamp-2">
                      {machine.description}
                    </p>
                  )}
                </div>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Detail Modal */}
      <AnimatePresence>
        {selected && (
          <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.22 }}
              className="relative z-10 grid w-full max-w-[920px] grid-cols-1 md:grid-cols-12 overflow-hidden rounded-[24px] bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close preview"
                className="absolute top-3.5 right-3.5 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#141414] shadow-md hover:bg-[#F5F5F3] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="relative md:col-span-7 aspect-[4/3] bg-[#1D2024]">
                <Image
                  src={selected.src}
                  alt={selected.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 560px"
                  className="object-cover"
                />
              </div>
              <div className="md:col-span-5 p-7 sm:p-8 flex flex-col justify-center space-y-4">
                <span className="inline-flex w-fit rounded-full bg-[#F5F5F3] px-3 py-1 text-[10.5px] font-medium uppercase tracking-[0.12em] text-[#5F6368]">
                  Plant &amp; Machinery
                </span>
                <h3 className="font-editorial text-[28px] leading-[1.12] text-[#141414]">
                  {selected.title}
                </h3>
                {selected.description && (
                  <p className="text-[14px] leading-[1.7] text-[#5F6368]">
                    {selected.description}
                  </p>
                )}
                {selected.location && (
                  <p className="inline-flex items-center gap-2 text-[12.5px] text-[#7A7E84]">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    <span>{selected.location}</span>
                  </p>
                )}
                <div className="pt-2 flex flex-wrap gap-2.5">
                  {selected.relatedProductHref && (
                    <Link
                      href={selected.relatedProductHref}
                      onClick={() => setSelected(null)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#141414] px-5 py-2.5 text-[12.5px] font-medium text-white hover:bg-[#2F3134]"
                    >
                      <span>{selected.relatedProductLabel || "View product"}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                  <Link
                    href="/gallery?tab=plant"
                    onClick={() => setSelected(null)}
                    className="inline-flex items-center rounded-full border border-black/15 px-5 py-2.5 text-[12.5px] font-medium text-[#141414] hover:bg-[#F5F5F3]"
                  >
                    All plant photos
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
