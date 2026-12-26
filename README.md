# Aahil Fence & Gabion — Website Redesign

Complete redesign and migration of **Aahil Products Co. Pvt. Ltd. (`aahilfenceandgabion.com`)** built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide Icons**.

## Quick Start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
npm run typecheck
npm run build
npm run start
```

## Key Features

- **Architectural Swiss-Grid Industrial Design** modeled on the attached reference template (concrete light-grey hero `#D9DBDC`, deep obsidian sections `#111112`, off-white gallery cards `#F4F4F3`, steel-blue showcase `#E7ECF1`, burnt-vermilion accents `#D94F26`).
- **Complete Data Migration**: 17 product & service pages (including 3 real hidden pages found during raw HTML audit), 4 division pages, 15 engineering drawing PDFs, 4 valid certificate PDFs (+1 preserved preview thumbnail), 13 plant & machinery photos, and 150 migrated gallery photographs.
- **Zero Hotlinking**: All authorized images and PDFs are stored locally under `public/assets/`.
- **Product Enquiry API (`POST /api/enquiry`)**: Zod validation, honeypot spam protection, rate limiting, optional 5 MB drawing/BOQ attachment, SMTP delivery via `nodemailer` when configured, and honest local JSONL storage fallback when SMTP credentials are absent.
- **Dynamic WhatsApp Integration**: Floating button auto-populates the active product name into a pre-formatted WhatsApp message targeting `+91 7620776956`.
- **SEO & Migration**: Individual page metadata, Open Graph, canonical URLs, `sitemap.xml`, `robots.txt`, Organization/Product/Breadcrumb JSON-LD, and 37 permanent `301` redirects from legacy `.php` URLs configured in `next.config.ts`.

## Required Documentation

- `WEBSITE_AUDIT.md`
- `CONTENT_INVENTORY.csv`
- `ASSET_INVENTORY.csv`
- `URL_REDIRECT_MAPPING.csv`
- `MISSING_CONTENT_REPORT.md`
- `MIGRATION_VERIFICATION.md`
- `TEST_REPORT.md`
- `DEPLOYMENT_GUIDE.md`
- `.env.example`
