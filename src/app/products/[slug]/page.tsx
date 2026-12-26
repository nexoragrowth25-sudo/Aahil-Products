import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowUpRight,
  CheckCircle2,
  Download,
  FileText,
  ImageOff,
  MessageCircle,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ProductImageGallery } from "@/components/ProductImageGallery";
import { EnquiryForm } from "@/components/EnquiryForm";
import {
  PRODUCT_CATEGORIES,
  PRODUCTS,
  getCategoryBySlug,
  getProductBySlug,
  getProductsByCategory,
} from "@/data/products";
import { ENGINEERING_DRAWINGS } from "@/data/documents";
import { SITE, buildWhatsAppUrl } from "@/data/site";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return [
    ...PRODUCT_CATEGORIES.map((c) => ({ slug: c.slug })),
    ...PRODUCTS.map((p) => ({ slug: p.slug })),
  ];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const cat = getCategoryBySlug(slug);
  if (cat) {
    return {
      title: cat.name,
      description: `${cat.description} Manufactured by ${SITE.legalName} (${SITE.brandName}).`,
      alternates: { canonical: `/products/${cat.slug}` },
      openGraph: { title: `${cat.name} | ${SITE.brandName}`, description: cat.description, images: [{ url: cat.image }] },
    };
  }
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: product.name,
    description: product.tagline,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: `${product.name} | ${SITE.brandName}`,
      description: product.tagline,
      ...(product.images[0] ? { images: [{ url: product.images[0] }] } : {}),
    },
  };
}

export default async function ProductOrCategoryPage({ params }: PageProps) {
  const { slug } = await params;

  const category = getCategoryBySlug(slug);
  if (category) {
    const items = getProductsByCategory(category.slug);
    return (
      <div className="bg-white">
        <PageHeader
          index={category.index}
          eyebrow="Product Division"
          title={category.name}
          subtitle={category.description}
          breadcrumbs={[{ label: "Products", href: "/products" }, { label: category.name }]}
          heroImage={
            category.slug === "security-fencing"
              ? "/assets/hero/hero-security-pro.jpg"
              : category.slug === "gabion-mesh-products"
              ? "/assets/hero/hero-home-pro.jpg"
              : category.slug === "fabrication-products"
              ? "/assets/hero/hero-fabrication-pro.jpg"
              : "/assets/hero/hero-roofing-pro.jpg"
          }
          heroImageAlt={`${category.name} manufactured by Aahil Fence & Gabion`}
        />
        <section className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((p) => (
              <Link key={p.slug} href={`/products/${p.slug}`} className="group editorial-card editorial-card-hover overflow-hidden flex flex-col">
                <div className="relative aspect-[16/11] bg-[#F5F5F3] overflow-hidden">
                  {p.images[0] ? (
                    <Image src={p.images[0]} alt={p.name} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center text-[#90949A] gap-1.5">
                      <ImageOff className="h-7 w-7" />
                      <span className="text-[11px]">Photo on enquiry</span>
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h2 className="text-[20px] font-medium text-[#141414]">{p.name}</h2>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-[#5F6368]">{p.tagline}</p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-black/[0.06] flex items-center justify-between text-[12.5px] font-medium">
                    <span>View specifications</span>
                    <ArrowUpRight className="h-4 w-4 text-[#7A7E84]" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    );
  }

  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = product.relatedSlugs.map((rs) => getProductBySlug(rs)).filter((p): p is NonNullable<typeof p> => Boolean(p));
  const linkedDrawings = ENGINEERING_DRAWINGS.filter((d) => d.relatedProductSlugs?.includes(product.slug));

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description.join(" "),
    category: product.categoryName,
    brand: { "@type": "Brand", name: SITE.brandName },
    manufacturer: { "@type": "Organization", name: SITE.fullLegalName },
    ...(product.images[0] ? { image: `${SITE.siteUrl}${product.images[0]}` } : {}),
  };

  return (
    <div className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />

      <PageHeader
        index="01"
        eyebrow={product.categoryName}
        title={product.name}
        subtitle={product.tagline}
        breadcrumbs={[
          { label: "Products", href: "/products" },
          { label: product.categoryName, href: `/products/${product.categorySlug}` },
          { label: product.shortName },
        ]}
        heroImage={
          product.categorySlug === "security-fencing"
            ? "/assets/hero/hero-security-pro.jpg"
            : product.categorySlug === "gabion-mesh-products"
            ? "/assets/hero/hero-home-pro.jpg"
            : product.categorySlug === "fabrication-products"
            ? "/assets/hero/hero-fabrication-pro.jpg"
            : "/assets/hero/hero-roofing-pro.jpg"
        }
        heroImageAlt={product.name}
      />

      {/* Main Split */}
      <section className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 py-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-6">
          <ProductImageGallery images={product.images} productName={product.name} />
        </div>

        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-4">
            {product.description.map((para, i) => (
              <p key={i} className="text-[15px] leading-[1.78] text-[#42454A]">{para}</p>
            ))}
          </div>

          {product.itemType === "service" && (
            <span className="inline-flex rounded-full bg-[#F5F5F3] px-3.5 py-1 text-[11px] font-medium uppercase tracking-wider text-[#5F6368]">
              Turnkey Engineering Service
            </span>
          )}

          {product.keySpecs.length > 0 && (
            <div className="pt-2">
              <p className="text-[12px] font-medium text-[#7A7E84] mb-3">Key specifications</p>
              <dl className="divide-y divide-black/[0.07] border-t border-b border-black/[0.07]">
                {product.keySpecs.map((spec) => (
                  <div key={spec.label} className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 py-3 text-[13.5px]">
                    <dt className="sm:col-span-4 font-medium text-[#141414]">{spec.label}</dt>
                    <dd className="sm:col-span-8 text-[#5F6368]">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          <div className="flex flex-wrap gap-3 pt-2">
            <a href="#product-enquiry" className="rounded-full bg-[#141414] px-7 py-3 text-[13px] font-medium text-white hover:bg-[#333538] transition-colors">
              Request Quotation
            </a>
            <a
              href={buildWhatsAppUrl(product.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-black/15 px-5 py-3 text-[13px] font-medium text-[#141414] hover:border-[#1E8E4E] hover:text-[#1E8E4E] transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Quote</span>
            </a>
          </div>
        </div>
      </section>

      {/* Detailed Spec Tables */}
      {product.specTables && product.specTables.length > 0 && (
        <section className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 py-12 space-y-10">
          {product.specTables.map((table) => (
            <div key={table.title} className="space-y-4">
              <h2 className="text-2xl font-normal tracking-[-0.02em] text-[#141414]">
                <span className="font-editorial text-[1.1em]">{table.title}</span>
              </h2>
              <div className="overflow-x-auto rounded-[20px] border border-black/[0.08]">
                <table className="w-full min-w-[640px] text-left border-collapse text-[13.5px]">
                  <thead>
                    <tr className="bg-[#1D1B19] text-white">
                      {table.headers.map((h) => (
                        <th key={h} className="px-5 py-3.5 font-medium text-[12px] tracking-wide">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/[0.06]">
                    {table.rows.map((row, ri) => (
                      <tr key={ri} className="odd:bg-white even:bg-[#F8F8F6]">
                        {row.map((cell, ci) => (
                          <td key={ci} className={`px-5 py-3.5 leading-relaxed ${ci === 0 ? "font-medium text-[#141414]" : "text-[#5F6368]"}`}>
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Advantages & Features */}
      <section className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12 border-t border-black/[0.07]">
        <div className="lg:col-span-6 space-y-5">
          <h2 className="text-2xl font-normal text-[#141414]">
            Key <span className="font-editorial">advantages</span>
          </h2>
          <ul className="space-y-3">
            {product.advantages.map((adv) => (
              <li key={adv} className="flex items-start gap-3 text-[14px] leading-relaxed text-[#42454A]">
                <CheckCircle2 className="h-4.5 w-4.5 text-[#141414] shrink-0 mt-0.5" />
                <span>{adv}</span>
              </li>
            ))}
          </ul>
          {product.applications && (
            <div className="flex flex-wrap gap-2 pt-3">
              {product.applications.map((app) => (
                <span key={app} className="rounded-full bg-[#F5F5F3] px-3.5 py-1.5 text-[12.5px] font-medium text-[#141414]">
                  {app}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-6 space-y-5">
          <h2 className="text-2xl font-normal text-[#141414]">
            Notable <span className="font-editorial">features</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {product.features.map((f) => (
              <div key={f.title} className="rounded-[18px] bg-[#F5F5F3] p-5">
                <h3 className="text-[15px] font-medium text-[#141414]">{f.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#5F6368]">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Linked CAD Drawings (hidden) */}
      {false && linkedDrawings.length > 0 && (
        <section className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 py-8">
          <div className="rounded-[26px] bg-[#1D1B19] text-white p-8 sm:p-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <h2 className="font-editorial text-3xl text-white">Engineering CAD drawings</h2>
              <Link href="/downloads?tab=drawings" className="text-[13px] text-white/75 underline underline-offset-4">All 15 drawings</Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {linkedDrawings.map((doc) => (
                <a key={doc.id} href={doc.fileUrl || "#"} download className="flex items-center justify-between gap-3 rounded-[16px] bg-white/[0.06] border border-white/10 p-4 hover:bg-white/[0.12] transition-colors">
                  <div className="flex items-center gap-3 min-w-0">
                    <FileText className="h-4 w-4 text-white/80 shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[13.5px] font-medium truncate">{doc.title}</div>
                      <div className="text-[11px] text-white/55">PDF · {doc.fileSize}</div>
                    </div>
                  </div>
                  <Download className="h-4 w-4 text-white/70 shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Pre-selected Enquiry */}
      <section id="product-enquiry" className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 py-10 scroll-mt-24">
        <div className="rounded-[28px] bg-[#F5F5F3] p-7 sm:p-11 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-[12.5px] font-medium text-[#7A7E84]">Product enquiry</p>
            <h2 className="text-3xl font-normal tracking-[-0.02em] text-[#141414]">
              Enquire about <span className="font-editorial">{product.shortName}</span>
            </h2>
            <p className="text-[14.5px] leading-relaxed text-[#5F6368]">
              Share dimensions, coatings, quantities, or attach drawings for a prompt quotation.
            </p>
          </div>
          <div className="lg:col-span-7">
            <EnquiryForm defaultCategory={product.categorySlug} defaultProductName={product.name} compact />
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 py-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-normal">Related <span className="font-editorial">products</span></h2>
            <Link href={`/products/${product.categorySlug}`} className="text-[13px] underline underline-offset-4">View division</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map((rp) => (
              <Link key={rp.slug} href={`/products/${rp.slug}`} className="group editorial-card editorial-card-hover overflow-hidden">
                <div className="relative aspect-[16/11] bg-[#F5F5F3]">
                  {rp.images[0] && (
                    <Image src={rp.images[0]} alt={rp.name} fill sizes="(max-width: 640px) 100vw, 25vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  )}
                </div>
                <div className="p-4 flex items-center justify-between gap-2">
                  <span className="text-[15px] font-medium truncate">{rp.shortName}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#7A7E84] shrink-0" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
