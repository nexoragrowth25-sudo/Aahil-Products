"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Search,
  X,
} from "lucide-react";
import {
  CERTIFICATES,
  ENGINEERING_DRAWINGS,
  type DocumentItem,
  type DrawingGroup,
} from "@/data/documents";

type DocTab = "certificates" | "material-tests" | "bis-is";

// Toggle to `true` whenever 2D engineering drawing PDFs should be shown publicly again.
const SHOW_ENGINEERING_DRAWINGS = false;

const DRAWING_GROUPS: DrawingGroup[] = [
  "Fence Assemblies",
  "Mesh Systems",
  "Posts, Fixing & Gates",
  "Boundary Wall & Barriers",
];

const TABS: { key: DocTab | "drawings"; label: string; count: number }[] = [
  ...(SHOW_ENGINEERING_DRAWINGS
    ? [{ key: "drawings" as const, label: "Engineering Drawings", count: ENGINEERING_DRAWINGS.length }]
    : []),
  { key: "certificates", label: "Certificates", count: CERTIFICATES.length },
  { key: "material-tests", label: "Material Test Certificates", count: 0 },
  { key: "bis-is", label: "BIS / IS Codes", count: 0 },
];

const ALLOWED_TABS: readonly string[] = SHOW_ENGINEERING_DRAWINGS
  ? ["drawings", "certificates", "material-tests", "bis-is"]
  : ["certificates", "material-tests", "bis-is"];

const DEFAULT_TAB: DocTab | "drawings" = SHOW_ENGINEERING_DRAWINGS ? "drawings" : "certificates";

export function DocumentLibrary() {
  const searchParams = useSearchParams();
  const initialTab = searchParams.get("tab");

  const [tab, setTab] = useState<DocTab | "drawings">(
    initialTab && ALLOWED_TABS.includes(initialTab)
      ? (initialTab as DocTab | "drawings")
      : DEFAULT_TAB
  );
  const [q, setQ] = useState("");
  const [previewDoc, setPreviewDoc] = useState<DocumentItem | null>(null);

  useEffect(() => {
    if (initialTab && ALLOWED_TABS.includes(initialTab)) {
      setTab(initialTab as DocTab | "drawings");
    } else if (initialTab === "drawings" && !SHOW_ENGINEERING_DRAWINGS) {
      setTab("certificates");
    }
  }, [initialTab]);

  const docs = useMemo(() => {
    const source =
      tab === "drawings" ? ENGINEERING_DRAWINGS : tab === "certificates" ? CERTIFICATES : [];
    const term = q.trim().toLowerCase();
    if (!term) return source;
    return source.filter(
      (d) =>
        d.title.toLowerCase().includes(term) ||
        (d.group && d.group.toLowerCase().includes(term))
    );
  }, [tab, q]);

  const renderCard = (doc: DocumentItem) => (
    <article key={doc.id} className="flex flex-col overflow-hidden editorial-card editorial-card-hover group">
      <button
        type="button"
        onClick={() => setPreviewDoc(doc)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5F5F3] cursor-pointer"
      >
        <Image
          src={doc.thumbUrl}
          alt={doc.title}
          fill
          loading="lazy"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-contain p-3 transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute top-3 right-3 rounded-full bg-[#141414] px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-white">
          {doc.format} · {doc.fileSize}
        </span>
      </button>

      <div className="flex flex-1 flex-col justify-between p-5 border-t border-black/[0.06]">
        <div>
          <h3 className="text-[16px] font-medium text-[#141414] leading-snug">{doc.title}</h3>
          {doc.note && (
            <p className="mt-2 text-[12px] text-[#5F6368] leading-relaxed">{doc.note}</p>
          )}
        </div>

        <div className="mt-5 flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setPreviewDoc(doc)}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-black/15 px-3 py-2 text-[12.5px] font-medium text-[#141414] hover:bg-[#F5F5F3] transition-colors cursor-pointer"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>Preview</span>
          </button>
          {doc.fileUrl ? (
            <a
              href={doc.fileUrl}
              download
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#141414] px-3 py-2 text-[12.5px] font-medium text-white hover:bg-[#333538] transition-colors"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download</span>
            </a>
          ) : (
            <Link
              href="/contact#enquiry"
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#141414] px-3 py-2 text-[12.5px] font-medium text-white hover:bg-[#333538] transition-colors"
            >
              <span>Request PDF</span>
            </Link>
          )}
        </div>
      </div>
    </article>
  );

  return (
    <div>
      {/* Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-black/[0.08] pb-6 mb-10">
        <div className="flex flex-wrap gap-2">
          {TABS.map((t) => {
            const active = tab === t.key;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => setTab(t.key)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[12.5px] font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-[#141414] text-white"
                    : "bg-[#F5F5F3] border border-black/[0.06] text-[#141414] hover:border-black/20"
                }`}
              >
                <span>{t.label}</span>
                <span className={`text-[11px] ${active ? "text-white/65" : "text-[#7A7E84]"}`}>
                  {t.count}
                </span>
              </button>
            );
          })}
        </div>

        {(tab === "drawings" || tab === "certificates") && (
          <div className="relative w-full lg:w-[280px]">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#7A7E84]" />
            <input
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search documents..."
              className="w-full rounded-full border border-black/12 bg-white pl-10 pr-4 py-2 text-[13.5px] focus:border-[#141414] focus:outline-none"
            />
          </div>
        )}
      </div>

      {/* Empty States (clean professional wording) */}
      {(tab === "material-tests" || tab === "bis-is") && (
        <div className="rounded-[24px] bg-[#F5F5F3] p-10 sm:p-14 text-center max-w-2xl mx-auto">
          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#141414] border border-black/[0.08]">
            <AlertCircle className="h-5 w-5" />
          </div>
          <h3 className="text-2xl font-normal text-[#141414]">
            {tab === "material-tests" ? "Material Test Certificates" : "BIS / IS Code Documents"}
          </h3>
          <p className="mt-3 text-[14.5px] leading-relaxed text-[#5F6368]">
            Batch-specific test reports and relevant IS code compliance documents are provided on
            request by our quality team to match your exact project order.
          </p>
          <div className="mt-7">
            <Link
              href="/contact#enquiry"
              className="inline-flex items-center rounded-full bg-[#141414] px-7 py-3 text-[13px] font-medium text-white hover:bg-[#333538] transition-colors"
            >
              Request Documents
            </Link>
          </div>
        </div>
      )}

      {/* Grouped Engineering Drawings (hidden while SHOW_ENGINEERING_DRAWINGS is false) */}
      {SHOW_ENGINEERING_DRAWINGS && tab === "drawings" && (
        <div className="space-y-14">
          {DRAWING_GROUPS.map((groupName) => {
            const groupDocs = docs.filter((d) => d.group === groupName);
            if (groupDocs.length === 0) return null;
            return (
              <div key={groupName} className="space-y-5">
                <div className="flex items-baseline justify-between border-b border-black/[0.08] pb-3">
                  <h2 className="text-2xl font-normal tracking-[-0.02em] text-[#141414]">
                    <span className="font-editorial">{groupName}</span>
                  </h2>
                  <span className="text-[12px] text-[#7A7E84]">
                    {groupDocs.length} {groupDocs.length === 1 ? "file" : "files"}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {groupDocs.map(renderCard)}
                </div>
              </div>
            );
          })}
          {docs.length === 0 && (
            <p className="text-center text-[14px] text-[#7A7E84] py-8">No drawings match your search.</p>
          )}
        </div>
      )}

      {/* Certificates */}
      {tab === "certificates" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {docs.map(renderCard)}
        </div>
      )}

      {/* Preview Modal */}
      {previewDoc && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs">
          <div className="flex h-[90vh] w-full max-w-[1000px] flex-col overflow-hidden rounded-[22px] bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-black/10 px-6 py-4">
              <div className="flex items-center gap-3 min-w-0">
                <FileText className="h-4.5 w-4.5 text-[#141414] shrink-0" />
                <h4 className="text-[15px] font-medium truncate">{previewDoc.title}</h4>
              </div>
              <div className="flex items-center gap-2">
                {previewDoc.fileUrl && (
                  <>
                    <a href={previewDoc.fileUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-black/15 px-3.5 py-1.5 text-[12px] font-medium hover:bg-[#F5F5F3]">
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Open Tab</span>
                    </a>
                    <a href={previewDoc.fileUrl} download className="inline-flex items-center gap-1.5 rounded-full bg-[#141414] px-3.5 py-1.5 text-[12px] font-medium text-white hover:bg-[#333538]">
                      <Download className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Download</span>
                    </a>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setPreviewDoc(null)}
                  aria-label="Close preview"
                  className="ml-1 flex h-8 w-8 items-center justify-center rounded-full border border-black/15 hover:bg-black/10 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="flex-1 bg-[#F5F5F3] overflow-auto">
              {previewDoc.fileUrl ? (
                <iframe src={`${previewDoc.fileUrl}#toolbar=1`} title={previewDoc.title} className="h-full w-full border-0" />
              ) : (
                <div className="flex flex-col items-center justify-center h-full p-6 text-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={previewDoc.thumbUrl} alt={previewDoc.title} className="max-h-[65vh] object-contain rounded-xl border border-black/10 bg-white shadow-sm" />
                  {previewDoc.note && <p className="mt-4 max-w-lg text-[13px] text-[#5F6368]">{previewDoc.note}</p>}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
