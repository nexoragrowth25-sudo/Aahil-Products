"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { buildWhatsAppUrl } from "@/data/site";
import { getProductBySlug } from "@/data/products";

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M16.004 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.2 28.8l6.58-1.72a12.74 12.74 0 0 0 6.22 1.61h.005c7.068 0 12.795-5.73 12.795-12.8 0-3.42-1.33-6.63-3.75-9.05A12.71 12.71 0 0 0 16.004 3.2Zm0 23.33h-.004a10.6 10.6 0 0 1-5.41-1.48l-.39-.23-3.9 1.02 1.04-3.8-.25-.39a10.61 10.61 0 0 1-1.63-5.65c0-5.87 4.78-10.64 10.65-10.64 2.84 0 5.51 1.11 7.52 3.12a10.57 10.57 0 0 1 3.12 7.52c0 5.87-4.78 10.53-10.746 10.53Zm5.84-7.97c-.32-.16-1.9-.94-2.19-1.04-.3-.11-.51-.16-.72.16-.21.32-.83 1.04-1.02 1.25-.19.22-.38.24-.7.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.89-1.78-2.21-.19-.32-.02-.49.14-.65.14-.14.32-.38.48-.56.16-.19.21-.32.32-.54.11-.22.05-.4-.03-.56-.08-.16-.72-1.74-.99-2.38-.26-.62-.53-.54-.72-.55l-.62-.01c-.21 0-.56.08-.85.4-.3.32-1.12 1.1-1.12 2.68s1.15 3.11 1.31 3.32c.16.22 2.26 3.45 5.47 4.84.76.33 1.36.53 1.82.68.77.24 1.46.21 2.01.13.61-.09 1.9-.78 2.17-1.53.27-.75.27-1.39.19-1.53-.08-.13-.29-.21-.61-.37Z" />
    </svg>
  );
}

export function WhatsAppFloat() {
  const pathname = usePathname();

  let activeProductName: string | undefined;
  if (pathname.startsWith("/products/")) {
    const slug = pathname.replace("/products/", "").split("/")[0];
    const prod = getProductBySlug(slug);
    if (prod) activeProductName = prod.name;
  }

  const href = buildWhatsAppUrl(activeProductName);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={
        activeProductName
          ? `Enquire about ${activeProductName} on WhatsApp`
          : "Chat on WhatsApp with Aahil Fence & Gabion"
      }
      className="fixed bottom-5 right-5 z-40 group flex items-center gap-2.5 rounded-full bg-[#25D366] text-white p-3 sm:pl-3.5 sm:pr-5 sm:py-2.5 shadow-[0_12px_32px_rgba(37,211,102,0.42)] ring-1 ring-white/30 transition-all duration-200 hover:bg-[#1FB858] hover:shadow-[0_16px_38px_rgba(37,211,102,0.55)] hover:-translate-y-0.5"
    >
      <WhatsAppIcon className="h-7 w-7 shrink-0 text-white" />
      <span className="text-[13px] font-semibold tracking-wide hidden sm:inline">
        {activeProductName ? "Quote on WhatsApp" : "WhatsApp Enquiry"}
      </span>
    </a>
  );
}
