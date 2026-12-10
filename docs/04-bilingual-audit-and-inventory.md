# Phase 1 — Full Website Bilingual Audit & Page Inventory

**Website:** `https://jambudweephastinapur.com/`  
**Stack:** React 19 + Vite 5.4 SPA (`src/`) + Laravel 13 JSON API + SQLite (`backend/`) + `public/seo-meta.php`  
**Date:** 2026-12-10  
**Branch:** `security/prelaunch-hardening`

---

## 1. Architecture & SEO Audit Summary

| Component | Current State | Gap for Complete Bilingual Transformation |
| :--- | :--- | :--- |
| **Routing (`src/App.jsx`)** | Single root URLs (`/`, `/about`, `/jambudweep`, `/heritage/:slug`, etc.) | Needs dedicated crawlable `/en/...` and `/hi/...` URL prefixes while preserving existing root URLs (no deleted URLs). |
| **Language State (`LanguageContext.jsx`)** | `localStorage`-only (`jambudweep_lang`) | Must derive `lang` directly from URL prefix (`/hi/...` vs `/en/...` or root) so Googlebot & users see true language-specific URLs, not JS-only switching. |
| **Google Fonts (`index.html`, `src/index.css`)** | `Playfair Display`, `Inter`, `Mukta`, `Hind`, `Noto Sans Devanagari` loaded | Clean; keep `Playfair Display` (EN headings), `Inter` (EN body), `Mukta` SemiBold (HI headings), `Noto Sans Devanagari` (HI body). |
| **Server-Rendered Meta (`public/seo-meta.php`)** | Route allowlist with English metadata + SSR fallback + `en-IN`/`hi-IN` pointing to same URL | Must support `/en/...` and `/hi/...` routes with unique Hindi & English `<title>`, `<meta description>`, self-referencing canonical, and **reciprocal** `hreflang` (`en-IN`, `hi-IN`, `x-default`). |
| **XML Sitemap (`public/sitemap.xml`)** | Lists root URLs + 22 `/heritage/{slug}` + 10 `/learn/{slug}` | Needs canonical `/en/` and `/hi/` URL pairs added cleanly. |
| **Admin CMS (`src/admin/pages/`)** | Bilingual fields exist on Announcements, Landmarks, Sister Sites, Bhajan Audios, Events (`ManageEvents`) | Preserved; keep existing Admin auth, roles, and CRUD intact. |

---

## 2. Public Page Inventory & Bilingual URL Mapping

| Page | Existing URL (Preserved) | English URL (`/en/`) | Hindi URL (`/hi/`) | Current Content Status |
| :--- | :--- | :--- | :--- | :--- |
| Homepage | `/` | `/en/` | `/hi/` | Bilingual hero/ticker/announcement/22-card slider; needs `/en/` & `/hi/` URL support |
| About Jambudweep | `/about` | `/en/about-jambudweep/` | `/hi/jambudweep-parichay/` | Mostly English → Needs full Hindi page copy |
| History of Hastinapur | `/history` | `/en/history-of-hastinapur/` | `/hi/hastinapur-ka-itihas/` | Timeline data partial → Needs bilingual narrative & verified dates |
| Gyanmati Mataji | `/gyanmati-mataji` | `/en/gyanmati-mataji/` | `/hi/gyanmati-mataji/` | English-heavy → Needs full Hindi biography & literary works summary |
| Spiritual Leaders | `/leaders` | `/en/leaders/` | `/hi/adhyatmik-margdarshak/` | English-heavy → Needs bilingual Sangh cards |
| Jambudweep Complex | `/jambudweep` | `/en/jambudweep/` | `/hi/jambudweep/` | English-heavy → Needs bilingual cosmology & architecture |
| 22 Heritage Locations | `/heritage/:slug` | `/en/heritage/:slug/` | `/hi/jain-virasat/:slug/` | Bilingual titles & summaries ready (`heritage22Data.json`); 15 photos pending approval |
| Virtual Tour | `/virtual-tour` | `/en/virtual-tour/` | `/hi/virtual-darshan/` | English UI → Needs Hindi UI & labels |
| Pilgrim & Visitor Guide | `/pilgrim-guide` | `/en/plan-your-visit/` | `/hi/hastinapur-yatra/` | English UI → Needs bilingual timings, routes, stay, food, FAQs |
| Jain Learning Centre | `/learn` & `/learn/:slug` | `/en/learn-jainism/` | `/hi/jain-dharma-seekhen/` | 10 bilingual articles already authored in `educationalArticles.js` |
| Jain Digital Library | `/jain-library` | `/en/jain-library/` | `/hi/jain-granth-sangrah/` | Bilingual titles in catalog; UI labels English-heavy |
| Bhajans & Pravachans | `/bhajans` | `/en/bhajans/` | `/hi/bhajans/` | Bilingual audio/video sections |
| Events & Festivals | `/events` | `/en/events/` | `/hi/dharmik-karyakram/` | Bilingual `eventsData.json` ready |
| Gallery | `/gallery` | `/en/gallery/` | `/hi/gallery/` | English UI → Needs Hindi labels |
| Sister Sites | `/sister-sites` | `/en/sister-sites/` | `/hi/sahayogi-tirth/` | Bilingual data & UI ready |
| Contact & Assistance | `/contact` | `/en/contact/` | `/hi/sampark/` | Needs Hindi form labels & labelled phone numbers |

---

## 3. Content Awaiting Institutional Approval (`⚠ NEEDS CLIENT VERIFICATION`)

1. **Official Darshan, Teen Lok & Nauka Vihar Timings** (winter/summer hours).
2. **Authorised Historical Timeline Dates** (1965–2015) and **Mataji's Official Works Count** (`350+` vs `450+`).
3. **15 Pending Temple Photographs** in `heritage22Data.json` (currently using `heritage-photo-pending.webp`).
4. **Department Labels for Phone Numbers** (`9520554138`, `9520554164`, `9520554171`, `9520554172`), **Dharamshala Room Rates**, and **`jambudweep.org` Domain Relationship**.
