"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  FileText,
  Menu,
  Search,
  X,
} from "lucide-react";
import { SITE } from "@/data/site";
import {
  PRODUCT_CATEGORIES,
  PRODUCTS,
  getProductsByCategory,
} from "@/data/products";
import { ALL_DOCUMENTS } from "@/data/documents";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products", hasMega: true },
  { label: "3D Space", href: "/downloads" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCatOpen, setMobileCatOpen] = useState<string | null>("security-fencing");
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setSearchOpen(false);
        setMobileOpen(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    return {
      matchedProducts: PRODUCTS.filter(
        (p) =>
          !q ||
          p.name.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q)
      ).slice(0, q ? 8 : 5),
      matchedDocs: ALL_DOCUMENTS.filter(
        (d) => !q || d.title.toLowerCase().includes(q) || d.category.toLowerCase().includes(q)
      ).slice(0, q ? 6 : 3),
    };
  }, [query]);

  // Signature floating Apple-style frosted glass capsules over full-bleed heroes before scroll
  const hasHeroPage =
    pathname === "/" ||
    pathname === "/about" ||
    pathname === "/products" ||
    pathname.startsWith("/products/") ||
    pathname === "/downloads" ||
    pathname === "/gallery" ||
    pathname === "/contact";
  const showNotchMode = hasHeroPage && !scrolled;

  const glassTab =
    "rounded-b-[22px] bg-white/68 backdrop-blur-xl backdrop-saturate-[1.85] border-x border-b border-white/70 shadow-[0_10px_30px_rgba(0,0,0,0.14),0_-1px_0_rgba(255,255,255,0.4)_inset]";

  return (
    <>
      <header
        onMouseLeave={() => setMegaOpen(false)}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          showNotchMode
            ? "bg-transparent pointer-events-none pt-0"
            : "bg-white/78 backdrop-blur-xl backdrop-saturate-[1.7] border-b border-black/[0.06] shadow-[0_6px_24px_rgba(0,0,0,0.04)]"
        }`}
      >
        <div
          className={`mx-auto flex max-w-[1320px] justify-between px-5 sm:px-8 lg:px-10 ${
            showNotchMode ? "items-start" : "h-[66px] items-center"
          }`}
        >
          {/* Left Logo Tab — exact previous notched shape with Apple frosted glass */}
          <div
            className={`pointer-events-auto flex items-center justify-center transition-all duration-300 ${
              showNotchMode ? `${glassTab} h-[54px] px-5` : "h-[44px]"
            }`}
          >
            <Link href="/" className="flex items-center justify-center shrink-0">
              <div className="relative h-8 w-[96px] sm:h-9 sm:w-[106px]">
                <Image
                  src={SITE.logo}
                  alt="Aahil Fence & Gabion"
                  fill
                  priority
                  sizes="120px"
                  className="object-contain object-center"
                />
              </div>
            </Link>
          </div>

          {/* Center Navigation Tab — exact previous notched shape with Apple frosted glass */}
          <nav
            aria-label="Primary Navigation"
            className={`pointer-events-auto hidden lg:flex items-center gap-7 transition-all duration-300 ${
              showNotchMode ? `${glassTab} h-[54px] px-9` : "h-[44px]"
            }`}
          >
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

              if (item.hasMega) {
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => setMegaOpen(true)}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMegaOpen(false)}
                      className={`group relative inline-flex items-center gap-1 py-1 text-[13.5px] font-medium transition-all duration-200 hover:-translate-y-[1px] ${
                        active || megaOpen
                          ? "text-[#111214]"
                          : showNotchMode
                          ? "text-[#26292E] hover:text-[#111214]"
                          : "text-[#5C6066] hover:text-[#141414]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown className={`h-3 w-3 transition-transform duration-200 ${megaOpen ? "rotate-180" : ""}`} />
                      <span
                        className={`pointer-events-none absolute -bottom-1 left-0 right-0 h-[1.5px] origin-left bg-[#141414] transition-transform duration-300 ease-out ${
                          active || megaOpen ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </Link>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onMouseEnter={() => setMegaOpen(false)}
                  className={`group relative inline-flex items-center py-1 text-[13.5px] font-medium transition-all duration-200 hover:-translate-y-[1px] ${
                    active
                      ? "text-[#111214]"
                      : showNotchMode
                      ? "text-[#26292E] hover:text-[#111214]"
                      : "text-[#5C6066] hover:text-[#141414]"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`pointer-events-none absolute -bottom-1 left-0 right-0 h-[1.5px] origin-left bg-[#141414] transition-transform duration-300 ease-out ${
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right Action Tab — exact previous notched shape, balanced Search + Get Quote */}
          <div
            className={`pointer-events-auto flex items-center gap-2 transition-all duration-300 ${
              showNotchMode ? `${glassTab} h-[54px] px-2.5` : "h-[44px]"
            }`}
          >
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products and drawings"
              title="Search (Ctrl+K)"
              className={`flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full transition-all duration-200 cursor-pointer ${
                showNotchMode
                  ? "bg-white/65 border border-black/[0.06] text-[#141414] hover:bg-white hover:shadow-sm"
                  : "bg-[#F5F5F3] border border-black/[0.05] text-[#141414] hover:bg-[#EAEAE6]"
              }`}
            >
              <Search className="h-[15px] w-[15px]" strokeWidth={2} />
            </button>

            <span
              aria-hidden="true"
              className="hidden sm:block h-5 w-[1px] bg-black/[0.1]"
            />

            <Link
              href="/contact#enquiry"
              className="group hidden sm:inline-flex h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#141414] px-4.5 text-[12.5px] font-medium text-white shadow-[0_2px_10px_rgba(0,0,0,0.16)] hover:bg-[#2B2D30] transition-all duration-200 whitespace-nowrap"
            >
              <span>Get Quote</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="flex lg:hidden h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-[#141414] text-white cursor-pointer"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Solid White Floating Mega Menu Box (no glass background) */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="hidden lg:block pointer-events-auto px-8 pb-5 pt-2"
            >
              <div className="mx-auto max-w-[1220px] rounded-[22px] border border-black/[0.1] bg-white p-8 shadow-[0_24px_60px_rgba(0,0,0,0.12)]">
                <div className="grid grid-cols-4 gap-8">
                  {PRODUCT_CATEGORIES.map((cat) => (
                    <div key={cat.slug} className="space-y-3">
                      <Link
                        href={`/products/${cat.slug}`}
                        onClick={() => setMegaOpen(false)}
                        className="group flex items-center justify-between border-b border-black/[0.08] pb-2"
                      >
                        <h3 className="font-editorial text-[22px] font-normal text-[#141414] group-hover:opacity-70 transition-opacity leading-none">
                          {cat.name}
                        </h3>
                        <ArrowUpRight className="h-4 w-4 text-[#7A7E84]" />
                      </Link>
                      <ul className="space-y-1">
                        {getProductsByCategory(cat.slug).map((p) => (
                          <li key={p.slug}>
                            <Link
                              href={`/products/${p.slug}`}
                              onClick={() => setMegaOpen(false)}
                              className="block py-1 text-[13px] text-[#5C6066] hover:text-[#141414] transition-colors"
                            >
                              {p.shortName}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-black/[0.06] pt-4 text-[12.5px] text-[#6B6E73]">
                  <span>ISO 9001:2015 Certified · Khalapur, Raigad</span>
                  <Link
                    href="/products"
                    onClick={() => setMegaOpen(false)}
                    className="font-medium text-[#141414] hover:underline underline-offset-4"
                  >
                    Browse all products →
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-[60] lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-black/45"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.24 }}
              className="absolute right-0 top-0 bottom-0 flex w-full max-w-[380px] flex-col bg-white text-[#141414] shadow-2xl"
            >
              <div className="flex h-[68px] items-center justify-between border-b border-black/[0.07] px-6">
                <div className="relative h-9 w-[124px]">
                  <Image src={SITE.logo} alt="Aahil Fence & Gabion" fill sizes="130px" className="object-contain object-center" />
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-black/15 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-6 py-5">
                <nav className="divide-y divide-black/[0.06]">
                  <Link href="/" className="block py-3.5 text-[16px] font-medium">Home</Link>
                  <Link href="/about" className="block py-3.5 text-[16px] font-medium">About</Link>
                  <div className="py-3.5">
                    <Link href="/products" className="text-[16px] font-medium">Products</Link>
                    <div className="mt-3 space-y-2">
                      {PRODUCT_CATEGORIES.map((cat) => {
                        const open = mobileCatOpen === cat.slug;
                        return (
                          <div key={cat.slug} className="rounded-2xl bg-[#F5F5F3] px-4 py-2.5">
                            <button
                              type="button"
                              onClick={() => setMobileCatOpen(open ? null : cat.slug)}
                              className="flex w-full items-center justify-between text-left text-[13.5px] font-medium cursor-pointer"
                            >
                              <span>{cat.name}</span>
                              <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
                            </button>
                            {open && (
                              <ul className="mt-2 space-y-1 border-t border-black/[0.07] pt-2">
                                <li>
                                  <Link href={`/products/${cat.slug}`} className="block py-1 text-[12.5px] font-medium text-[#141414]">
                                    All {cat.name} →
                                  </Link>
                                </li>
                                {getProductsByCategory(cat.slug).map((p) => (
                                  <li key={p.slug}>
                                    <Link href={`/products/${p.slug}`} className="block py-1 text-[13px] text-[#5C6066]">
                                      {p.shortName}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  <Link href="/downloads" className="block py-3.5 text-[16px] font-medium">3D Space</Link>
                  <Link href="/gallery" className="block py-3.5 text-[16px] font-medium">Gallery</Link>
                  <Link href="/contact" className="block py-3.5 text-[16px] font-medium">Contact</Link>
                </nav>
              </div>
              <div className="border-t border-black/[0.07] p-6">
                <Link href="/contact#enquiry" className="flex w-full items-center justify-center rounded-full bg-[#141414] py-3.5 text-sm font-medium text-white">
                  Request a Quote
                </Link>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Search Modal */}
      <AnimatePresence>
        {searchOpen && (
          <div className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-[12vh]">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSearchOpen(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.15 }}
              className="relative w-full max-w-[620px] overflow-hidden rounded-[22px] bg-white shadow-2xl border border-black/[0.08]"
            >
              <div className="flex items-center gap-3 border-b border-black/[0.07] px-5 py-4">
                <Search className="h-4.5 w-4.5 text-[#7A7E84]" />
                <input
                  autoFocus
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products, gabions, drawings..."
                  className="flex-1 bg-transparent text-[15px] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="rounded-full border border-black/15 px-2.5 py-1 text-[11px] text-[#5C6066] cursor-pointer"
                >
                  ESC
                </button>
              </div>
              <div className="max-h-[60vh] overflow-y-auto p-5 space-y-5">
                <div>
                  <p className="mb-2 text-[11px] font-medium uppercase tracking-wider text-[#7A7E84]">Products</p>
                  <div className="divide-y divide-black/[0.05]">
                    {searchResults.matchedProducts.map((p) => (
                      <Link key={p.slug} href={`/products/${p.slug}`} onClick={() => setSearchOpen(false)} className="flex items-center justify-between py-2.5 hover:opacity-70">
                        <div>
                          <div className="text-[14px] font-medium">{p.name}</div>
                          <div className="text-[12px] text-[#7A7E84]">{p.categoryName}</div>
                        </div>
                        <ArrowUpRight className="h-4 w-4 text-[#7A7E84]" />
                      </Link>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="mb-2 text-[11px] font-medium uppercase tracking-wider text-[#7A7E84]">Documents</p>
                  <div className="divide-y divide-black/[0.05]">
                    {searchResults.matchedDocs.map((d) => (
                      <Link key={d.id} href={d.category === "drawings" ? "/downloads?tab=drawings" : "/downloads?tab=certificates"} onClick={() => setSearchOpen(false)} className="flex items-center justify-between py-2.5 hover:opacity-70">
                        <div className="flex items-center gap-3">
                          <FileText className="h-4 w-4 text-[#141414]" />
                          <span className="text-[14px] font-medium">{d.title}</span>
                        </div>
                        <ArrowUpRight className="h-4 w-4 text-[#7A7E84]" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
