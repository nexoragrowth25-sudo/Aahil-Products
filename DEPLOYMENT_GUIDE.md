# Deployment Guide — Vercel & Custom Domain

## 1. Push Repository

Commit the project to your private GitHub, GitLab, or Bitbucket repository (note: `data/enquiries.jsonl` and `.env.local` should stay gitignored).

## 2. Import Into Vercel

1. Go to Vercel → **Add New Project** → select this repository.
2. Framework preset is auto-detected as **Next.js**.
3. Build command: `npm run build` | Output: `.next` (default).

## 3. Configure Environment Variables

Add the variables from `.env.example` in **Vercel → Settings → Environment Variables**:

- `NEXT_PUBLIC_SITE_URL=https://www.aahilfenceandgabion.com`
- `SMTP_HOST`, `SMTP_PORT` (`587`), `SMTP_SECURE` (`false`), `SMTP_USER`, `SMTP_PASS`
- `ENQUIRY_TO_EMAIL=aahilmktg@gmail.com`
- `ENQUIRY_FROM_EMAIL=no-reply@aahilfenceandgabion.com`
- Optional: `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_GSC_VERIFICATION`

> **Important:** Without SMTP credentials on Vercel (read-only serverless filesystem), `POST /api/enquiry` honestly returns HTTP `503` and directs visitors to WhatsApp (`+91 7620776956`) or email (`aahilmktg@gmail.com`) rather than faking delivery.

## 4. Custom Domain & Cutover

1. Add `www.aahilfenceandgabion.com` and `aahilfenceandgabion.com` in Vercel Domains.
2. Update DNS only **after** final staging approval.
3. Verify `301` redirects on legacy URLs (`/about.php`, `/pro_gi-barbed-wire.php`, `/drawings.php`, etc.).
4. Submit `https://www.aahilfenceandgabion.com/sitemap.xml` in Google Search Console.
