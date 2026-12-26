"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Play,
  X,
} from "lucide-react";
import { AWARDS, type AwardItem } from "@/data/awards";

export function AwardsMarquee() {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const pausedByHoverRef = useRef(false);
  const pausedByManualRef = useRef(false);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dragRef = useRef({ active: false, startX: 0, startScroll: 0, moved: 0 });

  const [autoPlay, setAutoPlay] = useState(true);
  const [selected, setSelected] = useState<AwardItem | null>(null);

  const track = [...AWARDS, ...AWARDS];

  // Temporarily pause auto-scroll after manual scroll/button action, then gently resume
  const pauseBriefly = useCallback(() => {
    pausedByManualRef.current = true;
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      pausedByManualRef.current = false;
    }, 2200);
  }, []);

  // Silky requestAnimationFrame auto-scroll that coexists cleanly with native manual scrolling
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 42; // calm, readable pace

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

  // Keep infinite wrap seamless even when user scrolls manually past either boundary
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

  // Manual Prev / Next button scroll
  const scrollByStep = (direction: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    pauseBriefly();
    const half = el.scrollWidth / 2;
    if (direction === -1 && el.scrollLeft < 280 && half > 0) {
      el.scrollLeft += half;
    }
    el.scrollBy({ left: direction * 300, behavior: "smooth" });
  };

  // Pointer drag-to-scroll (mouse & touch pen)
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return; // native touch swipe feels even better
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
    <section className="border-y border-black/[0.06] bg-[#F5F5F3] overflow-hidden">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 pt-16 lg:pt-20 pb-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <p className="inline-flex items-center gap-2 text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#7A7E84]">
              <Award className="h-3.5 w-3.5 text-[#141414]" />
              <span>04 · Awards &amp; Recognition</span>
            </p>
            <h2 className="text-[clamp(1.9rem,3.3vw,2.75rem)] font-normal leading-[1.12] tracking-[-0.025em] text-[#141414]">
              Honoured for{" "}
              <span className="font-editorial">quality &amp; excellence</span>
            </h2>
            <p className="text-[14px] leading-[1.68] text-[#5F6368] max-w-xl">
              {AWARDS.length} awards, government enlistments, exhibition plaques, and community
              honours earned by Aahil Products Co. Pvt. Ltd. — auto-scrolling smoothly or drag /
              use arrows to browse manually.
            </p>
          </div>

          {/* Manual Controls + View All */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <div className="inline-flex items-center gap-1 rounded-full border border-black/[0.1] bg-white p-1 shadow-xs">
              <button
                type="button"
                onClick={() => scrollByStep(-1)}
                aria-label="Scroll awards left"
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#141414] hover:bg-[#F5F5F3] transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setAutoPlay((v) => !v)}
                aria-label={autoPlay ? "Pause auto-scroll" : "Resume auto-scroll"}
                title={autoPlay ? "Pause auto-scroll" : "Auto-scroll"}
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
                aria-label="Scroll awards right"
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#141414] hover:bg-[#F5F5F3] transition-colors cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <Link
              href="/about#awards"
              className="group inline-flex items-center gap-2 rounded-full bg-[#141414] px-5 py-2.5 text-[13px] font-medium text-white hover:bg-[#2F3134] transition-colors"
            >
              <span>View all {AWARDS.length}</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Single continuous row — BOTH smooth auto-scroll AND native drag/swipe/wheel manual scroll */}
      <div
        className="relative pb-16 lg:pb-20 pt-2"
        onMouseEnter={() => {
          pausedByHoverRef.current = true;
        }}
        onMouseLeave={() => {
          pausedByHoverRef.current = false;
          endDrag();
        }}
      >
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-24 bg-gradient-to-r from-[#F5F5F3] via-[#F5F5F3]/70 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-24 bg-gradient-to-l from-[#F5F5F3] via-[#F5F5F3]/70 to-transparent" />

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
          {track.map((award, idx) => (
            <div key={`${award.id}-${idx}`} className="pr-5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  if (dragRef.current.moved > 6) return;
                  setSelected(award);
                }}
                draggable={false}
                className="group/card flex h-full w-[228px] sm:w-[248px] flex-col overflow-hidden rounded-[20px] border border-black/[0.08] bg-white text-left shadow-[0_6px_20px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-black/20 hover:shadow-[0_18px_36px_rgba(0,0,0,0.09)] cursor-pointer"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#18221D] pointer-events-none">
                  <Image
                    src={award.src}
                    alt={award.title}
                    fill
                    loading="lazy"
                    draggable={false}
                    sizes="260px"
                    className="object-cover transition-transform duration-500 ease-out group-hover/card:scale-105"
                  />
                  <span className="absolute top-2.5 left-2.5 rounded-full bg-white/92 backdrop-blur-sm px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#141414]">
                    {award.year}
                  </span>
                  <span className="opacity-0 group-hover/card:opacity-100 transition-opacity absolute top-2.5 right-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#141414] shadow-sm">
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-4 gap-1">
                  <h3 className="text-[13.5px] font-medium leading-snug text-[#141414] line-clamp-2">
                    {award.title}
                  </h3>
                  <p className="text-[11px] text-[#7A7E84] truncate">
                    {award.issuer}
                  </p>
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
              className="relative z-10 grid w-full max-w-[900px] grid-cols-1 md:grid-cols-12 overflow-hidden rounded-[24px] bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close preview"
                className="absolute top-3.5 right-3.5 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#141414] shadow-md hover:bg-[#F5F5F3] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="relative md:col-span-6 aspect-[4/5] bg-[#16201B]">
                <Image
                  src={selected.src}
                  alt={selected.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 450px"
                  className="object-contain"
                />
              </div>
              <div className="md:col-span-6 p-7 sm:p-9 flex flex-col justify-center space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#141414] px-3 py-1 text-[10.5px] font-medium uppercase tracking-wider text-white">
                    {selected.year}
                  </span>
                  <span className="rounded-full bg-[#F5F5F3] px-3 py-1 text-[11px] font-medium text-[#5F6368]">
                    {selected.category}
                  </span>
                </div>
                <h3 className="font-editorial text-[30px] leading-[1.12] text-[#141414]">
                  {selected.title}
                </h3>
                <p className="text-[13px] font-medium text-[#42454A]">
                  {selected.issuer}
                </p>
                <p className="text-[14px] leading-[1.72] text-[#5F6368]">
                  {selected.description}
                </p>
                <div className="pt-3">
                  <Link
                    href="/about#awards"
                    onClick={() => setSelected(null)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#141414] px-5 py-2.5 text-[12.5px] font-medium text-white hover:bg-[#2F3134]"
                  >
                    <span>Explore full awards archive</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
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
