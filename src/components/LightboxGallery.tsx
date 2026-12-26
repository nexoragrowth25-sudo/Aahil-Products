"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Maximize2,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import {
  ALL_GALLERY_ITEMS,
  FIELD_GALLERY_ITEMS,
  PLANT_MACHINERY,
  PROJECT_GALLERY_ITEMS,
  type GalleryItem,
} from "@/data/gallery";
import { WhatsAppIcon } from "@/components/WhatsAppFloat";
import { buildWhatsAppUrl } from "@/data/site";

type TabKey = "projects" | "plant" | "field" | "all";

const TABS: { key: TabKey; label: string; shortLabel: string; count: number }[] = [
  {
    key: "projects",
    label: "Completed Projects",
    shortLabel: "Projects",
    count: PROJECT_GALLERY_ITEMS.length,
  },
  {
    key: "plant",
    label: "Plant & Machinery",
    shortLabel: "Plant",
    count: PLANT_MACHINERY.length,
  },
  {
    key: "field",
    label: "Product & Field",
    shortLabel: "Field",
    count: FIELD_GALLERY_ITEMS.length,
  },
  {
    key: "all",
    label: "All Photos",
    shortLabel: "All",
    count: ALL_GALLERY_ITEMS.length,
  },
];

// Subtle curated masonry aspect ratios to create an organic staggered 3-column waterfall
// without awkwardly cropping 4:3 (1200x900) full-bleed photographs.
const MASONRY_ASPECTS = [
  "aspect-[4/3]",
  "aspect-[4/4.35]",
  "aspect-[5/4]",
  "aspect-[4/3.6]",
  "aspect-[3/2]",
  "aspect-[4/3.95]",
  "aspect-[4/3.1]",
  "aspect-[4/4.2]",
  "aspect-[5/3.9]",
] as const;

const SPLIT_HEADLINE = "VISUAL ARCHIVE".split("");

function categoryLabel(cat: GalleryItem["category"]) {
  if (cat === "plant") return "Plant & Machinery";
  if (cat === "projects") return "Completed Project";
  return "Product & Field";
}

function HexSchematicSvg() {
  const hexPaths = [
    // Row 1
    "M80 40 L124 15 L168 40 L168 90 L124 115 L80 90 Z",
    "M168 40 L212 15 L256 40 L256 90 L212 115 L168 90 Z",
    "M256 40 L300 15 L344 40 L344 90 L300 115 L256 90 Z",
    "M344 40 L388 15 L432 40 L432 90 L388 115 L344 90 Z",
    "M432 40 L476 15 L520 40 L520 90 L476 115 L432 90 Z",
    "M520 40 L564 15 L608 40 L608 90 L564 115 L520 90 Z",
    "M608 40 L652 15 L696 40 L696 90 L652 115 L608 90 Z",
    // Row 2 (offset)
    "M124 115 L168 90 L212 115 L212 165 L168 190 L124 165 Z",
    "M212 115 L256 90 L300 115 L300 165 L256 190 L212 165 Z",
    "M300 115 L344 90 L388 115 L388 165 L344 190 L300 165 Z",
    "M388 115 L432 90 L476 115 L476 165 L432 190 L388 165 Z",
    "M476 115 L520 90 L564 115 L564 165 L520 190 L476 165 Z",
    "M564 115 L608 90 L652 115 L652 165 L608 190 L564 165 Z",
    // Row 3
    "M80 190 L124 165 L168 190 L168 240 L124 265 L80 240 Z",
    "M168 190 L212 165 L256 190 L256 240 L212 265 L168 240 Z",
    "M256 190 L300 165 L344 190 L344 240 L300 265 L256 240 Z",
    "M344 190 L388 165 L432 190 L432 240 L388 265 L344 240 Z",
    "M432 190 L476 165 L520 190 L520 240 L476 265 L432 240 Z",
    "M520 190 L564 165 L608 190 L608 240 L564 265 L520 240 Z",
    "M608 190 L652 165 L696 190 L696 240 L652 265 L608 240 Z",
  ];

  // Center-right accent cell echoing the reference's signature red highlight
  const highlightIdx = 10;

  return (
    <svg
      viewBox="0 0 776 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="pointer-events-none select-none w-full max-w-[920px] h-auto"
    >
      {/* Subtle architectural guide lines */}
      <motion.line
        x1="20"
        y1="140"
        x2="756"
        y2="140"
        stroke="rgba(20,20,20,0.09)"
        strokeDasharray="4 6"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1.1, ease: "easeOut" }}
      />
      <motion.line
        x1="388"
        y1="6"
        x2="388"
        y2="274"
        stroke="rgba(20,20,20,0.08)"
        strokeDasharray="4 6"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1.1, delay: 0.1, ease: "easeOut" }}
      />

      {hexPaths.map((d, i) => {
        const isHighlight = i === highlightIdx;
        return (
          <motion.path
            key={i}
            d={d}
            stroke={isHighlight ? "#D12026" : "rgba(20,20,20,0.18)"}
            strokeWidth={isHighlight ? 1.6 : 0.95}
            fill={isHighlight ? "rgba(209,32,38,0.12)" : "rgba(255,255,255,0.28)"}
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              pathLength: { duration: 1.05, delay: 0.04 * i, ease: [0.22, 1, 0.36, 1] },
              opacity: { duration: 0.45, delay: 0.04 * i },
            }}
          />
        );
      })}

      {/* Outer twisted wire reference dots */}
      <motion.circle
        cx="432"
        cy="140"
        r="3"
        fill="#D12026"
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ delay: 0.95, duration: 0.35 }}
      />
      <motion.circle
        cx="388"
        cy="115"
        r="2.2"
        fill="rgba(20,20,20,0.4)"
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ delay: 1.05, duration: 0.35 }}
      />
    </svg>
  );
}

interface MasonryRevealCardProps {
  item: GalleryItem;
  index: number;
  alwaysShowCaption: boolean;
  onOpen: (index: number) => void;
}

function MasonryRevealCard({
  item,
  index,
  alwaysShowCaption,
  onOpen,
}: MasonryRevealCardProps) {
  const cardRef = useRef<HTMLButtonElement | null>(null);
  const [revealed, setRevealed] = useState(index < 6);

  useEffect(() => {
    if (revealed) return;
    const node = cardRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -5% 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [revealed]);

  const aspectClass = MASONRY_ASPECTS[index % MASONRY_ASPECTS.length];

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={() => onOpen(index)}
      className="group relative mb-4 sm:mb-5 block w-full break-inside-avoid overflow-hidden rounded-[12px] border border-black/[0.08] bg-[#E8E8E4] text-left shadow-[0_8px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_18px_40px_rgba(0,0,0,0.14)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414]/45"
      style={{
        opacity: revealed ? 1 : 0.2,
        filter: revealed ? "grayscale(0%)" : "grayscale(100%)",
        transform: revealed ? "translate3d(0,0,0)" : "translate3d(0,18px,0)",
        transition:
          "opacity 0.85s ease, filter 0.9s ease, transform 0.75s cubic-bezier(0.22,1,0.36,1)",
      }}
    >
      <div className={`relative w-full overflow-hidden ${aspectClass}`}>
        <Image
          src={item.src}
          alt={item.title}
          fill
          loading={index < 6 ? "eager" : "lazy"}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-all duration-700 ease-out group-hover:scale-[1.055] group-hover:grayscale-0"
        />

        {/* Subtle editorial scrim — always gentle at bottom for legibility, richer on hover */}
        <div
          className={`absolute inset-0 transition-opacity duration-500 ${
            alwaysShowCaption
              ? "bg-gradient-to-t from-black/82 via-black/15 to-transparent opacity-100"
              : "bg-gradient-to-t from-black/82 via-black/18 to-black/10 opacity-75 sm:opacity-0 sm:group-hover:opacity-100"
          }`}
        />

        {/* Top-right expand indicator */}
        <div className="pointer-events-none absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#111111]/75 text-white border border-white/20 backdrop-blur-sm opacity-0 scale-90 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100">
          <Maximize2 className="h-3.5 w-3.5" />
        </div>

        {/* Top-left subtle sequence number */}
        <span className="pointer-events-none absolute top-3.5 left-3.5 rounded-sm bg-[#111111]/65 px-2 py-0.5 text-[10.5px] font-medium tracking-[0.12em] text-white/80 backdrop-blur-sm opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          {String(index + 1).padStart(2, "0")}
        </span>

        {/* Title & metadata caption overlay */}
        <div
          className={`absolute inset-x-0 bottom-0 p-4 sm:p-5 transition-all duration-300 ${
            alwaysShowCaption
              ? "translate-y-0 opacity-100"
              : "translate-y-0 opacity-100 sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100"
          }`}
        >
          <p className="text-[10.5px] font-medium uppercase tracking-[0.14em] text-white/65">
            {categoryLabel(item.category)}
          </p>
          <h3 className="mt-1 text-[15px] sm:text-[16px] font-medium leading-snug text-white line-clamp-2">
            {item.title}
          </h3>
          {alwaysShowCaption && item.description && (
            <p className="mt-1 text-[12px] leading-relaxed text-white/70 line-clamp-2 hidden sm:block">
              {item.description}
            </p>
          )}
        </div>
      </div>
    </button>
  );
}

export function LightboxGallery() {
  const searchParams = useSearchParams();
  const initialParam = searchParams.get("tab") as TabKey | null;
  const masonryRef = useRef<HTMLDivElement | null>(null);

  const [tab, setTab] = useState<TabKey>(
    initialParam && ["all", "projects", "plant", "field"].includes(initialParam)
      ? initialParam
      : "all"
  );
  const [visibleCount, setVisibleCount] = useState(30);

  // Fullscreen lightbox state
  const [lightboxList, setLightboxList] = useState<GalleryItem[]>([]);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    if (initialParam && ["all", "projects", "plant", "field"].includes(initialParam)) {
      setTab(initialParam);
      setVisibleCount(30);
    }
  }, [initialParam]);

  const items: GalleryItem[] = useMemo(() => {
    if (tab === "plant") return PLANT_MACHINERY;
    if (tab === "projects") return PROJECT_GALLERY_ITEMS;
    if (tab === "field") return FIELD_GALLERY_ITEMS;
    return ALL_GALLERY_ITEMS;
  }, [tab]);

  const shown = items.slice(0, visibleCount);
  const activeItem = lightboxIdx !== null ? lightboxList[lightboxIdx] : null;
  const remaining = Math.max(0, items.length - visibleCount);

  const openLightbox = useCallback((list: GalleryItem[], index: number) => {
    setLightboxList(list);
    setLightboxIdx(index);
    setZoom(1);
  }, []);

  const handleOpenItem = useCallback(
    (idx: number) => {
      openLightbox(items, idx);
    },
    [items, openLightbox]
  );

  const handleScrollToWall = () => {
    masonryRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    if (lightboxIdx === null || lightboxList.length === 0) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIdx(null);
        setZoom(1);
      } else if (e.key === "ArrowRight") {
        setLightboxIdx((i) => (i === null ? null : (i + 1) % lightboxList.length));
        setZoom(1);
      } else if (e.key === "ArrowLeft") {
        setLightboxIdx((i) =>
          i === null ? null : (i - 1 + lightboxList.length) % lightboxList.length
        );
        setZoom(1);
      } else if (e.key === "+") {
        setZoom((z) => Math.min(3, z + 0.5));
      } else if (e.key === "-") {
        setZoom((z) => Math.max(1, z - 0.5));
      }
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightboxIdx, lightboxList.length]);

  const activeTabMeta = TABS.find((t) => t.key === tab) ?? TABS[3];

  return (
    <div className="relative bg-[#F5F5F3] text-[#141414] overflow-x-clip">
      {/* Shared industrial factory background image & light tone matching Product Divisions section */}
      <div
        aria-hidden="true"
        className="pointer-events-none sticky top-0 z-0 h-[100svh] w-full overflow-hidden bg-[#ECECE8]"
      >
        <Image
          src="/assets/hero/hero-about-pro.jpg"
          alt=""
          fill
          loading="lazy"
          quality={90}
          sizes="100vw"
          className="object-cover object-center opacity-[0.34]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/78 via-[#F5F5F3]/62 to-white/82" />
      </div>

      <div className="relative z-10 -mt-[100svh]">
      {/* 1. Light Editorial Intro Stage matching site palette (keeps SVG draw & split-letter animations) */}
      <div className="relative overflow-hidden border-b border-black/[0.08] py-16 sm:py-24 lg:py-28">
        {/* Subtle ambient red glow behind the highlighted hex node */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[340px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D12026]/[0.05] blur-[110px]"
        />

        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          {/* Reference .title top-left editorial stack */}
          <div className="mb-10 sm:mb-14 flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-1"
            >
              <span className="block text-[11px] font-medium uppercase tracking-[0.22em] text-[#5F6368]">
                A Quick Look — Aahil Fence &amp; Gabion
              </span>
              <span className="block text-[20px] sm:text-[24px] font-semibold uppercase tracking-[0.06em] text-[#141414]">
                Manufacturing &amp; Field
              </span>
              <span className="block text-[12px] font-medium uppercase tracking-[0.2em] text-[#D12026]">
                Raigad, Maharashtra · Est. 2013
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-[380px] text-[13.5px] leading-relaxed text-[#4F5358] sm:text-right"
            >
              {PROJECT_GALLERY_ITEMS.length} curated completed projects,{" "}
              {FIELD_GALLERY_ITEMS.length} field photos, and {PLANT_MACHINERY.length} plant
              unit frames. Scroll to reveal each photograph in full color.
            </motion.p>
          </div>

          {/* Center SVG Hex Mesh Schematic + Split-Letter Headline Overlay */}
          <div className="relative flex min-h-[210px] sm:min-h-[270px] lg:min-h-[300px] items-center justify-center">
            <HexSchematicSvg />

            {/* Reference .intro-text split-letter staggered animation */}
            <h2
              aria-label="Visual Archive"
              className="pointer-events-none absolute inset-0 flex items-center justify-center text-center"
            >
              <span className="inline-flex flex-wrap items-center justify-center text-[clamp(2.2rem,6.8vw,6rem)] font-bold uppercase leading-none tracking-[0.09em] text-[#141414] drop-shadow-[0_6px_24px_rgba(255,255,255,0.85)]">
                {SPLIT_HEADLINE.map((char, idx) => (
                  <motion.span
                    key={`${char}-${idx}`}
                    initial={{
                      opacity: 0,
                      y: idx % 2 === 0 ? 40 : -40,
                    }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                    }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.75,
                      delay: 0.04 * idx,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={char === " " ? "inline-block w-[0.35em]" : "inline-block"}
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                ))}
              </span>
            </h2>
          </div>

          {/* Reference .scroll indicator */}
          <div className="mt-8 sm:mt-10 flex items-center justify-between gap-4">
            <div className="flex items-center gap-6 text-[11.5px] uppercase tracking-[0.16em] text-[#5F6368]">
              <span>
                <strong className="font-semibold text-[#141414]">{PROJECT_GALLERY_ITEMS.length}</strong>{" "}
                Projects
              </span>
              <span className="h-3 w-px bg-black/15" />
              <span>
                <strong className="font-semibold text-[#141414]">{PLANT_MACHINERY.length}</strong>{" "}
                Plant Units
              </span>
              <span className="hidden sm:inline h-3 w-px bg-black/15" />
              <span className="hidden sm:inline">
                <strong className="font-semibold text-[#141414]">{FIELD_GALLERY_ITEMS.length}</strong>{" "}
                Field Frames
              </span>
            </div>

            <button
              type="button"
              onClick={handleScrollToWall}
              aria-label="Scroll to masonry gallery"
              className="group inline-flex items-center gap-2.5 text-[11.5px] font-medium uppercase tracking-[0.18em] text-[#4F5358] hover:text-[#141414] transition-colors cursor-pointer"
            >
              <span className="hidden sm:inline">Scroll Wall</span>
              <motion.span
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-black/20 bg-white/75 text-[#141414] group-hover:border-[#141414] group-hover:bg-[#141414] group-hover:text-white transition-colors"
              >
                <ArrowDown className="h-4 w-4" />
              </motion.span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Sticky Light Category Filter Bar */}
      <div
        ref={masonryRef}
        className="sticky top-[68px] z-30 border-b border-black/[0.08] bg-white/88 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <div className="flex flex-wrap items-center gap-2">
            {TABS.map((t) => {
              const active = tab === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => {
                    setTab(t.key);
                    setVisibleCount(30);
                  }}
                  className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-[12.5px] font-medium transition-colors cursor-pointer ${
                    active
                      ? "text-white"
                      : "text-[#141414] bg-[#F5F5F3] border border-black/[0.06] hover:bg-[#E7E7E3]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="gallery-dark-active-tab"
                      transition={{ type: "spring", stiffness: 400, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-[#141414]"
                    />
                  )}
                  <span className="relative z-10 hidden sm:inline">{t.label}</span>
                  <span className="relative z-10 sm:hidden">{t.shortLabel}</span>
                  <span
                    className={`relative z-10 text-[11px] tabular-nums ${
                      active ? "text-white/65" : "text-[#7A7E84]"
                    }`}
                  >
                    {t.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-4 sm:justify-end text-[12px] text-[#5F6368]">
            <span className="tabular-nums">
              Showing <strong className="font-medium text-[#141414]">{shown.length}</strong> of{" "}
              {items.length} · {activeTabMeta.label}
            </span>
            <span className="hidden xl:inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-[#7A7E84]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D12026]" />
              Tap to zoom
            </span>
          </div>
        </div>
      </div>

      {/* 3. Signature 3-Column Masonry Wall with Grayscale-to-Color Scroll Reveal */}
      <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-5"
          >
            {shown.map((item, idx) => (
              <MasonryRevealCard
                key={item.id}
                item={item}
                index={idx}
                alwaysShowCaption={tab === "plant"}
                onOpen={handleOpenItem}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Progressive Load Controls */}
        {remaining > 0 && (
          <div className="mt-12 sm:mt-16 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setVisibleCount((c) => c + 30)}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#141414] px-7 py-3 text-[13px] font-medium text-white hover:bg-[#2F3134] transition-colors cursor-pointer"
            >
              <span>Load More Photos (+{Math.min(30, remaining)})</span>
              <span className="text-[11.5px] text-white/65 tabular-nums">
                {remaining} left
              </span>
            </button>
            <button
              type="button"
              onClick={() => setVisibleCount(items.length)}
              className="inline-flex items-center gap-2 rounded-full border border-black/20 bg-white/85 px-6 py-3 text-[13px] font-medium text-[#141414] hover:bg-white transition-colors cursor-pointer"
            >
              <span>Show All {items.length}</span>
            </button>
          </div>
        )}
      </div>
      </div>

      {/* 4. Fullscreen HD Detail Lightbox */}
      <AnimatePresence>
        {activeItem && lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex flex-col bg-[#0B0B0C]/97 text-white backdrop-blur-md"
          >
            {/* Lightbox Top Bar */}
            <div className="flex items-center justify-between border-b border-white/12 px-5 py-3.5 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <span className="rounded-full bg-white/12 px-3 py-1 text-[11px] font-medium text-white tabular-nums shrink-0">
                  {String(lightboxIdx + 1).padStart(2, "0")} /{" "}
                  {String(lightboxList.length).padStart(2, "0")}
                </span>
                <span className="truncate text-[13px] text-white/70 hidden sm:inline">
                  {categoryLabel(activeItem.category)}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(1, z - 0.5))}
                  aria-label="Zoom out"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 hover:bg-white/10 cursor-pointer"
                >
                  <ZoomOut className="h-4 w-4" />
                </button>
                <span className="text-[11px] w-11 text-center tabular-nums">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(3, z + 0.5))}
                  aria-label="Zoom in"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 hover:bg-white/10 cursor-pointer"
                >
                  <ZoomIn className="h-4 w-4" />
                </button>
                {zoom > 1 && (
                  <button
                    type="button"
                    onClick={() => setZoom(1)}
                    aria-label="Reset zoom"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 hover:bg-white/10 cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setLightboxIdx(null);
                    setZoom(1);
                  }}
                  aria-label="Close lightbox"
                  className="ml-2 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#141414] hover:bg-[#EAEAE7] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Split Content: Huge Zoomable Image + Details Panel */}
            <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
              <div className="relative flex-1 flex items-center justify-center overflow-auto p-4 sm:p-8">
                <button
                  type="button"
                  onClick={() => {
                    setLightboxIdx((lightboxIdx - 1 + lightboxList.length) % lightboxList.length);
                    setZoom(1);
                  }}
                  aria-label="Previous image"
                  className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white hover:bg-white hover:text-[#141414] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <motion.div
                  key={activeItem.id}
                  initial={{ opacity: 0.35, scale: 0.97 }}
                  animate={{ opacity: 1, scale: zoom }}
                  transition={{ duration: 0.25 }}
                  onDoubleClick={() => setZoom((z) => (z === 1 ? 2 : 1))}
                  className="relative cursor-zoom-in"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={activeItem.src}
                    alt={activeItem.title}
                    className="max-h-[60vh] lg:max-h-[78vh] max-w-[88vw] lg:max-w-[62vw] object-contain rounded-lg"
                  />
                </motion.div>

                <button
                  type="button"
                  onClick={() => {
                    setLightboxIdx((lightboxIdx + 1) % lightboxList.length);
                    setZoom(1);
                  }}
                  aria-label="Next image"
                  className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white hover:bg-white hover:text-[#141414] transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <aside className="w-full lg:w-[370px] shrink-0 border-t lg:border-t-0 lg:border-l border-white/12 bg-[#141416] p-6 sm:p-8 flex flex-col justify-between gap-6 overflow-y-auto">
                <div className="space-y-5">
                  <span className="inline-block rounded-full border border-white/20 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.1em] text-white/75">
                    {categoryLabel(activeItem.category)}
                  </span>

                  <h3 className="text-[26px] font-medium leading-[1.18] tracking-[-0.02em] text-white">
                    {activeItem.title}
                  </h3>

                  {activeItem.description && (
                    <p className="text-[14px] leading-[1.7] text-white/72 font-light">
                      {activeItem.description}
                    </p>
                  )}

                  <div className="divide-y divide-white/10 border-t border-b border-white/10 text-[13px]">
                    {activeItem.location && (
                      <div className="py-3 flex items-start gap-2.5">
                        <MapPin className="h-4 w-4 text-white/50 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-[10.5px] uppercase tracking-wider text-white/45">
                            Source / Facility
                          </p>
                          <p className="text-white/90 mt-0.5">{activeItem.location}</p>
                        </div>
                      </div>
                    )}
                    <div className="py-3 flex justify-between">
                      <span className="text-white/45">Item Reference</span>
                      <span className="font-medium text-white uppercase">{activeItem.id}</span>
                    </div>
                    <div className="py-3 flex justify-between">
                      <span className="text-white/45">Controls</span>
                      <span className="text-white/75">Arrows · Double-click to zoom</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5">
                  {activeItem.relatedProductHref && (
                    <Link
                      href={activeItem.relatedProductHref}
                      onClick={() => {
                        setLightboxIdx(null);
                        setZoom(1);
                      }}
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-[13px] font-medium text-[#141414] hover:bg-[#EAEAE7] transition-colors"
                    >
                      <span>{activeItem.relatedProductLabel || "View Related Product"}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  )}

                  <a
                    href={buildWhatsAppUrl(activeItem.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-5 py-3 text-[13px] font-medium text-white hover:bg-[#20BD5A] transition-colors"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                </div>
              </aside>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
