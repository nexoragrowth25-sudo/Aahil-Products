"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  PRODUCT_CATEGORIES,
  PRODUCTS,
  type ProductCategorySlug,
} from "@/data/products";

type FilterKey = "all" | ProductCategorySlug;

export function CatalogSpecMatrix() {
  const [filter, setFilter] = useState<FilterKey>("all");

  const rows = useMemo(() => {
    if (filter === "all") return PRODUCTS;
    return PRODUCTS.filter((p) => p.categorySlug === filter);
  }, [filter]);

  return (
    <div className="space-y-6">
      {/* Clean Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setFilter("all")}
          className={`rounded-full px-4 py-2 text-[12.5px] font-medium transition-colors cursor-pointer ${
            filter === "all"
              ? "bg-[#141414] text-white"
              : "bg-[#F5F5F3] text-[#42454A] hover:bg-[#E9E9E6]"
          }`}
        >
          All Lines ({PRODUCTS.length})
        </button>
        {PRODUCT_CATEGORIES.map((cat) => {
          const count = PRODUCTS.filter((p) => p.categorySlug === cat.slug).length;
          const active = filter === cat.slug;
          return (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setFilter(cat.slug)}
              className={`rounded-full px-4 py-2 text-[12.5px] font-medium transition-colors cursor-pointer ${
                active
                  ? "bg-[#141414] text-white"
                  : "bg-[#F5F5F3] text-[#42454A] hover:bg-[#E9E9E6]"
              }`}
            >
              {cat.name} ({count})
            </button>
          );
        })}
      </div>

      {/* Clean B2B Technical Index Table */}
      <div className="overflow-x-auto rounded-[22px] border border-black/[0.08] bg-white">
        <table className="w-full min-w-[680px] text-left border-collapse">
          <thead>
            <tr className="border-b border-black/[0.08] text-[11px] font-medium uppercase tracking-[0.1em] text-[#7A7E84]">
              <th className="px-6 py-4">Product / Service</th>
              <th className="px-5 py-4">Division</th>
              <th className="px-5 py-4">Primary Specification</th>
              <th className="px-6 py-4 text-right">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/[0.06] text-[13.5px]">
            {rows.map((p) => {
              const primarySpec = p.keySpecs[0]
                ? `${p.keySpecs[0].label}: ${p.keySpecs[0].value}`
                : p.tagline;
              return (
                <tr
                  key={p.slug}
                  className="group hover:bg-[#F9F9F7] transition-colors"
                >
                  <td className="px-6 py-4">
                    <Link
                      href={`/products/${p.slug}`}
                      className="inline-flex items-center gap-2 font-medium text-[#141414] group-hover:underline underline-offset-4"
                    >
                      <span>{p.name}</span>
                      {p.itemType === "service" && (
                        <span className="rounded-full bg-[#EFEFED] px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-[#5F6368]">
                          Service
                        </span>
                      )}
                    </Link>
                  </td>
                  <td className="px-5 py-4 text-[#5F6368] whitespace-nowrap">
                    {p.categoryName}
                  </td>
                  <td className="px-5 py-4 text-[#5F6368] max-w-[380px] truncate">
                    {primarySpec}
                  </td>
                  <td className="px-6 py-4 text-right whitespace-nowrap">
                    <Link
                      href={`/products/${p.slug}`}
                      className="inline-flex items-center gap-1 rounded-full border border-black/15 px-3 py-1 text-[12px] font-medium text-[#141414] group-hover:bg-[#141414] group-hover:text-white transition-colors"
                    >
                      <span>Specs</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
