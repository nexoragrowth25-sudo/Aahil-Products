"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ImageOff } from "lucide-react";

interface ProductImageGalleryProps {
  images: string[];
  productName: string;
}

export function ProductImageGallery({ images, productName }: ProductImageGalleryProps) {
  const [selected, setSelected] = useState(0);

  if (!images || images.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center aspect-[4/3] w-full rounded-[22px] bg-[#F5F5F3] border border-black/[0.06] p-8 text-center">
        <ImageOff className="h-10 w-10 text-[#8A8E93] mb-3" />
        <p className="font-display text-lg font-medium text-[#111112]">{productName}</p>
        <p className="mt-1.5 text-[13px] text-[#5C6066] max-w-xs">
          Original photograph was not available on the existing website. Request product photos via enquiry.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[22px] bg-[#F5F5F3]">
        <Image
          src={images[selected]}
          alt={`${productName} — view ${selected + 1}`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 48vw"
          className="object-cover"
        />
      </div>

      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-3">
          {images.map((img, idx) => (
            <button
              key={img}
              type="button"
              onClick={() => setSelected(idx)}
              className={`relative aspect-[4/3] overflow-hidden rounded-[14px] border-2 transition-all cursor-pointer ${
                idx === selected
                  ? "border-[#141414]"
                  : "border-transparent opacity-70 hover:opacity-100"
              }`}
              aria-label={`Show ${productName} image ${idx + 1}`}
            >
              <Image
                src={img}
                alt={`${productName} thumbnail ${idx + 1}`}
                fill
                sizes="120px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
