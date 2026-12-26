import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Award,
  Box,
  Compass,
  Factory,
  FlaskConical,
  Mail,
  MessageCircle,
  Phone,
  Ruler,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { SITE, buildWhatsAppUrl } from "@/data/site";
import { PRODUCT_CATEGORIES, PRODUCTS } from "@/data/products";
import { ENGINEERING_DRAWINGS } from "@/data/documents";
import { AwardsMarquee } from "@/components/AwardsMarquee";

const MANUFACTURED_COUNT = PRODUCTS.filter((p) => p.itemType !== "service").length;
const MODEL_3D_COUNT = ENGINEERING_DRAWINGS.filter((d) => Boolean(d.glbUrl)).length;

const WHY_CHOOSE_US = [
  {
    icon: Award,
    tag: "Govt. & Rail Ready",
    title: "Proven on Public Infrastructure Tenders",
    description:
      "Enlisted under NSIC Single Point Registration and experienced supplying Western Railway, NHAI, KSTP, Govt. of Maharashtra, MWRRA, and SECR — reducing vendor approval risk.",
    image: "/assets/hero/hero-home-pro.jpg",
    imageAlt: "Highway slope stabilized with stone-filled gabion walls and rockfall netting",
    href: "/gallery?tab=projects",
    linkLabel: "See completed projects",
    fit: "cover" as const,
  },
  {
    icon: ShieldCheck,
    tag: "Documented Proof",
    title: "Verified Quality — Not Just Promises",
    description:
      "ISO 9001:2015 (UKASCERT) certified, Maharashtra District Award 2017 winner, Quality Brands 2016–2020 honoree, and 2024 Tata Steel / Tata Wiron Authorised GI Wire Dealer.",
    image: "/assets/awards/10_ISO_9001_2015_Registration.webp",
    imageAlt: "Official ISO 9001:2015 Quality Management Certificate for Aahil Products",
    href: "/about#awards",
    linkLabel: "View certificates & awards",
    fit: "contain" as const,
  },
  {
    icon: Factory,
    tag: "Zero Middlemen",
    title: "Direct Factory Pricing & Accountability",
    description:
      "All 13 gabion weaving, welded mesh, chain link, barbed wire, PVC coating, and power press lines operate in-house at Khalapur — cutting broker margins and controlling every batch.",
    image: "/assets/plant/pmac-12.png",
    imageAlt: "Hexagon double-twisted gabion wire mesh weaving machine at Raigad plant",
    href: "/gallery?tab=plant",
    linkLabel: "Inspect our 13 machines",
    fit: "cover" as const,
  },
  {
    icon: Ruler,
    tag: "BOQ Matched",
    title: "Custom-Built to Your Site Drawings",
    description:
      "Apertures, wire gauges, panel heights, zinc or PVC coatings, and fabrication brackets are tailored precisely to project BOQs instead of forcing off-the-shelf compromises.",
    image: "/assets/models/thumbs/358_WELD_MESH_SYSTEM-Model.png",
    imageAlt: "358 Weld Mesh custom engineering 3D CAD assembly",
    href: "/products",
    linkLabel: "Compare specifications",
    fit: "cover" as const,
  },
  {
    icon: Box,
    tag: "Zero Guesswork",
    title: "Inspect Designs in 3D Before Ordering",
    description: `Unlike suppliers who send flat PDFs alone, we let engineers rotate and inspect ${MODEL_3D_COUNT} fencing, mesh, post, gate, and barrier models in interactive 3D before production starts.`,
    image: "/assets/models/thumbs/6FT_FENCE_ASSEMBLY.png",
    imageAlt: "Interactive 6ft fence assembly 3D CAD model preview",
    href: "/downloads#3d-models",
    linkLabel: "Open 3D CAD Studio",
    fit: "cover" as const,
  },
  {
    icon: Truck,
    tag: "Single-Source Supply",
    title: "Complete Package, Scheduled Dispatch",
    description: `Source ${MANUFACTURED_COUNT} product lines across Security Fencing, Gabions, Fabrication Steelwork, and Roofing Sheets from one Raigad facility with coordinated site delivery.`,
    image: "/assets/plant/pmac-1-branded.png",
    imageAlt: "Aahil Fence & Gabion branded factory gate at Khalapur, Raigad",
    href: "/contact#enquiry",
    linkLabel: "Request factory quote",
    fit: "cover" as const,
  },
];

const UNIQUE_DIFFERENTIATORS = [
  {
    icon: FlaskConical,
    index: "01",
    title: "Dedicated In-House R&D Lab",
    description:
      "Established early in our growth journey to refine wire mesh, fabrication, and landslide mitigation solutions — welcoming practical collaboration with engineers and contractors.",
    image: "/assets/hero/rnd.jpg",
    imageAlt: "In-house R&D welding and fabrication prototyping",
  },
  {
    icon: Box,
    index: "02",
    title: "Interactive 3D CAD Transparency",
    description: `Unlike conventional suppliers who share flat brochures alone, we let teams rotate and inspect ${MODEL_3D_COUNT} fencing, mesh, post, gate, and barrier engineering models directly in 3D before ordering.`,
    image: "/assets/models/thumbs/Gate_Drawing.png",
    imageAlt: "Interactive 3D CAD gate assembly preview",
  },
  {
    icon: Compass,
    index: "03",
    title: `${PRODUCT_CATEGORIES.length} Core Divisions Under One Roof`,
    description:
      "Integrated manufacturing across Security Fencing, Gabion Systems, Fabrication Steelwork, and Colour Coated Roofing Sheets — reducing vendor handoffs across complex sites.",
    image: "/assets/hero/hero-roofing-pro.jpg",
    imageAlt: "Colour coated roofing sheets and integrated steel divisions",
  },
  {
    icon: ShieldCheck,
    index: "04",
    title: "Direct Manufacturer Accountability",
    description: `Full statutory transparency with verified ISO 9001:2015, GST (${SITE.gst}), IEC, and MSME registrations, backed by direct factory dispatch from Raigad.`,
    image: "/assets/plant/pmac-9.png",
    imageAlt: "Straight wire cutting line at Aahil Raigad manufacturing unit",
  },
];

export function CompanyStrengthBands() {
  return (
    <div className="bg-white text-[#141414]">
      {/* 1. Why Choose Us — Clean White Canvas with Full-Bleed Image Cards */}
      <section className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 py-16 lg:py-22 border-t border-black/[0.07]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2.5 max-w-2xl">
            <p className="text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#7A7E84]">
              03 · Why Choose Us
            </p>
            <h2 className="text-[clamp(1.9rem,3.3vw,2.75rem)] font-normal leading-[1.12] tracking-[-0.025em] text-[#141414]">
              Real reasons <span className="font-editorial">engineers choose Aahil</span>
            </h2>
          </div>
          <p className="max-w-md text-[14px] leading-[1.68] text-[#5F6368]">
            Six concrete advantages backed by verified government enlistments, awards, in-house
            production lines, and interactive 3D engineering transparency.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                href={item.href}
                className="group flex flex-col overflow-hidden rounded-[22px] border border-black/[0.08] bg-white shadow-[0_6px_24px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-black/[0.18] hover:shadow-[0_18px_40px_rgba(0,0,0,0.08)]"
              >
                <div
                  className={`relative aspect-[16/10] w-full overflow-hidden ${
                    item.fit === "contain" ? "bg-[#18221D]" : "bg-[#1D2024]"
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className={`${
                      item.fit === "contain" ? "object-contain p-1.5" : "object-cover"
                    } transition-transform duration-700 ease-out group-hover:scale-105`}
                  />
                  <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/94 backdrop-blur-sm px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#141414] shadow-sm">
                    <Icon className="h-3.5 w-3.5" strokeWidth={1.85} />
                    <span>{item.tag}</span>
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-6 gap-4">
                  <div className="space-y-2">
                    <h3 className="text-[16.5px] font-medium tracking-[-0.01em] text-[#141414] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-[13.5px] leading-[1.68] text-[#5F6368]">
                      {item.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#141414] pt-3 border-t border-black/[0.07]">
                    <span>{item.linkLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 2. Single-Line Animated Awards Gallery Marquee */}
      <AwardsMarquee />

      {/* 3. Where We Stand Unique — Crisp Light Split Layout with Preview Images */}
      <section className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 py-16 lg:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Anchor Card */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            <div className="space-y-2.5">
              <p className="text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#7A7E84]">
                05 · Where We Stand Unique
              </p>
              <h2 className="text-[clamp(1.9rem,3.3vw,2.75rem)] font-normal leading-[1.12] tracking-[-0.025em] text-[#141414]">
                What sets <span className="font-editorial">Aahil apart</span>
              </h2>
              <p className="pt-1 text-[14.5px] leading-[1.72] text-[#5F6368]">
                Combining hands-on steel manufacturing with in-house R&amp;D, interactive 3D
                CAD review, and statutory transparency gives project engineers confidence before
                dispatch.
              </p>
            </div>

            <div className="overflow-hidden rounded-[24px] border border-black/[0.08] bg-[#F5F5F3]">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#151618]">
                <Image
                  src="/assets/models/thumbs/BOUNDRY_WALL_Model.png"
                  alt="3D CAD Boundary Wall and Razor Wire model rendered directly from Aahil .GLB engineering file"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6 space-y-5">
                <div className="grid grid-cols-3 gap-4 border-b border-black/[0.08] pb-5">
                  <div>
                    <div className="font-editorial text-[32px] leading-none text-[#141414]">
                      {MANUFACTURED_COUNT}
                    </div>
                    <div className="mt-1.5 text-[11px] text-[#7A7E84]">Product lines</div>
                  </div>
                  <div>
                    <div className="font-editorial text-[32px] leading-none text-[#141414]">
                      {MODEL_3D_COUNT}
                    </div>
                    <div className="mt-1.5 text-[11px] text-[#7A7E84]">3D CAD models</div>
                  </div>
                  <div>
                    <div className="font-editorial text-[32px] leading-none text-[#141414]">
                      13
                    </div>
                    <div className="mt-1.5 text-[11px] text-[#7A7E84]">Plant units</div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/downloads#3d-models"
                    className="group inline-flex items-center gap-2 rounded-full bg-[#141414] px-5 py-2.5 text-[12.5px] font-medium text-white hover:bg-[#2F3134] transition-colors"
                  >
                    <span>Explore 3D CAD Studio</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                  <Link
                    href="/gallery?tab=plant"
                    className="inline-flex items-center rounded-full border border-black/15 bg-white px-5 py-2.5 text-[12.5px] font-medium text-[#141414] hover:bg-[#ECECE9] transition-colors"
                  >
                    Tour our plant
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Right Distinctions List with Crisp Thumbnail Previews */}
          <div className="lg:col-span-7 space-y-4">
            {UNIQUE_DIFFERENTIATORS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.index}
                  className="group flex flex-col sm:flex-row sm:items-center gap-5 rounded-[22px] border border-black/[0.08] bg-white p-4 sm:p-5 shadow-[0_4px_18px_rgba(0,0,0,0.025)] transition-all duration-300 hover:border-black/[0.16] hover:shadow-[0_14px_32px_rgba(0,0,0,0.06)]"
                >
                  <div className="relative aspect-[16/10] sm:aspect-[4/3] w-full sm:w-[152px] shrink-0 overflow-hidden rounded-[16px] bg-[#ECECE9]">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, 180px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="space-y-1.5 px-1 sm:px-0">
                    <div className="flex items-center gap-2.5">
                      <span className="font-editorial text-[20px] leading-none text-[#7A7E84]">
                        {item.index}
                      </span>
                      <Icon className="h-4 w-4 text-[#141414]" strokeWidth={1.75} />
                      <h3 className="text-[16.5px] font-medium tracking-[-0.01em] text-[#141414]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-[13.5px] leading-[1.68] text-[#5F6368]">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Dedicated CTA Section with Full-Bleed Architectural Background Image */}
      <section className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 pt-2 pb-16 lg:pb-20">
        <div className="relative overflow-hidden rounded-[28px] bg-[#1D2227] p-8 sm:p-12 lg:p-20 text-center">
          <Image
            src="/assets/hero/hero-contact-pro.jpg"
            alt="Modern industrial manufacturing headquarters of Aahil Fence & Gabion"
            fill
            loading="lazy"
            quality={90}
            sizes="(max-width: 1320px) 100vw, 1320px"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0E1318]/68 via-[#0E1318]/64 to-[#0E1318]/78" />

          <div className="relative z-10 mx-auto max-w-2xl space-y-6">
            <p className="inline-flex items-center rounded-full border border-white/25 bg-white/10 backdrop-blur-md px-4 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-white/90">
              06 · Start Your Project
            </p>
            <h2 className="text-[clamp(2rem,3.8vw,3.1rem)] font-normal leading-[1.1] tracking-[-0.025em] text-white">
              Ready to build with{" "}
              <span className="font-editorial">reliable strength?</span>
            </h2>
            <p className="mx-auto max-w-xl text-[14.5px] sm:text-[15.5px] leading-[1.72] text-white/88 font-light">
              Share your BOQ, drawings, mesh specifications, or site requirements. Our team
              responds promptly with technical guidance and factory-direct pricing.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
              <Link
                href="/contact#enquiry"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[13.5px] font-medium text-[#141414] hover:bg-[#EAEAE7] transition-colors shadow-[0_10px_28px_rgba(0,0,0,0.22)]"
              >
                <span>Request a Quote</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/12 backdrop-blur-md px-7 py-3.5 text-[13.5px] font-medium text-white hover:bg-white/22 transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2 pt-5 border-t border-white/20 text-[13px] text-white/85">
              <a
                href={SITE.phoneHref}
                className="inline-flex items-center gap-2 hover:text-white transition-colors"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>{SITE.phone}</span>
              </a>
              <a
                href={SITE.emailHref}
                className="inline-flex items-center gap-2 hover:text-white transition-colors"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>{SITE.email}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
