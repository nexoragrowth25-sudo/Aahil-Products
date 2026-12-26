# Migration Verification — Old vs. New Website

| Area | Old Website (`aahilfenceandgabion.com`) | New Website (Next.js 15) | Verification |
|---|---|---|---|
| Homepage | `index.php` (outdated plumbing template theme) | `/` (reference Swiss-grid industrial design) | Complete |
| About Us | `about.php` + hidden `rnd.php` | `/about` (includes overview, Vision/Mission/Goals, Mentor, Plant, R&D Lab, Process) | Complete |
| Leadership / Team | `team.php` (dummy names) | `/about#leadership` (verified Mentor Mr. A.S. Logade) | Cleaned & Verified |
| Product Categories | 3 category PHP pages | 4 category pages (`/products/security-fencing`, `/gabion-mesh-products`, `/fabrication-products`, `/roofing-products`) | Complete |
| Individual Products | 14 nav + 3 hidden real PHP pages | 17 dedicated SEO product pages under `/products/[slug]` | Complete |
| Technical Spec Tables | Gabion, Revet, Rockfall, Sack, Soil Reinforcement (2 tables) | All 6 engineering tables preserved with responsive horizontal scrolling | Verified |
| Engineering Drawings | 15 PDFs on `drawings.php` | 15 local PDFs + previews + in-browser PDF modal on `/downloads?tab=drawings` | Verified (100% magic-byte valid) |
| Certificates | 5 links (`udyamadhar.pdf` broken HTML) | 4 valid local PDFs + 1 preserved preview JPG on `/downloads?tab=certificates` | Verified |
| Plant & Machinery | 13 photos on `pmgallery.php` | 13 local photos with verified machine names on `/gallery?tab=plant` | Verified |
| Completed Projects & Gallery | 150 photos across `gallery.php` / `completed-projects.php` | All 150 files local; 147 unique shown with zoomable lightbox & exact completed-project filtering | Verified |
| Contact & Maps | `contact.php` (broken `mail.php` action) | `/contact` with Google Maps embed, click-to-call/email, WhatsApp, validated `/api/enquiry` | Verified |
| SEO Redirects | None | 37 permanent `301` redirects configured in `next.config.ts` | Complete |
