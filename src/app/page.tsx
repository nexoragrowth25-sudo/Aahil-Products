import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Download, FileText, ShieldCheck } from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { ClientLogoMarquee } from "@/components/ClientLogoMarquee";
import { CompanyStrengthBands } from "@/components/CompanyStrengthBands";
import { CatalogSpecMatrix } from "@/components/CatalogSpecMatrix";
import { EnquiryForm } from "@/components/EnquiryForm";
import { CLIENT_LOGOS, DIRECTORS, SITE } from "@/data/site";
import { AWARDS } from "@/data/awards";
import { PRODUCT_CATEGORIES, getProductsByCategory } from "@/data/products";
import { CERTIFICATES, ENGINEERING_DRAWINGS } from "@/data/documents";

// Set to true anytime to restore sections 07–11 below the CTA on the homepage
const SHOW_EXTENDED_HOME_SECTIONS = false;

const STATS = [
  { value: "2013", label: "Year established" },
  { value: "16", label: "Manufactured product lines" },
  { value: "15", label: "Engineering CAD PDFs" },
  { value: "ISO 9001", label: "2015 certified quality" },
];

const DIVISION_CARDS = [
  {
    index: "01",
    slug: "security-fencing" as const,
    title: "Security Fencing",
    image: "/assets/hero/hero-security-pro.jpg",
    imageAlt: "High-security welded wire mesh perimeter fencing",
  },
  {
    index: "02",
    slug: "gabion-mesh-products" as const,
    title: "Gabion Mesh Systems",
    image: "/assets/hero/hero-gallery-hd.jpg",
    imageAlt: "Stone-filled hexagonal double-twisted gabion retaining baskets",
  },
  {
    index: "03",
    slug: "fabrication-products" as const,
    title: "Fabrication Products",
    image: "/assets/hero/hero-fabrication-pro.jpg",
    imageAlt: "Industrial steel barriers, scaffolding, and fabrication steelwork",
  },
  {
    index: "04",
    slug: "roofing-products" as const,
    title: "Roofing Products",
    image: "/assets/hero/hero-roofing-pro.jpg",
    imageAlt: "Colour coated industrial roofing sheet structures",
  },
];

const PROJECT_PREVIEWS = [
  { src: "/assets/gallery/gall25.jpg", label: "Tiered Gabion Retaining Wall", tag: "Gabion Systems" },
  { src: "/assets/gallery/gall120.jpg", label: "3D Welded Mesh Enclosure", tag: "Security Fencing" },
  { src: "/assets/gallery/gall1.jpg", label: "V-Bend Perimeter Fence", tag: "Security Fencing" },
  { src: "/assets/hero/hero_bg_1_6.jpg", label: "Colour Coated Roofing Structure", tag: "Roofing" },
];

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* 1. Full-Screen Hero + Working Quick-Finder */}
      <HeroSection />

      {/* 2. Immediate Client & Public Authority Trust Strip — Full-Color HD Marquee */}
      <section className="border-b border-black/[0.07] bg-white overflow-hidden">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 py-9 lg:py-11 space-y-6">
          <p className="text-center text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#7A7E84]">
            Trusted by India’s Public &amp; Infrastructure Authorities
          </p>
          <ClientLogoMarquee />
        </div>
      </section>

      {/* 3. Four Manufacturing Divisions — Compact Balanced 4-Column Row with Subtle Backdrop */}
      <section className="relative overflow-hidden border-b border-black/[0.06] bg-[#1D2024]">
        <Image
          src="/assets/hero/hero-about-pro.jpg"
          alt=""
          aria-hidden="true"
          fill
          loading="lazy"
          quality={90}
          sizes="100vw"
          className="pointer-events-none object-cover object-center opacity-[0.68]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/70 via-white/30 to-white/72"
        />

        <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 py-14 lg:py-18">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="space-y-1.5 max-w-xl">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#2A2D32]">
                01 · Product Divisions
              </p>
            <h2 className="text-[clamp(1.75rem,2.8vw,2.35rem)] font-normal leading-[1.14] tracking-[-0.025em] text-[#141414]">
              Four core <span className="font-editorial">manufacturing</span> lines
            </h2>
          </div>
          <Link
            href="/products"
            className="group inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-4.5 py-2 text-[12.5px] font-medium text-[#141414] hover:bg-[#141414] hover:text-white transition-colors shrink-0 w-fit"
          >
            <span>Open complete catalog</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {DIVISION_CARDS.map((card) => {
            const cat = PRODUCT_CATEGORIES.find((c) => c.slug === card.slug)!;
            const prods = getProductsByCategory(card.slug);
            return (
              <div
                key={card.slug}
                className="group flex flex-col overflow-hidden rounded-[22px] border border-black/[0.08] bg-white shadow-[0_4px_18px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-black/[0.16] hover:shadow-[0_16px_36px_rgba(0,0,0,0.08)]"
              >
                {/* Compact Photo Header */}
                <Link
                  href={`/products/${card.slug}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#1D2024]"
                >
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-black/15" />

                  <div className="absolute top-3 inset-x-3 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/92 backdrop-blur-sm px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.1em] text-[#141414]">
                      <span>{card.index}</span>
                      <span className="h-1 w-1 rounded-full bg-[#141414]/35" />
                      <span>
                        {prods.length} {prods.length === 1 ? "line" : "lines"}
                      </span>
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#141414] shadow-xs transition-transform duration-300 group-hover:scale-108">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <div className="absolute bottom-3 inset-x-3.5">
                    <h3 className="font-editorial text-[23px] leading-tight text-white">
                      {card.title}
                    </h3>
                  </div>
                </Link>

                {/* Compact Content + Quick Links */}
                <div className="flex flex-1 flex-col justify-between p-4 gap-3.5">
                  <div className="space-y-3">
                    <p className="text-[12.5px] leading-[1.58] text-[#5F6368] line-clamp-2">
                      {cat.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {prods.slice(0, 3).map((p) => (
                        <Link
                          key={p.slug}
                          href={`/products/${p.slug}`}
                          className="rounded-full bg-[#F5F5F3] border border-black/[0.06] px-2.5 py-1 text-[11px] font-medium text-[#2A2D32] hover:bg-[#141414] hover:text-white hover:border-[#141414] transition-colors"
                        >
                          {p.shortName}
                        </Link>
                      ))}
                      {prods.length > 3 && (
                        <Link
                          href={`/products/${card.slug}`}
                          className="rounded-full bg-[#F5F5F3] px-2.5 py-1 text-[11px] font-medium text-[#7A7E84] hover:text-[#141414] transition-colors"
                        >
                          +{prods.length - 3}
                        </Link>
                      )}
                    </div>
                  </div>

                  <Link
                    href={`/products/${card.slug}`}
                    className="pt-3 border-t border-black/[0.07] inline-flex items-center justify-between text-[12px] font-medium text-[#141414] hover:opacity-70 transition-opacity"
                  >
                    <span>Explore division</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
        </div>
      </section>

      {/* 3b. Leadership — Both Directors (Husband & Wife) */}
      <section className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 py-10 lg:py-14">
        <div className="rounded-[28px] bg-[#F5F5F3] border border-black/[0.06] p-7 sm:p-10 lg:p-14 space-y-10">
          {/* Joint Intro Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-black/[0.08] pb-8">
            <div className="space-y-2.5 max-w-2xl">
              <p className="text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#7A7E84]">
                02 · Leadership
              </p>
              <h2 className="text-[clamp(1.9rem,3.2vw,2.7rem)] font-normal leading-[1.12] tracking-[-0.025em] text-[#141414]">
                Guided by{" "}
                <span className="font-editorial">dedicated directors</span>
              </h2>
              <p className="text-[14.5px] sm:text-[15px] leading-[1.72] text-[#5F6368] max-w-[62ch]">
                Since {SITE.established}, husband-and-wife Directors{" "}
                <strong className="font-medium text-[#141414]">
                  Mr. Ashapak Sayed Logade
                </strong>{" "}
                and{" "}
                <strong className="font-medium text-[#141414]">
                  Mrs. Mehrunnisa Ashapak Logade
                </strong>{" "}
                have jointly guided {SITE.legalName} ({SITE.brandName}) — building an{" "}
                {SITE.isoCertification} certified manufacturing facility in Khalapur, Raigad
                committed to quality, engineering precision, and dependable delivery.
              </p>
            </div>
            <div className="flex flex-col gap-4 rounded-[22px] border border-black/[0.07] bg-white p-5 sm:p-6 shadow-[0_6px_22px_rgba(0,0,0,0.03)] shrink-0 lg:w-[340px]">
              <div className="flex items-center justify-between border-b border-black/[0.07] pb-3.5">
                <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#7A7E84]">
                  At a Glance
                </span>
                <span className="rounded-full bg-[#F5F5F3] px-2.5 py-0.5 text-[10.5px] font-medium text-[#141414]">
                  Since {SITE.established}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div>
                  <div className="font-editorial text-[26px] leading-none text-[#141414]">
                    {AWARDS.length}
                  </div>
                  <div className="mt-1 text-[10.5px] text-[#7A7E84]">Honours</div>
                </div>
                <div className="border-x border-black/[0.07]">
                  <div className="font-editorial text-[26px] leading-none text-[#141414]">
                    {CLIENT_LOGOS.length}
                  </div>
                  <div className="mt-1 text-[10.5px] text-[#7A7E84]">Authorities</div>
                </div>
                <div>
                  <div className="font-editorial text-[26px] leading-none text-[#141414]">
                    13
                  </div>
                  <div className="mt-1 text-[10.5px] text-[#7A7E84]">Plant Units</div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2.5 pt-1">
                <Link
                  href="/about"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#141414] px-4 py-2.5 text-[12.5px] font-medium text-white hover:bg-[#2F3134] transition-colors whitespace-nowrap"
                >
                  <span>Read our story</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/contact"
                  className="flex-1 inline-flex items-center justify-center rounded-full border border-black/15 bg-white px-4 py-2.5 text-[12.5px] font-medium text-[#141414] hover:bg-[#ECECE9] transition-colors whitespace-nowrap"
                >
                  Connect with us
                </Link>
              </div>
            </div>
          </div>

          {/* Matching Side-by-Side Director Portrait Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {DIRECTORS.map((director) => (
              <div
                key={director.name}
                className="group overflow-hidden rounded-[24px] border border-black/[0.07] bg-white shadow-[0_8px_28px_rgba(0,0,0,0.04)] grid grid-cols-1 sm:grid-cols-12 items-stretch"
              >
                <div className="relative sm:col-span-5 aspect-[4/5] sm:aspect-auto min-h-[280px] bg-[#E5E5E2] overflow-hidden">
                  <Image
                    src={director.image}
                    alt={`${director.name}, ${director.role} of ${SITE.legalName}`}
                    fill
                    quality={90}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 40vw, 280px"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-104"
                  />
                </div>
                <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-center space-y-3">
                  <span className="inline-flex w-fit rounded-full bg-[#F5F5F3] px-3 py-1 text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#5F6368]">
                    {director.role}
                  </span>
                  <h3 className="font-editorial text-[27px] leading-[1.12] text-[#141414]">
                    {director.name}
                  </h3>
                  <p className="text-[13.5px] leading-[1.7] text-[#5F6368]">
                    {director.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Shared Guiding Vision Strip */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-t border-black/[0.08] pt-8">
            <blockquote className="border-l-2 border-[#141414] pl-5 py-0.5 max-w-2xl">
              <p className="font-editorial text-[20px] sm:text-[22px] leading-[1.35] text-[#141414]">
                “{SITE.vision}”
              </p>
              <footer className="mt-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[#7A7E84]">
                Guiding Vision · {SITE.brandName}
              </footer>
            </blockquote>

            <div className="grid grid-cols-3 gap-6 shrink-0">
              <div>
                <div className="font-editorial text-[26px] leading-none text-[#141414]">
                  {SITE.established}
                </div>
                <div className="mt-1 text-[11px] text-[#7A7E84]">Established</div>
              </div>
              <div>
                <div className="font-editorial text-[26px] leading-none text-[#141414]">
                  Raigad
                </div>
                <div className="mt-1 text-[11px] text-[#7A7E84]">Khalapur Plant</div>
              </div>
              <div>
                <div className="font-editorial text-[26px] leading-none text-[#141414]">
                  ISO 9001
                </div>
                <div className="mt-1 text-[11px] text-[#7A7E84]">2015 Certified</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3c. Slight-Dark Corporate Bands: Why Choose Us, How We Work, Where We Stand Unique & CTA */}
      <CompanyStrengthBands />

      {SHOW_EXTENDED_HOME_SECTIONS && (
        <>
          {/* 4. Compact Filterable Technical Specification Index */}
      <section className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 py-14 lg:py-20">
        <div className="space-y-2.5 mb-8 max-w-2xl">
          <p className="text-[12px] font-medium uppercase tracking-[0.1em] text-[#7A7E84]">
            07 · Technical Overview
          </p>
          <h2 className="text-[clamp(1.85rem,3vw,2.5rem)] font-normal leading-[1.15] tracking-[-0.025em] text-[#141414]">
            At-a-glance <span className="font-editorial">specifications</span>
          </h2>
          <p className="text-[14px] text-[#5F6368]">
            Filter by division to compare key parameters or jump directly to full technical sheets.
          </p>
        </div>
        <CatalogSpecMatrix />
      </section>

      {/* 5. Unified About + In-House Manufacturing Band (no duplication!) */}
      <section className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 py-10 lg:py-14">
        <div className="overflow-hidden rounded-[28px] bg-[#1C1B19] text-white grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-between space-y-10">
            <div className="space-y-5">
              <p className="text-[12px] font-medium uppercase tracking-[0.1em] text-white/55">
                08 · About &amp; Manufacturing
              </p>
              <h2 className="text-[clamp(1.8rem,3.2vw,2.65rem)] font-normal leading-[1.18] tracking-[-0.025em]">
                Built in-house at{" "}
                <span className="font-editorial">Raigad, Maharashtra</span>{" "}
                with dedicated weaving, coating &amp; press lines.
              </h2>
              <p className="max-w-xl text-[14.5px] leading-[1.72] text-white/72 font-light">
                {SITE.aboutSummary} Guided by mentor {SITE.mentor}, our facility operates 13
                machinery units alongside an R&amp;D Lab focused on durable, custom-engineered
                solutions.
              </p>
            </div>

            <div className="space-y-8">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-white/12 pt-7">
                {STATS.map((s) => (
                  <div key={s.label}>
                    <div className="font-editorial text-[clamp(1.9rem,3vw,2.55rem)] leading-none text-white">
                      {s.value}
                    </div>
                    <p className="mt-2 text-[11.5px] text-white/55">{s.label}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/about"
                  className="inline-flex items-center rounded-full bg-white px-6 py-2.5 text-[13px] font-medium text-[#141414] hover:bg-[#ECECE9] transition-colors"
                >
                  About our company
                </Link>
                <Link
                  href="/gallery?tab=plant"
                  className="inline-flex items-center rounded-full border border-white/25 px-6 py-2.5 text-[13px] font-medium text-white hover:bg-white/10 transition-colors"
                >
                  View plant &amp; machinery
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 gap-px bg-white/10">
            <div className="relative min-h-[240px] lg:min-h-[260px]">
              <Image
                src="/assets/plant/pmac-12.png"
                alt="Hexagon Double Twisted Gabion Wire Mesh Machine"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
            <div className="relative min-h-[240px] lg:min-h-[260px]">
              <Image
                src="/assets/plant/pmac-7.png"
                alt="Wire PVC Coating Machine"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Completed Projects Curated Highlights */}
      <section className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 py-14 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2.5">
            <p className="text-[12px] font-medium uppercase tracking-[0.1em] text-[#7A7E84]">
              09 · Field Installations
            </p>
            <h2 className="text-[clamp(1.85rem,3vw,2.5rem)] font-normal leading-[1.15] tracking-[-0.025em] text-[#141414]">
              Completed <span className="font-editorial">projects</span>
            </h2>
          </div>
          <Link
            href="/gallery?tab=projects"
            className="text-[13.5px] font-medium text-[#141414] underline underline-offset-4 hover:opacity-70 w-fit"
          >
            Browse all project photos
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROJECT_PREVIEWS.map((item) => (
            <Link
              key={item.src}
              href="/gallery?tab=projects"
              className="group overflow-hidden rounded-[20px] border border-black/[0.07] bg-white"
            >
              <div className="relative aspect-[4/3] bg-[#F5F5F3] overflow-hidden">
                <Image
                  src={item.src}
                  alt={item.label}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <p className="font-editorial text-[16px] text-[#7A7E84] leading-tight">
                  {item.tag}
                </p>
                <p className="mt-0.5 text-[14.5px] font-medium text-[#141414]">
                  {item.label}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 7. Quality & Technical Library — Cleanly Split (Certificates | CAD Drawings) */}
      <section className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 py-14 lg:py-20 border-t border-black/[0.07]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2.5">
            <p className="text-[12px] font-medium uppercase tracking-[0.1em] text-[#7A7E84]">
              10 · Compliance &amp; Downloads
            </p>
            <h2 className="text-[clamp(1.85rem,3vw,2.5rem)] font-normal leading-[1.15] tracking-[-0.025em] text-[#141414]">
              Certificates &amp; <span className="font-editorial">CAD drawings</span>
            </h2>
          </div>
          <Link
            href="/downloads"
            className="text-[13.5px] font-medium text-[#141414] underline underline-offset-4 hover:opacity-70 w-fit"
          >
            Open full library (20 files)
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Certificates */}
          <div className="rounded-[22px] bg-[#F5F5F3] p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between border-b border-black/[0.08] pb-3.5">
              <h3 className="text-[15px] font-semibold text-[#141414]">
                Quality &amp; Statutory Certificates
              </h3>
              <Link href="/downloads?tab=certificates" className="text-[12px] font-medium text-[#5F6368] hover:text-[#141414]">
                View all →
              </Link>
            </div>
            <div className="divide-y divide-black/[0.07]">
              {CERTIFICATES.map((cert) => (
                <div key={cert.id} className="flex items-center justify-between gap-4 py-3.5">
                  <div className="flex items-center gap-3 min-w-0">
                    <ShieldCheck className="h-4 w-4 text-[#141414] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[13.5px] font-medium text-[#141414] truncate">{cert.title}</div>
                      <div className="text-[11.5px] text-[#7A7E84]">{cert.format} · {cert.fileSize}</div>
                    </div>
                  </div>
                  {cert.fileUrl ? (
                    <a
                      href={cert.fileUrl}
                      download
                      className="inline-flex items-center gap-1 rounded-full bg-white border border-black/12 px-3 py-1.5 text-[11.5px] font-medium text-[#141414] hover:bg-[#141414] hover:text-white transition-colors shrink-0"
                    >
                      <Download className="h-3 w-3" />
                      <span>PDF</span>
                    </a>
                  ) : (
                    <Link href="/downloads?tab=certificates" className="text-[11.5px] font-medium text-[#5F6368] underline underline-offset-2 shrink-0">
                      Preview
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Key Engineering Drawings */}
          <div className="rounded-[22px] border border-black/[0.08] bg-white p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between border-b border-black/[0.08] pb-3.5">
              <h3 className="text-[15px] font-semibold text-[#141414]">
                Featured Engineering CAD Drawings
              </h3>
              <Link href="/downloads?tab=drawings" className="text-[12px] font-medium text-[#5F6368] hover:text-[#141414]">
                All 15 PDFs →
              </Link>
            </div>
            <div className="divide-y divide-black/[0.07]">
              {ENGINEERING_DRAWINGS.slice(0, 5).map((dwg) => (
                <div key={dwg.id} className="flex items-center justify-between gap-4 py-3.5">
                  <div className="flex items-center gap-3 min-w-0">
                    <FileText className="h-4 w-4 text-[#7A7E84] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[13.5px] font-medium text-[#141414] truncate">{dwg.title}</div>
                      <div className="text-[11.5px] text-[#7A7E84]">{dwg.group} · {dwg.fileSize}</div>
                    </div>
                  </div>
                  <a
                    href={dwg.fileUrl!}
                    download
                    className="inline-flex items-center gap-1 rounded-full border border-black/15 px-3 py-1.5 text-[11.5px] font-medium text-[#141414] hover:bg-[#141414] hover:text-white transition-colors shrink-0"
                  >
                    <Download className="h-3 w-3" />
                    <span>PDF</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Single Clean Enquiry Block */}
      <section className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 pb-8">
        <div className="rounded-[28px] bg-[#F5F5F3] p-7 sm:p-11 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-[12px] font-medium uppercase tracking-[0.1em] text-[#7A7E84]">
              11 · Get in Touch
            </p>
            <h2 className="text-[clamp(2rem,3.4vw,2.85rem)] font-normal leading-[1.1] tracking-[-0.025em] text-[#141414]">
              Request a project <span className="font-editorial">quotation</span>
            </h2>
            <p className="text-[14.5px] leading-[1.7] text-[#5F6368]">
              Share your BOQ, mesh sizes, coatings, drawings, or quantities. Our team responds
              promptly with technical guidance and pricing.
            </p>
            <div className="pt-4 border-t border-black/[0.08] space-y-2 text-[14px] text-[#141414]">
              <p><a href={SITE.phoneHref} className="hover:underline font-medium">{SITE.phone}</a></p>
              <p><a href={SITE.emailHref} className="hover:underline text-[#5F6368]">{SITE.email}</a></p>
              <p className="text-[13px] text-[#7A7E84] pt-1">{SITE.addressFull}</p>
              <p className="text-[12px] text-[#7A7E84]">Mon–Fri 8:00 AM–6:00 PM · Sat 9:00 AM–5:00 PM</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm compact />
          </div>
        </div>
      </section>
        </>
      )}
    </div>
  );
}
