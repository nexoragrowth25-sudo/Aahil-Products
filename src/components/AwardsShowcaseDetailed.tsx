"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from "lucide-react";
import {
  AWARDS,
  AWARD_CATEGORIES,
  type AwardCategory,
} from "@/data/awards";

export function AwardsShowcaseDetailed() {
  const [activeTab, setActiveTab] = useState<"All" | AwardCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    if (activeTab === "All") return AWARDS;
    return AWARDS.filter((a) => a.category === activeTab);
  }, [activeTab]);

  const current = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((i) => (i === null ? null : (i + 1) % filtered.length));
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((i) =>
          i === null ? null : (i - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex, filtered.length]);

  return (
    <section
      id="awards"
      className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 py-16 lg:py-22 border-t border-black/[0.07] scroll-mt-24"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div className="space-y-2.5 max-w-2xl">
          <p className="inline-flex items-center gap-2 text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#7A7E84]">
            <Award className="h-3.5 w-3.5 text-[#141414]" />
            <span>Awards, Honours &amp; Recognition</span>
          </p>
          <h2 className="text-[clamp(1.9rem,3.3vw,2.75rem)] font-normal leading-[1.12] tracking-[-0.025em] text-[#141414]">
            Milestones of{" "}
            <span className="font-editorial">trust &amp; achievement</span>
          </h2>
          <p className="text-[14.5px] leading-[1.7] text-[#5F6368]">
            A complete showcase of {AWARDS.length} awards, trophies, government enlistments,
            industrial exhibition plaques, and community honours received by Aahil Products Co.
            Pvt. Ltd. and Director Mr. Ashapak Sayed Logade.
          </p>
        </div>

        {/* Summary Numbers */}
        <div className="flex items-center gap-6 rounded-[20px] bg-[#F5F5F3] px-6 py-4 shrink-0">
          <div>
            <div className="font-editorial text-3xl leading-none text-[#141414]">
              {AWARDS.length}
            </div>
            <div className="mt-1 text-[11px] text-[#7A7E84]">Total Honours</div>
          </div>
          <span className="h-8 w-[1px] bg-black/[0.1]" />
          <div>
            <div className="font-editorial text-3xl leading-none text-[#141414]">
              2016–26
            </div>
            <div className="mt-1 text-[11px] text-[#7A7E84]">Recognition Span</div>
          </div>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-black/[0.08] pb-6 mb-10">
        {AWARD_CATEGORIES.map((cat) => {
          const count =
            cat === "All"
              ? AWARDS.length
              : AWARDS.filter((a) => a.category === cat).length;
          const active = activeTab === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActiveTab(cat);
                setLightboxIndex(null);
              }}
              className={`relative inline-flex items-center gap-2 rounded-full px-4.5 py-2 text-[12.5px] font-medium transition-colors cursor-pointer ${
                active
                  ? "text-white"
                  : "bg-[#F5F5F3] text-[#42454A] hover:bg-[#EAEAE6]"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="awards-active-tab"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-[#141414]"
                />
              )}
              <span className="relative z-10">{cat}</span>
              <span
                className={`relative z-10 text-[11px] ${
                  active ? "text-white/65" : "text-[#7A7E84]"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Detailed 4-Column Grid */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        {filtered.map((award, idx) => (
          <motion.button
            key={award.id}
            type="button"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{
              duration: 0.36,
              delay: Math.min((idx % 4) * 0.04, 0.12),
            }}
            whileHover={{ y: -4 }}
            onClick={() => setLightboxIndex(idx)}
            className="group flex flex-col overflow-hidden rounded-[22px] border border-black/[0.08] bg-white text-left shadow-[0_6px_22px_rgba(0,0,0,0.03)] hover:border-black/20 hover:shadow-[0_18px_40px_rgba(0,0,0,0.08)] transition-all cursor-pointer"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#18221D]">
              <Image
                src={award.src}
                alt={award.title}
                fill
                loading="lazy"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <span className="absolute top-3 left-3 rounded-full bg-white/94 backdrop-blur-sm px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#141414] shadow-sm">
                {award.year}
              </span>
              <span className="opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all absolute inset-0 flex items-center justify-center bg-black/25">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#141414] shadow-lg">
                  <Maximize2 className="h-4 w-4" />
                </span>
              </span>
            </div>

            <div className="flex flex-1 flex-col p-5 space-y-2">
              <span className="text-[10.5px] font-medium uppercase tracking-[0.1em] text-[#7A7E84]">
                {award.category}
              </span>
              <h3 className="text-[15px] font-medium leading-snug text-[#141414]">
                {award.title}
              </h3>
              <p className="text-[12px] font-medium text-[#42454A]">
                {award.issuer}
              </p>
              <p className="pt-1 text-[12.5px] leading-[1.62] text-[#6B6E73] line-clamp-3">
                {award.description}
              </p>
            </div>
          </motion.button>
        ))}
      </motion.div>

      {/* Fullscreen HD Detail Lightbox */}
      <AnimatePresence>
        {current && lightboxIndex !== null && (
          <div className="fixed inset-0 z-[95] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxIndex(null)}
              className="absolute inset-0 bg-black/82 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 grid w-full max-w-[1000px] max-h-[90vh] grid-cols-1 md:grid-cols-12 overflow-hidden rounded-[26px] bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="absolute top-3.5 right-3.5 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#141414] shadow-md hover:bg-[#F5F5F3] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Left Full Image + Prev/Next */}
              <div className="relative md:col-span-7 min-h-[340px] sm:min-h-[460px] md:min-h-[580px] bg-[#16201B]">
                <Image
                  src={current.src}
                  alt={current.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 60vw"
                  className="object-contain p-2"
                />
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + filtered.length) % filtered.length
                    )
                  }
                  aria-label="Previous award"
                  className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#141414] shadow hover:bg-white cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % filtered.length)
                  }
                  aria-label="Next award"
                  className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#141414] shadow hover:bg-white cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              {/* Right Details */}
              <div className="md:col-span-5 p-7 sm:p-9 flex flex-col justify-between gap-6 overflow-y-auto">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#141414] px-3 py-1 text-[10.5px] font-medium uppercase tracking-wider text-white">
                      {current.year}
                    </span>
                    <span className="rounded-full bg-[#F5F5F3] px-3 py-1 text-[11px] font-medium text-[#5F6368]">
                      {current.category}
                    </span>
                  </div>
                  <h3 className="font-editorial text-[30px] leading-[1.12] text-[#141414]">
                    {current.title}
                  </h3>
                  <div className="border-t border-black/[0.08] pt-3">
                    <p className="text-[11px] uppercase tracking-[0.12em] text-[#7A7E84]">
                      Presented By
                    </p>
                    <p className="mt-1 text-[14px] font-medium text-[#141414]">
                      {current.issuer}
                    </p>
                  </div>
                  <p className="text-[14px] leading-[1.72] text-[#5F6368]">
                    {current.description}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-black/[0.08] pt-4 text-[12px] text-[#7A7E84]">
                  <span>
                    {lightboxIndex + 1} of {filtered.length}
                  </span>
                  <span>Use ← → keys to browse</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
