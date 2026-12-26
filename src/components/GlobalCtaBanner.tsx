"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Phone } from "lucide-react";
import { SITE, buildWhatsAppUrl } from "@/data/site";
import { WhatsAppIcon } from "@/components/WhatsAppFloat";

function getCtaImage(pathname: string): { src: string; alt: string } {
  if (pathname.startsWith("/about")) {
    return {
      src: "/assets/cta/cta-about.jpg",
      alt: "Aerial view of modern steel wire mesh manufacturing campus in the Sahyadri hills",
    };
  }
  if (pathname.startsWith("/products")) {
    return {
      src: "/assets/cta/cta-products.jpg",
      alt: "Stacked galvanized wire mesh rolls and green 3D security fencing panels inside warehouse",
    };
  }
  if (pathname.startsWith("/downloads")) {
    return {
      src: "/assets/cta/cta-downloads.jpg",
      alt: "Engineering CAD blueprints, vernier caliper, and stainless wire mesh sample on dark desk",
    };
  }
  if (pathname.startsWith("/gallery")) {
    return {
      src: "/assets/cta/cta-gallery.jpg",
      alt: "Stepped stone-filled hexagonal gabion riverbank embankment wall at twilight",
    };
  }
  return {
    src: "/assets/cta/cta-contact.jpg",
    alt: "Modern industrial engineering headquarters glass reception at dusk",
  };
}

export function GlobalCtaBanner() {
  const pathname = usePathname();

  // Homepage already ends with its dedicated full-bleed "06 · Start Your Project" CTA card
  if (pathname === "/") return null;

  const ctaMedia = getCtaImage(pathname);

  return (
    <section className="bg-white pt-4 pb-12 sm:pb-14">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="relative overflow-hidden rounded-[26px] bg-[#181B1F] px-6 py-10 sm:px-11 sm:py-12 lg:px-14 lg:py-14">
          <Image
            src={ctaMedia.src}
            alt={ctaMedia.alt}
            fill
            loading="lazy"
            quality={90}
            sizes="(max-width: 1320px) 100vw, 1320px"
            className="pointer-events-none object-cover object-center opacity-75"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0E1318]/86 via-[#0E1318]/72 to-[#0E1318]/65"
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-7">
            <div className="space-y-2 max-w-xl">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/75">
                Start Your Project
              </p>
              <h2 className="text-[clamp(1.65rem,2.8vw,2.35rem)] font-normal leading-[1.15] tracking-[-0.02em] text-white">
                Need pricing or{" "}
                <span className="font-editorial">technical guidance?</span>
              </h2>
              <p className="text-[13.5px] sm:text-[14px] leading-[1.65] text-white/80 font-light">
                Share your BOQ, drawings, or specifications — our team responds promptly with
                factory-direct quotations from Khalapur, Raigad.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/contact#enquiry"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[13px] font-medium text-[#141414] hover:bg-[#EAEAE7] transition-colors shadow-[0_8px_22px_rgba(0,0,0,0.2)]"
              >
                <span>Request a Quote</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5.5 py-3 text-[13px] font-medium text-white hover:bg-[#1FB858] transition-colors shadow-[0_8px_22px_rgba(37,211,102,0.3)]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
              <a
                href={SITE.phoneHref}
                className="hidden sm:inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-5 py-3 text-[13px] font-medium text-white hover:bg-white/20 transition-colors"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>{SITE.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
