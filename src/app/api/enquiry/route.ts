import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import nodemailer from "nodemailer";
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";

export const runtime = "nodejs";

const enquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(120),
  companyName: z.string().trim().max(160).optional().default(""),
  email: z.string().trim().email("Please enter a valid email address").max(160),
  phone: z
    .string()
    .trim()
    .min(8, "Please enter a valid mobile number")
    .max(25),
  productCategory: z.string().trim().max(120).optional().default(""),
  productName: z.string().trim().max(160).optional().default(""),
  quantity: z.string().trim().max(120).optional().default(""),
  projectLocation: z.string().trim().max(200).optional().default(""),
  message: z.string().trim().min(10, "Please share at least 10 characters about your requirement").max(3000),
  website: z.string().optional().default(""), // Honeypot
});

const ALLOWED_EXTS = new Set([".pdf", ".dwg", ".dxf", ".doc", ".docx", ".xls", ".xlsx", ".jpg", ".jpeg", ".png", ".webp"]);
const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB

// Best-effort in-memory rate limit per IP (resets on cold start)
const ipHits = new Map<string, number[]>();
function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const recent = (ipHits.get(ip) || []).filter((t) => now - t < windowMs);
  if (recent.length >= 8) return true;
  recent.push(now);
  ipHits.set(ip, recent);
  return false;
}

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many enquiries sent recently. Please try again in a few minutes or contact us on WhatsApp." },
      { status: 429 }
    );
  }

  let raw: Record<string, string> = {};
  let attachmentBuffer: Buffer | null = null;
  let attachmentName = "";
  let attachmentType = "";

  const contentType = req.headers.get("content-type") || "";
  try {
    if (contentType.includes("multipart/form-data")) {
      const form = await req.formData();
      for (const [k, v] of form.entries()) {
        if (k === "attachment" && v instanceof File && v.size > 0) {
          if (v.size > MAX_FILE_BYTES) {
            return NextResponse.json(
              { ok: false, error: "Attachment exceeds the 5 MB limit." },
              { status: 400 }
            );
          }
          const ext = path.extname(v.name).toLowerCase();
          if (!ALLOWED_EXTS.has(ext)) {
            return NextResponse.json(
              { ok: false, error: "Unsupported attachment format. Upload PDF, DWG, DOC, XLS, JPG, or PNG." },
              { status: 400 }
            );
          }
          attachmentName = path.basename(v.name).replace(/[^a-zA-Z0-9._-]/g, "_");
          attachmentType = v.type || "application/octet-stream";
          attachmentBuffer = Buffer.from(await v.arrayBuffer());
        } else if (typeof v === "string") {
          raw[k] = v;
        }
      }
    } else {
      raw = (await req.json()) as Record<string, string>;
    }
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
  }

  const parsed = enquirySchema.safeParse(raw);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message || "Validation failed.";
    return NextResponse.json({ ok: false, error: firstIssue }, { status: 400 });
  }

  const data = parsed.data;

  // Honeypot spam trap — silently drop without delivering
  if (data.website && data.website.trim().length > 0) {
    return NextResponse.json({ ok: false, error: "Spam check failed." }, { status: 400 });
  }

  const id = `AH-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(2).toString("hex").toUpperCase()}`;
  const submittedAt = new Date().toISOString();

  const smtpHost = process.env.SMTP_HOST;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const toEmail = process.env.ENQUIRY_TO_EMAIL || "aahilmktg@gmail.com";
  const fromEmail = process.env.ENQUIRY_FROM_EMAIL || smtpUser || "no-reply@aahilfenceandgabion.com";

  // 1) Preferred production delivery: SMTP email
  if (smtpHost && smtpUser && smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: Number(process.env.SMTP_PORT || 587),
        secure: process.env.SMTP_SECURE === "true",
        auth: { user: smtpUser, pass: smtpPass },
      });

      const lines = [
        `Reference ID: ${id}`,
        `Submitted At: ${submittedAt}`,
        `Full Name: ${data.fullName}`,
        `Company: ${data.companyName || "—"}`,
        `Email: ${data.email}`,
        `Mobile: ${data.phone}`,
        `Category: ${data.productCategory || "—"}`,
        `Product: ${data.productName || "—"}`,
        `Required Quantity: ${data.quantity || "—"}`,
        `Project Location: ${data.projectLocation || "—"}`,
        "",
        "Requirement / Message:",
        data.message,
      ];

      await transporter.sendMail({
        from: fromEmail,
        to: toEmail,
        replyTo: data.email,
        subject: `[Website Enquiry ${id}] ${data.productName || data.productCategory || "General"} — ${data.fullName}`,
        text: lines.join("\n"),
        attachments:
          attachmentBuffer && attachmentName
            ? [{ filename: attachmentName, content: attachmentBuffer, contentType: attachmentType }]
            : undefined,
      });

      return NextResponse.json({
        ok: true,
        mode: "email",
        id,
        message: `Thank you. Your enquiry (${id}) has been sent directly to ${toEmail}.`,
      });
    } catch (err) {
      console.error("SMTP send failed:", err);
      return NextResponse.json(
        {
          ok: false,
          error:
            "Email delivery is temporarily unavailable. Please send your enquiry via WhatsApp (+91 7620776956) or email aahilmktg@gmail.com directly.",
        },
        { status: 502 }
      );
    }
  }

  // 2) Honest local storage fallback (only when filesystem is writable, e.g., self-hosted/local review)
  try {
    const dir = path.join(process.cwd(), "data");
    await fs.mkdir(dir, { recursive: true });
    let savedAttachment: string | null = null;
    if (attachmentBuffer && attachmentName) {
      const attDir = path.join(dir, "attachments");
      await fs.mkdir(attDir, { recursive: true });
      const safeFile = `${id}_${attachmentName}`;
      await fs.writeFile(path.join(attDir, safeFile), attachmentBuffer);
      savedAttachment = safeFile;
    }

    const record = {
      id,
      submittedAt,
      fullName: data.fullName,
      companyName: data.companyName,
      email: data.email,
      phone: data.phone,
      productCategory: data.productCategory,
      productName: data.productName,
      quantity: data.quantity,
      projectLocation: data.projectLocation,
      message: data.message,
      attachment: savedAttachment,
      deliveryStatus: "STORED_LOCALLY_PENDING_SMTP",
    };

    await fs.appendFile(path.join(dir, "enquiries.jsonl"), JSON.stringify(record) + "\n", "utf8");

    return NextResponse.json({
      ok: true,
      mode: "stored",
      id,
      message: `Enquiry (${id}) has been saved locally for review. Live email forwarding to ${toEmail} activates once SMTP credentials are configured in .env.`,
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Enquiry email delivery is not configured on this server yet. Please use WhatsApp (+91 7620776956) or email aahilmktg@gmail.com directly.",
      },
      { status: 503 }
    );
  }
}
