import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { SITE, buildWhatsAppUrl } from "@/data/site";
import { PRODUCT_CATEGORIES } from "@/data/products";

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-white" aria-hidden="true">
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.24-1.46 1.5-1.46h1.6V4.46A21 21 0 0 0 14.3 4.3c-2.3 0-3.8 1.4-3.8 3.96v2.24H8v3h2.5V21h3Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-white" strokeWidth="1.9" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1.1" className="fill-white stroke-none" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-white" aria-hidden="true">
      <path d="M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.82.42A2.5 2.5 0 0 0 2.42 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .42 4.81 2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77A26 26 0 0 0 22 12a26 26 0 0 0-.42-4.81ZM10 15V9l5.2 3L10 15Z" />
    </svg>
  );
}

const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: SITE.social.facebook,
    icon: FacebookIcon,
    bg: "bg-[#1877F2] hover:shadow-[0_6px_18px_rgba(24,119,242,0.5)]",
  },
  {
    name: "Instagram",
    href: SITE.social.instagram,
    icon: InstagramIcon,
    bg: "bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] hover:shadow-[0_6px_18px_rgba(221,42,123,0.48)]",
  },
  {
    name: "YouTube",
    href: SITE.social.youtube,
    icon: YouTubeIcon,
    bg: "bg-[#FF0000] hover:shadow-[0_6px_18px_rgba(255,0,0,0.48)]",
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#141312] text-white">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 pt-10 pb-6">
        {/* Compact Top Brand + Action Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pb-7 border-b border-white/10">
          <div className="flex items-center gap-4">
            <div className="inline-flex items-center rounded-xl bg-white px-3 py-1.5 shrink-0">
              <div className="relative h-7 w-[92px]">
                <Image
                  src={SITE.logo}
                  alt="Aahil Fence & Gabion"
                  fill
                  sizes="110px"
                  className="object-contain object-center"
                />
              </div>
            </div>
            <p className="hidden md:block text-[13.5px] text-white/75 font-light">
              Engineered for <span className="font-editorial text-[17px] text-white">strength</span>,
              built for lasting <span className="font-editorial text-[17px] text-white">protection</span>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/contact#enquiry"
              className="group inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 text-[12.5px] font-medium text-[#141414] hover:bg-[#EAEAE7] transition-colors"
            >
              <span>Request a Quote</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full border border-white/25 px-5 py-2 text-[12.5px] font-medium text-white hover:bg-white/10 transition-colors"
            >
              WhatsApp Enquiry
            </a>
          </div>
        </div>

        {/* Compact 4-Column Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-7 py-7 border-b border-white/10">
          {/* Brand Summary + Social */}
          <div className="lg:col-span-4 space-y-4">
            <p className="text-[12.5px] leading-[1.65] text-white/65 max-w-xs font-light">
              {SITE.fullLegalName} ({SITE.brandName}) — {SITE.isoCertification} certified
              manufacturer of gabion systems, security fencing, and fabrication steelwork since{" "}
              {SITE.established}.
            </p>
            <div className="flex items-center gap-2">
              {SOCIAL_LINKS.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    title={s.name}
                    className={`flex h-9 w-9 items-center justify-center rounded-full text-white transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 ${s.bg}`}
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Product Divisions */}
          <div className="lg:col-span-3 space-y-2.5">
            <p className="text-[10.5px] font-medium uppercase tracking-[0.14em] text-white/45">
              Product Divisions
            </p>
            <ul className="space-y-1.5 text-[12.5px] text-white/75">
              {PRODUCT_CATEGORIES.map((c) => (
                <li key={c.slug}>
                  <Link href={`/products/${c.slug}`} className="hover:text-white transition-colors">
                    {c.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/products" className="text-white hover:underline underline-offset-4">
                  All Products →
                </Link>
              </li>
            </ul>
          </div>

          {/* Explore Links */}
          <div className="lg:col-span-2 space-y-2.5">
            <p className="text-[10.5px] font-medium uppercase tracking-[0.14em] text-white/45">
              Explore
            </p>
            <ul className="space-y-1.5 text-[12.5px] text-white/75">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/downloads" className="hover:text-white transition-colors">3D Space</Link></li>
              <li><Link href="/gallery?tab=projects" className="hover:text-white transition-colors">Projects</Link></li>
              <li><Link href="/gallery?tab=plant" className="hover:text-white transition-colors">Plant &amp; Machinery</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="lg:col-span-3 space-y-2.5">
            <p className="text-[10.5px] font-medium uppercase tracking-[0.14em] text-white/45">
              Manufacturing Unit
            </p>
            <div className="space-y-2 text-[12.5px] text-white/70">
              <div className="flex items-start gap-2">
                <MapPin className="h-3.5 w-3.5 text-white/50 mt-0.5 shrink-0" />
                <span className="leading-snug">{SITE.addressFull}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-white/50 shrink-0" />
                <a href={SITE.phoneHref} className="text-white hover:opacity-80">{SITE.phone}</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-white/50 shrink-0" />
                <a href={SITE.emailHref} className="hover:text-white break-all">{SITE.email}</a>
              </div>
              <div className="flex items-center gap-2 text-[11.5px] text-white/55">
                <Clock className="h-3.5 w-3.5 shrink-0" />
                <span>Mon–Fri 8–6 · Sat 9–5</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-5 text-[11.5px] text-white/45">
          <p>© {year} {SITE.fullLegalName}. All rights reserved.</p>
          <p className="tracking-wide">
            {SITE.isoCertification} · GST: {SITE.gst}
          </p>
        </div>
      </div>
    </footer>
  );
}
