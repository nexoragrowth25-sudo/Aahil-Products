import React, { Suspense } from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { LightboxGallery } from "@/components/LightboxGallery";

export const metadata: Metadata = {
  title: "Gallery — Completed Projects & Plant",
  description:
    "View original completed project photographs, manufacturing plant and machinery, and product installations from Aahil Fence & Gabion.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <div>
      <PageHeader
        index="01"
        eyebrow="Visual Archive"
        title="Projects, Plant & Product Gallery"
        subtitle="Browse authentic field installations, manufacturing machinery at our Raigad facility, and completed projects. Click any photograph for full-screen zoom."
        breadcrumbs={[{ label: "Gallery" }]}
        heroImage="/assets/hero/hero-gallery-new.jpg"
        heroImageAlt="Sweeping curved highway stabilized with multi-tier stone-filled gabion walls and dark green 3D welded wire mesh fencing"
      />

      <section className="bg-[#F5F5F3] text-[#141414] min-h-[60vh]">
        <Suspense
          fallback={
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 py-24 text-sm text-[#5F6368]">
              Loading gallery…
            </div>
          }
        >
          <LightboxGallery />
        </Suspense>
      </section>
    </div>
  );
}
