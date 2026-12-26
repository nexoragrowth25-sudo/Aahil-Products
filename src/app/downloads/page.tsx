import React, { Suspense } from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ModelShowcase3D } from "@/components/ModelShowcase3D";
import { DocumentLibrary } from "@/components/DocumentLibrary";

export const metadata: Metadata = {
  title: "3D Space — Interactive 3D CAD Models & Certificates",
  description:
    "Explore 15 interactive HD 3D CAD models (.GLB) and view original engineering drawing PDFs, ISO 9001:2015, GST, IEC, and MSME certificates from Aahil Products Co. Pvt. Ltd.",
  alternates: { canonical: "/downloads" },
};

export default function DownloadsPage() {
  return (
    <div className="bg-white">
      <PageHeader
        index="01"
        eyebrow="3D Space · Interactive CAD Library"
        title="3D Space & Technical Library"
        subtitle="Slide directly between all 15 engineering structures inside the live HD 3D viewer, or browse official company certificates and 2D CAD drawings below."
        breadcrumbs={[{ label: "3D Space" }]}
        heroImage="/assets/hero/hero-about-pro.jpg"
        heroImageAlt="Modern steel wire mesh manufacturing facility and 3D engineering resources"
      />

      {/* Interactive HD 3D Models Showcase */}
      <section className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 pt-14 pb-16 border-b border-black/[0.08]">
        <ModelShowcase3D />
      </section>

      {/* 2D PDF Drawings & Certificates Library */}
      <section className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 py-14 lg:py-16 min-h-[55vh]">
        <div className="mb-8 space-y-1.5">
          <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#7A7E84]">
            Downloadable Files
          </p>
          <h2 className="text-[clamp(1.7rem,2.8vw,2.25rem)] font-normal tracking-[-0.025em] text-[#141414]">
            2D drawings &amp; <span className="font-editorial">certificates</span>
          </h2>
        </div>

        <Suspense fallback={<div className="text-sm text-[#5C6066]">Loading document library…</div>}>
          <DocumentLibrary />
        </Suspense>
      </section>
    </div>
  );
}
