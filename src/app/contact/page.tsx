import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { EnquiryForm } from "@/components/EnquiryForm";
import { SITE, buildWhatsAppUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Aahil Products Co. Pvt. Ltd. (Aahil Fence & Gabion) in Khalapur, Raigad, Maharashtra for security fencing, gabion boxes, and roofing quotations.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="bg-white">
      <PageHeader
        index="01"
        eyebrow="Contact & Enquiries"
        title="Let’s discuss your project"
        subtitle="Reach our sales, engineering, and dispatch desk in Khalapur, Raigad for technical specifications, custom fabrication, and formal quotations."
        breadcrumbs={[{ label: "Contact" }]}
        heroImage="/assets/hero/hero-contact-pro.jpg"
        heroImageAlt="Modern corporate engineering office facade for Aahil Products Co. Pvt. Ltd."
      />

      {/* Main Executive Split: Dark Concierge Deck + Enquiry Form */}
      <section
        id="enquiry"
        className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 pt-14 pb-10 lg:pt-20 lg:pb-14 scroll-mt-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left: Dark Editorial Concierge Contact Card */}
          <div className="lg:col-span-5 rounded-[28px] bg-[#1C1B19] text-white p-8 sm:p-10 lg:p-12 flex flex-col justify-between space-y-10">
            <div className="space-y-8">
              <div>
                <p className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-white/50">
                  Direct Desk
                </p>
                <h2 className="mt-2 font-editorial text-[36px] sm:text-[42px] font-normal leading-tight text-white">
                  Speak with our team
                </h2>
              </div>

              <div className="divide-y divide-white/12 border-t border-b border-white/12">
                {/* Phone */}
                <div className="py-5 flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/[0.08] text-white">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.12em] text-white/50">
                      Telephone
                    </p>
                    <a
                      href={SITE.phoneHref}
                      className="mt-0.5 block text-[19px] font-medium text-white hover:opacity-80 transition-opacity"
                    >
                      {SITE.phone}
                    </a>
                    <p className="mt-0.5 text-[12px] text-white/50">
                      Factory signage: {SITE.secondaryPhoneNote}
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="py-5 flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/[0.08] text-white">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-[0.12em] text-white/50">
                      Official Email
                    </p>
                    <a
                      href={SITE.emailHref}
                      className="mt-0.5 block text-[16.5px] font-medium text-white hover:opacity-80 transition-opacity break-all"
                    >
                      {SITE.email}
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="py-5 flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/[0.08] text-white">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div className="flex-1 space-y-1">
                    <p className="text-[11px] uppercase tracking-[0.12em] text-white/50 mb-1.5">
                      Working Hours
                    </p>
                    {SITE.workingHours.map((w) => (
                      <div key={w.day} className="flex justify-between gap-3 text-[13px]">
                        <span className="text-white/65">{w.day}</span>
                        <span className="text-white font-medium">{w.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Address */}
                <div className="py-5 flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/[0.08] text-white">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.12em] text-white/50">
                      Office &amp; Manufacturing Unit
                    </p>
                    <p className="mt-0.5 text-[14.5px] font-medium text-white">
                      {SITE.addressShort}
                    </p>
                    <p className="mt-1 text-[13px] leading-relaxed text-white/60">
                      {SITE.addressFull}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Instant Actions */}
            <div className="flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-[13px] font-medium text-[#141414] hover:bg-[#EAEAE7] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Enquiry</span>
              </a>
              <a
                href={SITE.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-[13px] font-medium text-white hover:bg-white/10 transition-colors"
              >
                <Navigation className="h-4 w-4" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          {/* Right: Soft-Stone Framed Quotation Form */}
          <div className="lg:col-span-7 rounded-[28px] bg-[#F5F5F3] p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
            <div className="mb-7 space-y-2">
              <p className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#7A7E84]">
                Formal Quotation
              </p>
              <h2 className="text-[clamp(1.85rem,3vw,2.5rem)] font-normal leading-[1.12] tracking-[-0.025em] text-[#141414]">
                Send your <span className="font-editorial">requirement</span>
              </h2>
              <p className="text-[14px] text-[#5F6368]">
                Include product specs, quantities, site location, or attach your BOQ / drawings.
              </p>
            </div>
            <EnquiryForm />
          </div>
        </div>
      </section>

      {/* Dedicated Full-Width Map + Directions Showcase Band */}
      <section className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 py-8 lg:py-12">
        <div className="overflow-hidden rounded-[28px] border border-black/[0.08] bg-white grid grid-cols-1 lg:grid-cols-12">
          {/* Interactive Embedded Google Map */}
          <div className="lg:col-span-8 min-h-[380px] lg:min-h-[460px] bg-[#F5F5F3]">
            <iframe
              src={SITE.mapsEmbedUrl}
              title="Aahil Products Company Private Limited Location Map"
              width="100%"
              height="100%"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="border-0 w-full h-full min-h-[380px] lg:min-h-[460px]"
              allowFullScreen
            />
          </div>

          {/* Visit & Directions Panel */}
          <div className="lg:col-span-4 p-8 sm:p-10 flex flex-col justify-between space-y-8 bg-white">
            <div className="space-y-4">
              <p className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#7A7E84]">
                Visit Our Facility
              </p>
              <h2 className="text-[28px] font-normal leading-[1.15] tracking-[-0.02em] text-[#141414]">
                Find us in <span className="font-editorial">Raigad</span>
              </h2>
              <p className="text-[14px] leading-[1.7] text-[#5F6368]">
                {SITE.addressFull}
              </p>

              <div className="pt-3 border-t border-black/[0.08] space-y-2 text-[13px]">
                <div className="flex justify-between gap-2">
                  <span className="text-[#7A7E84]">Coordinates</span>
                  <span className="font-medium text-[#141414]">{SITE.coordinates}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#7A7E84]">GSTIN</span>
                  <span className="font-medium text-[#141414]">{SITE.gst}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#7A7E84]">Certification</span>
                  <span className="font-medium text-[#141414]">{SITE.isoCertification}</span>
                </div>
              </div>
            </div>

            {/* Dual Map Action Buttons: Get Directions + Open in Maps */}
            <div className="space-y-3">
              <a
                href={SITE.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#141414] px-6 py-3.5 text-[13.5px] font-medium text-white hover:bg-[#333538] transition-colors"
              >
                <Navigation className="h-4 w-4" />
                <span>Get Directions</span>
              </a>

              <a
                href={SITE.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full border border-black/15 bg-white px-6 py-3.5 text-[13.5px] font-medium text-[#141414] hover:border-black/40 transition-colors"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Open in Maps</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Clean 3-Column Quick Support Strip */}
      <section className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 pt-4 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              title: "Browse products",
              desc: "Compare 16 manufactured product lines and turnkey stabilization services.",
              href: "/products",
              cta: "View Products",
            },
            {
              title: "3D Space & Drawings",
              desc: "Explore 15 interactive 3D CAD models plus ISO, GST, IEC, and MSME certificates.",
              href: "/downloads",
              cta: "Open 3D Space",
            },
            {
              title: "Factory & projects",
              desc: "Explore our Raigad manufacturing machinery and completed field installations.",
              href: "/gallery?tab=plant",
              cta: "View Gallery",
            },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group editorial-card editorial-card-hover p-7 flex flex-col justify-between gap-5"
            >
              <div>
                <h3 className="font-editorial text-[24px] text-[#141414] leading-tight">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#5F6368]">
                  {item.desc}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#141414]">
                <span>{item.cta}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
