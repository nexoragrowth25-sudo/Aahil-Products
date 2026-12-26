# Missing, Broken & Flagged Content Report

This report documents every inaccessible asset, broken file, template residue, or factual discrepancy discovered on the existing live website (`https://www.aahilfenceandgabion.com/`). No fake replacements were invented.

## 1. Inaccessible / Broken Remote Assets

| Resource | Original URL | Status | Action Taken |
|---|---|---|---|
| Sack Gabion photo #3 | `https://www.aahilfenceandgabion.com/assets/img/product/thumbnale/sack-gabions3.jpg` | `HTTP 422 Unprocessable Entity` | Reported; remaining 2 valid Sack Gabion photos migrated (`sack-gabions2.jpg` recovered cleanly after fixing `alt=` typo in live HTML). |
| Colour Coated Roofing photo #2 | `https://www.aahilfenceandgabion.com/assets/img/service/ccrs2.jpg` | `HTTP 422 Unprocessable Entity` | Reported; `ccrs1.webp` and `hero_bg_1_6.jpg` used. |
| Colour Coated Roofing photo #3 | `https://www.aahilfenceandgabion.com/assets/img/service/ccrs3.jpg` | `HTTP 422 Unprocessable Entity` | Reported; `ccrs1.webp` and `hero_bg_1_6.jpg` used. |
| Udyam Aadhaar PDF | `https://www.aahilfenceandgabion.com/assets/img/documents/udyamadhar.pdf` | Soft-404 (returned 57,683 B HTML homepage instead of PDF) | Corrupt file deleted from project. Valid JPG thumbnail (`documents/thumbs/udyamadhar.jpg`) preserved in Downloads library with "Request PDF" action. |

## 2. Empty Live Pages (No Content Published)

- `material-certificates.php` — Completely empty on the live site. New `/downloads?tab=material-tests` displays a clean request state.
- `iscode.php` — Completely empty on the live site. New `/downloads?tab=bis-is` displays a clean request state.

## 3. Template Residue / Mismatched Copy Removed

- **`team.php`**: Contained 8 dummy names ("Mac Alexixe", "Alex Julian", "Henry Joseph", "Thiago Almada", etc.). Excluded completely. Only verified mentor **Mr. A.S. Logade** is displayed.
- **`pro_crowd-control-barrier.php`**: Contained "Basement Plumbing" template text. Removed; genuine barrier photos + `BARRIER DRAWING.pdf` kept. **Please provide official barrier specs** (dimensions, tube OD, finish, weight).
- **`pro_wheelbarrow.php`**: Erroneously displayed **Zinc Coated Gabion Box** text and photos. Excluded so visitors are not misled. **Please provide real Wheelbarrow photos & specs.**
- **`pro_colour-coated-roofing-sheet.php`**: Contained "Basement Plumbing" text and fake plumbing testimonials ("Alex Farnandes", "Abraham Khalil", "Mariana Sonia"). Removed completely. **Please provide official sheet gauge/profile/coating specs.**
- **`pro_scaffolding-systems.php`**: Generic "Installation / Cleaning / Replacing / Repairing — Interactively predominate..." template cards stripped; genuine scaffolding specification copy preserved.
- **`pro_cmt.php`**: Copied gabion bullets ("Modular construction / Flexible design for adjusting to ground movements") stripped; genuine Concrete Mixing Tray copy preserved.
- **`rnd.php`**: Leftover "Stanley Screw Gun" paragraphs stripped; genuine R&D Lab content migrated.
- **`pro_jsw-metal-roofing-sheet.php` & `pro_tata-metal-roofing-sheet.php`**: Contained "Basement Plumbing" placeholder copy. Redirected cleanly to `/products/roofing-products` instead of publishing fake copy.
- **Header social links (`facebook.com/`, `twitter.com/`, `linkedin.com/`, `instagram.com/`, `youtube.com/`)**: Generic root links with no Aahil company profile handle. Omitted from redesign pending official URLs.

## 4. Security Exclusion Pending Confirmation

- `https://www.aahilfenceandgabion.com/assets/img/documents/cheque.pdf` — Found in the server directory (not linked on `certificates.php`). Intentionally excluded from the public repository to avoid exposing bank details unnecessarily. Confirm if this should remain excluded.

## 5. Minor Factual Discrepancies Requiring Confirmation

1. **Working Hours**: Old header states `Mon - Fri 09AM - 6PM`; old footer states `Mon - Fri 8:00 AM - 6:00 PM | Saturday 9:00 AM - 5:00 PM | Sunday Closed`. Currently displaying the footer schedule. Please confirm exact hours.
2. **Phone Numbers**: Website lists `+91 7620776956`; factory signage inside `pmac-8.jpg` also lists `9422693317`. Both are noted transparently on `/contact`.
3. **Address Format**: `contact.php` shows `PN. 18, Shilphata, Raigad`; factory signage shows `Plot No. 14 & 18, Universal Industrial Area, Sajgaon, Dheku, Khalapur, Raigad 410 203, Maharashtra`. Please confirm whether both Plot 14 & 18 are current.
4. **Chain Link Mesh Specs**: Original `pro_chainlink.php` only includes a short description without aperture/gauge/roll-size table. Please supply if desired.
5. **Exact Duplicate Gallery Images**: 3 identical image pairs (`gall25=gall100`, `gall32=gall149`, `gall6=gall35`) exist on disk for completeness and are deduplicated visually in the Gallery UI.
