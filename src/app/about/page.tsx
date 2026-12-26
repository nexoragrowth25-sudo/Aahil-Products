import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { AwardsShowcaseDetailed } from "@/components/AwardsShowcaseDetailed";
import { PlantMachinerySlider } from "@/components/PlantMachinerySlider";
import { DIRECTORS, RND_HIGHLIGHTS, SITE, WORKING_PROCESS } from "@/data/site";
import { CERTIFICATES } from "@/data/documents";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Founded in 2013 in Raigad, Maharashtra, Aahil Products Co. Pvt. Ltd. (Aahil Fence & Gabion) is an ISO 9001:2015 certified manufacturer of security fencing, gabions, and stabilization systems.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      <PageHeader
        index="01"
        eyebrow="About Aahil Products Co. Pvt. Ltd."
        title="Engineered security & stabilization"
        subtitle="ISO 9001:2015 certified manufacturer, exporter, trader, and service provider of security fences, double-twisted gabion boxes, landslide mitigation systems, and fabrication products since 2013."
        breadcrumbs={[{ label: "About Us" }]}
        heroImage="/assets/hero/hero-about-main.jpg"
        heroImageAlt="Modern wire mesh manufacturing facility featuring scaffolding, welded mesh lines, wire coils, security fencing, and gabion baskets"
      />

      {/* Editorial Statement + Facility Photo */}
      <section className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-normal leading-[1.2] tracking-[-0.025em] text-[#141414]">
              Manufacturing excellence from{" "}
              <span className="font-editorial">Raigad, Maharashtra</span>
            </h2>
            <p className="text-[15px] leading-[1.78] text-[#42454A]">{SITE.aboutSummary}</p>
            <p className="text-[14.5px] leading-[1.78] text-[#5F6368]">{SITE.aboutExtended}</p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-black/[0.08]">
              {[
                [SITE.established, "Incepted"],
                ["ISO 9001", "2015 Certified"],
                ["13", "Plant Units"],
                ["GST", "Registered"],
              ].map(([val, lbl]) => (
                <div key={lbl}>
                  <div className="font-editorial text-3xl text-[#141414] leading-none">{val}</div>
                  <div className="mt-2 text-[12px] text-[#7A7E84]">{lbl}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] bg-[#F5F5F3]">
              <Image
                src="/assets/plant/pmac-1-branded.png"
                alt="Aahil Products Co. Pvt. Ltd. factory gate displaying the Aahil Fence & Gabion banner at Khalapur, Raigad"
                fill
                quality={90}
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="rounded-[20px] bg-[#F5F5F3] p-5 text-[13px] space-y-1.5">
              <p className="font-medium text-[#141414]">{SITE.fullLegalName}</p>
              <p className="text-[#5F6368]">{SITE.addressFull}</p>
              <p className="text-[12px] text-[#7A7E84]">GST No.: {SITE.gst}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision / Mission / Goals Banner with Subtle Background Image */}
      <section className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 py-6">
        <div className="relative overflow-hidden rounded-[28px] bg-[#181715] text-white p-8 sm:p-12 lg:p-14 border border-black/10">
          <Image
            src="/assets/hero/hero-home-pro.jpg"
            alt=""
            aria-hidden="true"
            fill
            loading="lazy"
            quality={90}
            sizes="(max-width: 1320px) 100vw, 1320px"
            className="pointer-events-none object-cover object-center opacity-[0.42]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#141312]/88 via-[#141312]/74 to-[#141312]/88"
          />

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-10 md:divide-x md:divide-white/20">
            {[
              { title: "Vision", text: SITE.vision },
              { title: "Mission", text: SITE.mission },
              { title: "Goals", text: SITE.goals },
            ].map((item, idx) => (
              <div key={item.title} className={idx > 0 ? "md:pl-10" : ""}>
                <h3 className="font-editorial text-3xl text-white">{item.title}</h3>
                <p className="mt-4 text-[14px] leading-[1.72] text-white/85 font-light">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership — Both Directors inside Distinct Bordered Frame */}
      <section id="leadership" className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 py-14 lg:py-16 scroll-mt-24">
        <div className="rounded-[28px] border border-black/[0.12] bg-[#F5F5F3]/70 p-6 sm:p-9 lg:p-12 shadow-[0_8px_28px_rgba(0,0,0,0.03)]">
          <div className="space-y-3 max-w-2xl mb-9 pb-7 border-b border-black/[0.08]">
            <p className="text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#7A7E84]">
              Leadership
            </p>
            <h2 className="text-[clamp(1.85rem,3vw,2.5rem)] font-normal tracking-[-0.025em] text-[#141414]">
              Meet our <span className="font-editorial">directors</span>
            </h2>
            <p className="text-[15px] leading-[1.75] text-[#5F6368]">
              As husband-and-wife Directors, Mr. Ashapak Sayed Logade and Mrs. Mehrunnisa Ashapak
              Logade jointly steer {SITE.legalName}, combining manufacturing expertise with strong
              quality governance and customer-first execution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
            {DIRECTORS.map((director) => (
              <div
                key={director.name}
                className="group overflow-hidden rounded-[22px] border border-black/[0.14] bg-white shadow-[0_6px_22px_rgba(0,0,0,0.04)] grid grid-cols-1 sm:grid-cols-12 items-stretch"
              >
                <div className="relative sm:col-span-5 aspect-[4/5] sm:aspect-auto min-h-[270px] bg-[#E5E5E2] overflow-hidden sm:border-r sm:border-black/[0.08]">
                  <Image
                    src={director.image}
                    alt={`${director.name}, ${director.role} of ${SITE.legalName}`}
                    fill
                    quality={90}
                    sizes="(max-width: 640px) 100vw, 280px"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-104"
                  />
                </div>
                <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-center space-y-3">
                  <span className="inline-flex w-fit rounded-full bg-[#F5F5F3] px-3 py-1 text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#5F6368] border border-black/[0.08]">
                    {director.role}
                  </span>
                  <h3 className="font-editorial text-[28px] leading-[1.12] text-[#141414]">
                    {director.name}
                  </h3>
                  <p className="text-[13.5px] leading-[1.7] text-[#5F6368]">
                    {director.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Awards & Recognition Gallery */}
      <AwardsShowcaseDetailed />

      {/* Plant & Machinery — Auto + Manual Single-Line Slider */}
      <PlantMachinerySlider />

      {/* R&D Lab */}
      <section id="rnd" className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 py-14">
        <div className="rounded-[28px] bg-[#F5F5F3] p-7 sm:p-11 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 relative aspect-[4/3] overflow-hidden rounded-[20px] bg-[#1D1B19]">
            <Image src="/assets/hero/rnd.jpg" alt="Aahil Products R&D Lab" fill sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover" />
          </div>
          <div className="lg:col-span-7 space-y-5">
            <p className="text-[12.5px] font-medium text-[#7A7E84]">Research &amp; Development</p>
            <h2 className="text-3xl font-normal tracking-[-0.02em] text-[#141414]">
              Our <span className="font-editorial">R&amp;D Lab</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {RND_HIGHLIGHTS.map((r) => (
                <div key={r.title} className="rounded-[16px] bg-white p-4">
                  <h3 className="text-[14.5px] font-medium text-[#141414]">{r.title}</h3>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-[#5F6368]">{r.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Working Process — Sleek Vertical Step Timeline Layout */}
      <section className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 py-14 lg:py-16 border-t border-black/[0.07]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Summary & Certifications */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <div className="space-y-2.5">
              <p className="text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#7A7E84]">
                Workflow
              </p>
              <h2 className="text-[clamp(1.85rem,3vw,2.45rem)] font-normal leading-[1.12] tracking-[-0.025em] text-[#141414]">
                Standard working{" "}
                <span className="font-editorial">process</span>
              </h2>
              <p className="text-[14px] leading-[1.68] text-[#5F6368]">
                Six structured stages from initial specification review through ISO-aligned
                inspection and on-schedule dispatch.
              </p>
            </div>

            <div className="rounded-[20px] bg-[#F5F5F3] border border-black/[0.07] p-5 space-y-3">
              <p className="text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#7A7E84]">
                Certified Compliance
              </p>
              <div className="space-y-2">
                {CERTIFICATES.slice(0, 4).map((c) => (
                  <div key={c.id} className="flex items-center gap-2 text-[12.5px] font-medium text-[#141414]">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#141414] shrink-0" />
                    <span className="truncate">{c.title}</span>
                  </div>
                ))}
              </div>
              <Link
                href="/downloads?tab=certificates"
                className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#141414] px-5 py-2.5 text-[12.5px] font-medium text-white hover:bg-[#2F3134] transition-colors"
              >
                <span>View Certificates</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Vertical Timeline Spine */}
          <div className="lg:col-span-8 relative">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute left-[23px] top-6 bottom-6 w-[1px] bg-gradient-to-b from-black/20 via-black/15 to-transparent"
            />
            <div className="space-y-4">
              {WORKING_PROCESS.map((w) => (
                <div
                  key={w.step}
                  className="group relative flex items-start gap-4 sm:gap-6"
                >
                  <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-black/[0.14] bg-white font-editorial text-[20px] leading-none text-[#141414] shadow-xs transition-colors group-hover:bg-[#141414] group-hover:text-white group-hover:border-[#141414]">
                    {w.step}
                  </span>
                  <div className="flex-1 rounded-[18px] border border-black/[0.08] bg-white px-5 py-4 sm:px-6 sm:py-5 transition-all group-hover:border-black/18 group-hover:shadow-[0_10px_26px_rgba(0,0,0,0.05)]">
                    <h3 className="text-[16px] font-medium tracking-[-0.01em] text-[#141414]">
                      {w.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-[1.66] text-[#5F6368]">
                      {w.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
