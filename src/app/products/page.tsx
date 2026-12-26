import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ProductsWalkthrough } from "@/components/ProductsWalkthrough";

export const metadata: Metadata = {
  title: "Products — Security Fencing, Gabions, Fabrication & Roofing",
  description:
    "Explore the complete Aahil Fence & Gabion product range: security fencing, double-twisted gabion mesh products, fabrication items, and colour coated roofing sheets.",
  alternates: { canonical: "/products" },
};

export default function ProductsIndexPage() {
  return (
    <div className="bg-white">
      <PageHeader
        index="01"
        eyebrow="Complete Catalog"
        title="Engineered products & systems"
        subtitle="Explore our four specialized manufacturing divisions — complete with verified technical specifications, interactive 3D CAD references, and direct quotation requests."
        breadcrumbs={[{ label: "Products" }]}
        heroImage="/assets/hero/hero-fabrication-pro.jpg"
        heroImageAlt="Precision galvanized steel scaffolding and engineered wire mesh systems"
      />

      <ProductsWalkthrough />
    </div>
  );
}
