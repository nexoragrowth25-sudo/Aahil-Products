import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  breadcrumbs: BreadcrumbItem[];
  heroImage?: string;
  heroImageAlt?: string;
}

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  breadcrumbs,
  heroImage = "/assets/hero/hero_bg_1_4.jpg",
  heroImageAlt,
}: PageHeaderProps) {
  const words = title.trim().split(" ");
  const hasMultiple = words.length > 1;
  const lead = hasMultiple ? words.slice(0, -1).join(" ") : title;
  const tail = hasMultiple ? words[words.length - 1] : "";

  return (
    <section className="relative w-full h-[54svh] min-h-[380px] max-h-[500px] overflow-hidden bg-[#1D242B] flex flex-col justify-end">
      {/* Full-bleed relevant hero photo */}
      <Image
        src={heroImage}
        alt={heroImageAlt || title}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Atmospheric scrim preserving photo clarity while keeping white typography crisp */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0F1B26]/78 via-[#0F1B26]/42 to-[#0F1B26]/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/20" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-6 sm:px-11 lg:px-14 pb-10 sm:pb-12 pt-24">
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex flex-wrap items-center gap-1.5 text-[12px] text-white/75"
        >
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          {breadcrumbs.map((bc) => (
            <span key={bc.label} className="inline-flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5 text-white/45" />
              {bc.href ? (
                <Link href={bc.href} className="hover:text-white transition-colors">
                  {bc.label}
                </Link>
              ) : (
                <span className="text-white font-medium">{bc.label}</span>
              )}
            </span>
          ))}
        </nav>

        <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-white/75 mb-2.5">
          {eyebrow}
        </p>

        <h1 className="text-white leading-[1.04] tracking-[-0.03em] max-w-4xl">
          <span className="text-[clamp(2rem,4.3vw,3.5rem)] font-normal">
            {lead}
          </span>
          {tail && (
            <>
              {" "}
              <span className="font-editorial text-[clamp(2.25rem,4.8vw,3.9rem)] font-normal">
                {tail}
              </span>
            </>
          )}
        </h1>

        {subtitle && (
          <p className="mt-3.5 max-w-2xl text-[14px] sm:text-[15px] leading-[1.65] text-white/85 font-light line-clamp-2 sm:line-clamp-none">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
