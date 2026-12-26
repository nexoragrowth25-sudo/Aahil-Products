"use client";

import React, { useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Paperclip,
} from "lucide-react";
import { PRODUCT_CATEGORIES, PRODUCTS, type ProductCategorySlug } from "@/data/products";
import { buildWhatsAppUrl } from "@/data/site";

interface EnquiryFormProps {
  defaultCategory?: ProductCategorySlug;
  defaultProductName?: string;
  compact?: boolean;
}

export function EnquiryForm({
  defaultCategory,
  defaultProductName,
  compact = false,
}: EnquiryFormProps) {
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [categorySlug, setCategorySlug] = useState<string>(defaultCategory || "");
  const [productName, setProductName] = useState<string>(defaultProductName || "");
  const [quantity, setQuantity] = useState("");
  const [projectLocation, setProjectLocation] = useState("");
  const [message, setMessage] = useState("");
  const [attachment, setAttachment] = useState<File | null>(null);
  const [website, setWebsite] = useState(""); // Honeypot

  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    text: string;
    mode?: string;
  }>({ type: "idle", text: "" });

  const filteredProducts = useMemo(() => {
    if (!categorySlug) return PRODUCTS;
    return PRODUCTS.filter((p) => p.categorySlug === categorySlug);
  }, [categorySlug]);

  const handleCategoryChange = (val: string) => {
    setCategorySlug(val);
    const matching = PRODUCTS.filter((p) => !val || p.categorySlug === val);
    if (!matching.some((p) => p.name === productName)) {
      setProductName("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ type: "idle", text: "" });

    if (!fullName.trim() || !email.trim() || !phone.trim() || message.trim().length < 10) {
      setStatus({
        type: "error",
        text: "Please complete Name, Email, Mobile Number, and a short Message (at least 10 characters).",
      });
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("fullName", fullName.trim());
      formData.append("companyName", companyName.trim());
      formData.append("email", email.trim());
      formData.append("phone", phone.trim());
      const catLabel = PRODUCT_CATEGORIES.find((c) => c.slug === categorySlug)?.name || categorySlug;
      formData.append("productCategory", catLabel);
      formData.append("productName", productName);
      formData.append("quantity", quantity.trim());
      formData.append("projectLocation", projectLocation.trim());
      formData.append("message", message.trim());
      formData.append("website", website);
      if (attachment) formData.append("attachment", attachment);

      const res = await fetch("/api/enquiry", {
        method: "POST",
        body: formData,
      });
      const json = (await res.json()) as { ok: boolean; message?: string; error?: string; mode?: string };

      if (!res.ok || !json.ok) {
        setStatus({
          type: "error",
          text: json.error || "Unable to submit enquiry right now. Please try WhatsApp or email directly.",
        });
      } else {
        setStatus({
          type: "success",
          mode: json.mode,
          text: json.message || "Your enquiry has been received.",
        });
        setFullName("");
        setCompanyName("");
        setEmail("");
        setPhone("");
        setQuantity("");
        setProjectLocation("");
        setMessage("");
        setAttachment(null);
      }
    } catch {
      setStatus({
        type: "error",
        text: "Network error while sending your enquiry. Please try again or contact us via WhatsApp.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-full border border-black/[0.12] bg-white px-4 py-2.5 text-[13.5px] text-[#141414] placeholder:text-[#90949A] focus:border-[#141414] focus:outline-none transition-colors";
  const labelClass =
    "block text-[11px] font-medium text-[#5F6368] mb-1.5 pl-1";

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {/* Honeypot field */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        className="hidden"
        aria-hidden="true"
      />

      <div className={`grid grid-cols-1 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"} gap-4`}>
        <div>
          <label htmlFor="enq-name" className={labelClass}>
            Full Name <span className="text-[#B83227]">*</span>
          </label>
          <input
            id="enq-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="enq-company" className={labelClass}>
            Company Name
          </label>
          <input
            id="enq-company"
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Organization / Contractor"
            className={inputClass}
          />
        </div>
      </div>

      <div className={`grid grid-cols-1 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"} gap-4`}>
        <div>
          <label htmlFor="enq-email" className={labelClass}>
            Email Address <span className="text-[#B83227]">*</span>
          </label>
          <input
            id="enq-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="enq-phone" className={labelClass}>
            Mobile Number <span className="text-[#B83227]">*</span>
          </label>
          <input
            id="enq-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXXXXXXX"
            className={inputClass}
          />
        </div>
      </div>

      <div className={`grid grid-cols-1 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"} gap-4`}>
        <div>
          <label htmlFor="enq-cat" className={labelClass}>
            Product Category
          </label>
          <select
            id="enq-cat"
            value={categorySlug}
            onChange={(e) => handleCategoryChange(e.target.value)}
            className={inputClass}
          >
            <option value="">Select category</option>
            {PRODUCT_CATEGORIES.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="enq-prod" className={labelClass}>
            Product Name
          </label>
          <select
            id="enq-prod"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            className={inputClass}
          >
            <option value="">Select product</option>
            {filteredProducts.map((p) => (
              <option key={p.slug} value={p.name}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className={`grid grid-cols-1 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"} gap-4`}>
        <div>
          <label htmlFor="enq-qty" className={labelClass}>
            Required Quantity
          </label>
          <input
            id="enq-qty"
            type="text"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="e.g. 500 Boxes / 2,000 sqm"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="enq-loc" className={labelClass}>
            Project Location
          </label>
          <input
            id="enq-loc"
            type="text"
            value={projectLocation}
            onChange={(e) => setProjectLocation(e.target.value)}
            placeholder="City, State"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="enq-msg" className={labelClass}>
          Message / Technical Requirement <span className="text-[#B83227]">*</span>
        </label>
        <textarea
          id="enq-msg"
          required
          rows={compact ? 3 : 4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Specify mesh size, wire diameter, coating (Zn / Zn+PVC), delivery timeline, or project details..."
          className="w-full rounded-[18px] border border-black/[0.12] bg-white px-4 py-3 text-[13.5px] text-[#141414] placeholder:text-[#90949A] focus:border-[#141414] focus:outline-none transition-colors"
        />
      </div>

      <div>
        <label htmlFor="enq-file" className={labelClass}>
          Optional Drawing / BOQ Attachment (PDF, DWG, DOC, XLS, JPG — max 5 MB)
        </label>
        <label
          htmlFor="enq-file"
          className="flex items-center gap-3 rounded-full border border-dashed border-black/20 bg-white px-5 py-2.5 text-[13px] text-[#5F6368] hover:border-[#141414] cursor-pointer transition-colors"
        >
          <Paperclip className="h-4 w-4 text-[#141414] shrink-0" />
          <span className="truncate">
            {attachment ? `${attachment.name} (${(attachment.size / 1024).toFixed(0)} KB)` : "Choose file to attach..."}
          </span>
          <input
            id="enq-file"
            type="file"
            accept=".pdf,.dwg,.dxf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png,.webp"
            onChange={(e) => setAttachment(e.target.files?.[0] || null)}
            className="hidden"
          />
        </label>
      </div>

      {status.type !== "idle" && (
        <div
          role="alert"
          className={`flex items-start gap-3 rounded-sm border px-4 py-3 text-[13.5px] ${
            status.type === "success"
              ? "border-emerald-700/25 bg-emerald-50 text-emerald-950"
              : "border-red-700/25 bg-red-50 text-red-950"
          }`}
        >
          {status.type === "success" ? (
            <CheckCircle2 className="h-4.5 w-4.5 text-emerald-700 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="h-4.5 w-4.5 text-red-700 shrink-0 mt-0.5" />
          )}
          <div className="space-y-1">
            <p>{status.text}</p>
            {status.type === "success" && status.mode === "stored" && (
              <p className="text-[12px] text-emerald-900/80">
                Note: Live email delivery requires SMTP credentials (`SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`) in production. You can also message us directly on WhatsApp below.
              </p>
            )}
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2.5 rounded-full bg-[#141414] px-7 py-3 text-[13px] font-medium text-white transition-colors hover:bg-[#333538] disabled:opacity-60 cursor-pointer"
        >
          <span>{submitting ? "Submitting..." : "Submit Enquiry"}</span>
          <ArrowRight className="h-4 w-4" />
        </button>

        <a
          href={buildWhatsAppUrl(productName || undefined)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-5 py-3 text-[13px] font-medium text-[#141414] hover:border-[#1E8E4E] hover:text-[#1E8E4E] transition-colors"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>
      </div>
    </form>
  );
}
