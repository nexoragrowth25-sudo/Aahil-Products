# Website Audit — Aahil Fence & Gabion

**Source URL:** `https://www.aahilfenceandgabion.com/index.php`  
**Audit Date:** 2026-12-26

## Crawl Summary

- **Total URLs crawled:** 63 (plus 10 hidden PHP URLs discovered via raw HTML inspection)
- **Active unique Aahil pages:** 32 (including empty/placeholder pages and 3 hidden real product/service pages)
- **Soft-404 / template residue pages discovered:** ~30 (`home-plumbing-service.html`, `shop.html`, `cart.php`, `checkout.php`, etc.) — all excluded from migration.
- **Total unique assets targeted:** 261 (257 verified local assets downloaded & integrity-checked; 3 HTTP 422 images; 1 soft-404 PDF `udyamadhar.pdf`; 1 sensitive document `cheque.pdf` excluded from public repo).

## Verified Company Facts Extracted

| Field | Value | Source |
|---|---|---|
| Legal Name | Aahil Products Co. Pvt. Ltd. (Aahil Products Company Private Limited) | `index.php`, `about.php`, `pmac-8.jpg` |
| Brand Name | Aahil Fence & Gabion | `logo.png`, `index.php` |
| Tagline | Stabilization \| Protection \| Beautification | `logo.png` |
| Year Incepted | 2013 | `about.php` |
| Mentor | Mr. A.S. Logade | `index.php` |
| GST Number | `27AAMCA0470F1ZU` | `home_bnr.jpg`, `pmac-8.jpg`, `gst.pdf` |
| Certification | ISO 9001:2015 | `iso.pdf`, `home_bnr.jpg`, `certificates.php` |
| Primary Phone / WhatsApp | `+91 7620776956` | Header, `contact.php` |
| Secondary Phone (Factory Signage) | `9422693317` | `pmac-8.jpg` |
| Email | `aahilmktg@gmail.com` | Header, `contact.php` |
| Short Address | `PN. 18, Shilphata, Raigad` | `contact.php` |
| Full Factory Signage Address | `Plot No. 14 & 18, Universal Industrial Area, Sajgaon, Dheku, Khalapur, Raigad 410 203, Maharashtra` | `pmac-8.jpg` |
| Google Maps Coordinates | `18.7903205, 73.3088936` | `contact.php` iframe embed |

## Client Logos Identified (`assets/img/brand/`)

1. `brand-1.png` — Western Railway (Indian Railways)
2. `brand-2.png` — Kerala State Transport Project (KSTP)
3. `brand-3.png` — National Highways Authority of India (NHAI)
4. `brand-4.png` — Government of Maharashtra Seal
5. `brand-5.png` — Maharashtra Water Resources Regulatory Authority (MWRRA)
6. `brand-6.png` — South East Central Railway (Indian Railways)

## Hidden Valid Pages Discovered

These pages were NOT linked in the main header navigation, but contained genuine Aahil content:
- `pro_welded-wire-gabion.php` → migrated to `/products/welded-wire-gabion`
- `pro_zinc-pvc-coated-gabion-box.php` → migrated to `/products/zinc-pvc-coated-gabion-box`
- `pro_stabilization-service.php` → migrated to `/products/gabion-wall-design-construction`
- `rnd.php` → genuine R&D Lab copy cleaned and migrated to `/about#rnd`
