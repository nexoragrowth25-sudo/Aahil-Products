"use client";

import React from "react";
import Image from "next/image";
import { CLIENT_LOGOS } from "@/data/site";

const SHORT_LABELS: Record<string, string> = {
  "Western Railway": "Western Railway",
  "Kerala State Transport Project (KSTP)": "KSTP Kerala",
  "National Highways Authority of India (NHAI)": "NHAI",
  "Government of Maharashtra": "Govt. of Maharashtra",
  "Maharashtra Water Resources Regulatory Authority (MWRRA)": "MWRRA",
  "South East Central Railway": "South East Central Railway",
};

function LogoItem({ name, src }: { name: string; src: string }) {
  const short = SHORT_LABELS[name] || name;
  return (
    <div
      title={name}
      className="group/logo flex shrink-0 items-center gap-4 rounded-2xl border border-black/[0.06] bg-white px-6 py-3.5 shadow-[0_4px_16px_rgba(0,0,0,0.025)] transition-all duration-300 hover:-translate-y-0.5 hover:border-black/[0.14] hover:shadow-[0_12px_28px_rgba(0,0,0,0.07)]"
    >
      <div className="relative h-14 w-16 sm:h-16 sm:w-[74px] shrink-0">
        <Image
          src={src}
          alt={name}
          fill
          quality={95}
          sizes="160px"
          className="object-contain transition-transform duration-300 group-hover/logo:scale-105"
        />
      </div>
      <span className="whitespace-nowrap text-[13.5px] font-medium tracking-[-0.01em] text-[#1F2226]">
        {short}
      </span>
    </div>
  );
}

export function ClientLogoMarquee() {
  // Duplicate the logo sequence twice so translate3d(-50%) loops seamlessly with zero gap
  const track = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <div className="marquee-wrapper relative overflow-hidden py-2">
      {/* Soft left & right edge fades so logos glide smoothly in and out */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28 bg-gradient-to-r from-white via-white/80 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28 bg-gradient-to-l from-white via-white/80 to-transparent" />

      <div className="animate-marquee-rtl flex w-max items-center">
        {track.map((client, idx) => (
          <div key={`${client.src}-${idx}`} className="pr-5 sm:pr-6 shrink-0">
            <LogoItem name={client.name} src={client.src} />
          </div>
        ))}
      </div>
    </div>
  );
}
