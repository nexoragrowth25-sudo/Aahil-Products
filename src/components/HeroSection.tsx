"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Box,
  Factory,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { PRODUCT_CATEGORIES, PRODUCTS } from "@/data/products";
import { ENGINEERING_DRAWINGS } from "@/data/documents";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const MANUFACTURED_COUNT = PRODUCTS.filter((p) => p.itemType !== "service").length;
const DIVISION_COUNT = PRODUCT_CATEGORIES.length;
const MODEL_3D_COUNT = ENGINEERING_DRAWINGS.filter((d) => Boolean(d.glbUrl)).length;

const HERO_PILLARS = [
  {
    href: "/about",
    icon: Factory,
    label: "Established",
    value: "Since 2013 · Raigad",
    sub: "In-house manufacturing",
  },
  {
    href: "/downloads?tab=certificates",
    icon: ShieldCheck,
    label: "Quality Certified",
    value: "ISO 9001:2015",
    sub: "GST & MSME registered",
  },
  {
    href: "/products",
    icon: Layers,
    label: "Product Range",
    value: `${MANUFACTURED_COUNT} Lines · ${DIVISION_COUNT} Divisions`,
    sub: "Fencing, gabion & steel",
  },
  {
    href: "/downloads#3d-models",
    icon: Box,
    label: "3D CAD Studio",
    value: `${MODEL_3D_COUNT} Interactive Models`,
    sub: "Inspect in browser",
  },
];

export function HeroSection() {
  return (
    <section className="relative w-full h-[86svh] min-h-[580px] max-h-[780px] overflow-hidden bg-[#162022] flex flex-col justify-between">
      {/* Full-bleed HD fence & gabion hero photograph with subtle zoom settle */}
      <motion.div
        initial={{ scale: 1.045 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.35, ease: EASE_OUT }}
        className="absolute inset-0"
      >
        <Image
          src="/assets/hero/hero-home-main.jpg"
          alt="Modern industrial facility perimeter secured with green 3D welded wire mesh fencing, security gate, and stone-filled double-twisted gabion baskets at sunrise"
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-[55%_65%]"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A1314]/56 via-[#0A1314]/18 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/48 via-transparent to-black/12" />

      {/* Left-aligned Editorial Mixed-Font Headline with smooth masked reveal */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-6 sm:px-11 lg:px-14 my-auto pt-16 sm:pt-20">
        <div className="max-w-[540px]">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE_OUT }}
            className="mb-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-white/80"
          >
            Aahil Fence &amp; Gabion · Est. 2013
          </motion.p>
          <h1 className="text-white leading-[1.05] tracking-[-0.03em]">
            <span className="block overflow-hidden pb-0.5">
              <motion.span
                initial={{ y: "105%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.72, delay: 0.16, ease: EASE_OUT }}
                className="block text-[clamp(2.5rem,5vw,4.35rem)] font-normal"
              >
                Built to secure,
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2 -mt-0.5">
              <motion.span
                initial={{ y: "105%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.78, delay: 0.28, ease: EASE_OUT }}
                className="block font-editorial text-[clamp(2.85rem,5.5vw,4.9rem)] font-normal"
              >
                engineered to last
              </motion.span>
            </span>
          </h1>
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.42, ease: EASE_OUT }}
            style={{ originX: 0 }}
            className="mt-4 h-[1px] w-14 bg-white/60"
          />
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.48, ease: EASE_OUT }}
            className="mt-4 max-w-[440px] text-[14.5px] sm:text-[15.5px] leading-[1.66] text-white/90 font-light"
          >
            Gabion retaining systems, perimeter security fencing, and industrial steel
            fabrication — ISO 9001:2015 certified manufacturing from Raigad.
          </motion.p>
        </div>
      </div>

      {/* Redesigned Frosted Architectural Credentials & Quick-Action Strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.68, delay: 0.56, ease: EASE_OUT }}
        className="relative z-10 mx-auto w-full max-w-[1260px] px-4 sm:px-8 pb-5 sm:pb-8"
      >
        <div className="flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-0 rounded-[22px] lg:rounded-full bg-white/94 backdrop-blur-md border border-white/60 p-2.5 lg:pl-3 lg:pr-2.5 shadow-[0_20px_52px_rgba(0,0,0,0.28)]">
          {/* 4 Verified Company Data Pillars */}
          <div className="grid grid-cols-2 lg:flex lg:flex-1 lg:items-center gap-2 lg:gap-0">
            {HERO_PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`group flex flex-1 items-center gap-3 rounded-[14px] lg:rounded-full px-3 py-2.5 lg:px-4 lg:py-2 hover:bg-black/[0.04] transition-colors ${
                    idx < HERO_PILLARS.length - 1
                      ? "lg:border-r lg:border-black/[0.08] lg:rounded-r-none"
                      : ""
                  }`}
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#141414] text-white transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <div className="min-w-0 leading-tight">
                    <span className="block text-[10px] font-medium uppercase tracking-[0.1em] text-[#7A7E84]">
                      {item.label}
                    </span>
                    <span className="mt-0.5 block text-[12.5px] sm:text-[13px] font-semibold text-[#141414] truncate">
                      {item.value}
                    </span>
                    <span className="hidden sm:block text-[10.5px] text-[#6B6F76] truncate">
                      {item.sub}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Primary Conversion CTA */}
          <Link
            href="/contact"
            className="group lg:ml-3 inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#141414] px-7 py-3.5 text-[13px] font-medium text-white hover:bg-[#2B2D30] transition-colors"
          >
            <span>Request a Quote</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
