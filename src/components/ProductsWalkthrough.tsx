"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Box, ImageOff, Search, X } from "lucide-react";
import {
  PRODUCT_CATEGORIES,
  PRODUCTS,
  getProductsByCategory,
  type ProductCategorySlug,
} from "@/data/products";
import { buildWhatsAppUrl } from "@/data/site";
import { WhatsAppIcon } from "@/components/WhatsAppFloat";

export function ProductsWalkthrough() {
  const [selectedCat, setSelectedCat] = useState<"all" | ProductCategorySlug>("all");
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();

  const visibleCategories = useMemo(() => {
    const base =
      selectedCat === "all"
        ? PRODUCT_CATEGORIES
        : PRODUCT_CATEGORIES.filter((c) => c.slug === selectedCat);

    return base
      .map((cat) => {
        const items = getProductsByCategory(cat.slug).filter((p) => {
          if (!q) return true;
          return (
            p.name.toLowerCase().includes(q) ||
            p.tagline.toLowerCase().includes(q) ||
            p.categoryName.toLowerCase().includes(q) ||
            (p.applications || []).some((a) => a.toLowerCase().includes(q)) ||
            p.keySpecs.some(
              (s) =>
                s.label.toLowerCase().includes(q) || s.value.toLowerCase().includes(q)
            )
          );
        });
        return { cat, items };
      })
      .filter((entry) => entry.items.length > 0);
  }, [selectedCat, q]);

  const totalVisible = visibleCategories.reduce((sum, e) => sum + e.items.length, 0);

  return (
    <div className="bg-white">
      {/* 1. Compact 4-Division Walkthrough Overview Strip */}
      <section className="border-b border-black/[0.07] bg-[#F5F5F3]/75">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 py-10 lg:py-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#7A7E84]">
                Division Walkthrough
              </p>
              <h2 className="mt-1 text-[clamp(1.45rem,2.4vw,1.9rem)] font-normal tracking-[-0.02em] text-[#141414]">
                Start with a manufacturing division
              </h2>
            </div>
            <p className="text-[12.5px] text-[#6B6E73]">
              {PRODUCT_CATEGORIES.length} divisions · {PRODUCTS.length} product &amp; service lines
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PRODUCT_CATEGORIES.map((cat) => {
              const count = getProductsByCategory(cat.slug).length;
              const isSelected = selectedCat === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => {
                    setSelectedCat(isSelected ? "all" : cat.slug);
                    const el = document.getElementById(cat.slug);
                    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className={`group flex items-center gap-3.5 rounded-[18px] border p-3 text-left transition-all cursor-pointer ${
                    isSelected
                      ? "border-[#141414] bg-[#141414] text-white shadow-[0_12px_28px_rgba(0,0,0,0.14)]"
                      : "border-black/[0.08] bg-white text-[#141414] hover:border-black/25 hover:shadow-[0_8px_22px_rgba(0,0,0,0.05)]"
                  }`}
                >
                  <div className="relative h-14 w-16 shrink-0 overflow-hidden rounded-[12px] bg-[#ECECE9]">
                    <Image
                      src={cat.image}
                      alt={cat.name}
                      fill
                      sizes="80px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div
                      className={`text-[10px] font-medium uppercase tracking-[0.12em] ${
                        isSelected ? "text-white/65" : "text-[#7A7E84]"
                      }`}
                    >
                      {cat.index} · {count} {count === 1 ? "line" : "lines"}
                    </div>
                    <div className="text-[13.5px] font-medium leading-snug line-clamp-1">
                      {cat.name}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Sticky Filter Pills + Instant Search Toolbar */}
      <div className="sticky top-[66px] z-30 border-b border-black/[0.08] bg-white/96">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto">
            <button
              type="button"
              onClick={() => setSelectedCat("all")}
              className={`shrink-0 rounded-full px-4 py-1.5 text-[12px] font-medium transition-colors cursor-pointer ${
                selectedCat === "all"
                  ? "bg-[#141414] text-white"
                  : "bg-[#F5F5F3] text-[#42454A] hover:bg-[#EAEAE6]"
              }`}
            >
              All ({PRODUCTS.length})
            </button>
            {PRODUCT_CATEGORIES.map((cat) => {
              const count = getProductsByCategory(cat.slug).length;
              const active = selectedCat === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => setSelectedCat(cat.slug)}
                  className={`shrink-0 rounded-full px-4 py-1.5 text-[12px] font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-[#141414] text-white"
                      : "bg-[#F5F5F3] text-[#42454A] hover:bg-[#EAEAE6]"
                  }`}
                >
                  {cat.name} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-[270px] shrink-0">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#7A7E84]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products or specs…"
              className="w-full rounded-full border border-black/[0.12] bg-[#F8F8F6] pl-9 pr-8 py-2 text-[12.5px] text-[#141414] placeholder:text-[#8A8E94] focus:border-[#141414] focus:bg-white focus:outline-none transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 flex h-5 w-5 items-center justify-center rounded-full bg-black/10 text-[#141414] hover:bg-black/20 cursor-pointer"
              >
                <X className="h-3 w-3" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 3. Alternating Structured Division Walkthrough Bands */}
      {visibleCategories.length === 0 ? (
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 py-20 text-center space-y-4">
          <p className="text-[16px] font-medium text-[#141414]">
            No products matched “{query}”.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCat("all");
            }}
            className="rounded-full bg-[#141414] px-5 py-2.5 text-[12.5px] font-medium text-white cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        visibleCategories.map(({ cat, items }, bandIdx) => (
          <section
            key={cat.slug}
            id={cat.slug}
            className={`scroll-mt-32 border-b border-black/[0.06] ${
              bandIdx % 2 === 1 ? "bg-[#F5F5F3]/65" : "bg-white"
            }`}
          >
            <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 py-14 lg:py-16">
              {/* Division Header */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9 pb-6 border-b border-black/[0.08]">
                <div className="space-y-2 max-w-2xl">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-7 items-center rounded-full bg-[#141414] px-3 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-white">
                      Division {cat.index}
                    </span>
                    <span className="text-[12px] text-[#7A7E84]">
                      {items.length} {items.length === 1 ? "solution" : "solutions"}
                    </span>
                  </div>
                  <h2 className="text-[clamp(1.7rem,2.8vw,2.35rem)] font-normal tracking-[-0.025em] text-[#141414]">
                    {cat.name}
                  </h2>
                  <p className="text-[14.5px] leading-[1.65] text-[#5F6368]">
                    {cat.description}
                  </p>
                </div>

                <Link
                  href={`/products/${cat.slug}`}
                  className="group inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-5 py-2.5 text-[12.5px] font-medium text-[#141414] hover:bg-[#141414] hover:text-white transition-colors shrink-0 w-fit"
                >
                  <span>Division overview</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>

              {/* Detailed Product Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map((p) => (
                  <article
                    key={p.slug}
                    className="group flex flex-col overflow-hidden rounded-[22px] border border-black/[0.08] bg-white shadow-[0_5px_22px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-black/20 hover:shadow-[0_18px_40px_rgba(0,0,0,0.08)]"
                  >
                    {/* Crisp Photo Header */}
                    <Link
                      href={`/products/${p.slug}`}
                      className="relative aspect-[16/10] w-full overflow-hidden bg-[#ECECE9]"
                    >
                      {p.images[0] ? (
                        <Image
                          src={p.images[0]}
                          alt={p.name}
                          fill
                          loading="lazy"
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center text-[#90949A] gap-1.5">
                          <ImageOff className="h-6 w-6" />
                          <span className="text-[11px]">Photo on enquiry</span>
                        </div>
                      )}
                      <span
                        className={`absolute top-3 left-3 rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider shadow-xs ${
                          p.itemType === "service"
                            ? "bg-[#141414] text-white"
                            : "bg-white/94 text-[#141414]"
                        }`}
                      >
                        {p.itemType === "service" ? "Turnkey Service" : cat.name}
                      </span>
                    </Link>

                    {/* Detailed Body: Title, Summary, Key Specs & Applications */}
                    <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 gap-5">
                      <div className="space-y-4">
                        <div className="space-y-1.5">
                          <Link href={`/products/${p.slug}`}>
                            <h3 className="text-[18px] font-medium tracking-[-0.015em] text-[#141414] leading-snug group-hover:opacity-75 transition-opacity">
                              {p.name}
                            </h3>
                          </Link>
                          <p className="text-[13px] leading-[1.6] text-[#5F6368] line-clamp-2">
                            {p.tagline}
                          </p>
                        </div>

                        {/* At-a-glance Key Specifications */}
                        {p.keySpecs.length > 0 && (
                          <div className="divide-y divide-black/[0.06] rounded-[14px] bg-[#F7F7F5] border border-black/[0.05] px-3.5 py-1 text-[12px]">
                            {p.keySpecs.slice(0, 3).map((spec) => (
                              <div
                                key={spec.label}
                                className="flex items-start justify-between gap-3 py-2"
                              >
                                <span className="text-[#7A7E84] shrink-0">
                                  {spec.label}
                                </span>
                                <span className="font-medium text-[#141414] text-right line-clamp-1">
                                  {spec.value}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Compact Applications Chips */}
                        {p.applications && p.applications.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {p.applications.slice(0, 3).map((app) => (
                              <span
                                key={app}
                                className="rounded-full border border-black/[0.08] bg-white px-2.5 py-0.5 text-[11px] text-[#52565C]"
                              >
                                {app}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Footer Action Bar */}
                      <div className="pt-4 border-t border-black/[0.07] flex items-center gap-2.5">
                        <Link
                          href={`/products/${p.slug}`}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#141414] px-4 py-2.5 text-[12.5px] font-medium text-white hover:bg-[#2F3134] transition-colors"
                        >
                          <span>Full Details</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                        <a
                          href={buildWhatsAppUrl(p.name)}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Enquire about ${p.name} on WhatsApp`}
                          title={`Quote ${p.shortName} on WhatsApp`}
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white hover:bg-[#1FB858] transition-colors"
                        >
                          <WhatsAppIcon className="h-5 w-5" />
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        ))
      )}

      {/* 4. Helpful 3D Space Bridge Strip */}
      <section className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 py-12">
        <div className="rounded-[24px] border border-black/[0.08] bg-[#F5F5F3] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#7A7E84]">
              Showing {totalVisible} of {PRODUCTS.length} solutions
            </p>
            <h3 className="text-[20px] sm:text-[22px] font-normal tracking-[-0.02em] text-[#141414]">
              Want to inspect fence assemblies &amp; gates in interactive 3D?
            </h3>
            <p className="text-[13.5px] text-[#5F6368]">
              Visit our 3D Space to rotate 15 engineering CAD models and review ISO 9001:2015,
              GST, IEC, and MSME certificates.
            </p>
          </div>
          <Link
            href="/downloads"
            className="inline-flex items-center gap-2 rounded-full bg-[#141414] px-6 py-3 text-[13px] font-medium text-white hover:bg-[#2F3134] transition-colors shrink-0 w-fit"
          >
            <Box className="h-4 w-4" />
            <span>Open 3D Space</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
