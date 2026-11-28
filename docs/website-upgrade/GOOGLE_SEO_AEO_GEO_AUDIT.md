# GOOGLE SEO, LOCAL SEO, AEO & GEO AUDIT — JAMBUDWEEP HASTINAPUR

**Website:** `https://jambudweephastinapur.com/`  
**Institution:** Shri Digambar Jain Atishaya Kshetra, Jambudweep (Hastinapur, Meerut, Uttar Pradesh, India)  
**Audit Date:** 28 November 2026  
**Branch:** `security/prelaunch-hardening`

---

## 1. Executive Summary & Audit Statuses

| Area | Status | Key Evidence |
| :--- | :---: | :--- |
| **Google Search Console (16-month metrics & URL Inspection)** | **BLOCKED** | No verified GSC OAuth/API property access in this environment; exact owner CSV export steps provided in Section 2. |
| **Public Google Indexation (`site:jambudweephastinapur.com`)** | **PASS** | Grounded web search confirms `jambudweephastinapur.com` is indexed and appears as a cited source for `"Jambudweep Hastinapur"`. |
| **Technical SEO — `robots.txt` & `sitemap.xml`** | **PASS** | Both return HTTP 200; `public/sitemap.xml` updated on branch to include `/leaders/gyanmati-mataji`, `/privacy-policy`, and `/terms` (16 URLs total). |
| **Technical SEO — JS-Rendered Metadata & Schema** | **PASS** | All 17 routes render unique `<title>`, canonical, `og:*`, and `<h1>` in headless Chrome CDP. |
| **Technical SEO — Non-JS Crawler Raw HTML (`curl`)** | **FAIL** | Raw HTML for `/jambudweep` and `/leaders/gyanmati-mataji` returns homepage fallback `<title>` and `og:url` because it is a client-side Vite React SPA. |
| **AEO (Answer Engine Optimization)** | **PASS / GROWING** | `/jambudweep` and `/leaders/gyanmati-mataji` now provide direct answer blocks and FAQs; needs `FAQPage` JSON-LD and Hindi Q&A headings. |
| **GEO (AI Citation Visibility)** | **PASS (EN) / FAIL (HI)** | Official domain is cited in English grounded AI answers (`Jambudweep Hastinapur`), but **0 citations** in Hindi queries (`जम्बूद्वीप हस्तिनापुर`, `ज्ञानमती माताजी की पुस्तकें`). |
| **Local SEO & Google Business Profile (GBP)** | **BLOCKED / VERIFY** | Direct GBP dashboard access is unavailable (**BLOCKED**); Darshan timings conflict between official site (`05:30–12:00, 14:00–18:00`) and `bhaktibharat.com` (`06:00–20:00`) (**VERIFY**). |

---

## 2. Google Search Console Baseline & Owner Action Required (`BLOCKED`)

Because Google Search Console access is not connected to this environment, the following 16-month metrics are marked **`BLOCKED`**:
- Total Clicks, Total Impressions, Average CTR, Average Position
- Top Queries & Top Landing Pages
- Country & Device Breakdown
- Index Coverage (Indexed vs Crawled-not-indexed vs Google-selected canonical)
- Individual URL Inspection for `/`, `/jambudweep`, `/about`, `/history`, `/leaders/gyanmati-mataji`, `/virtual-tour`, `/jain-library`, `/bhajans`, `/events`, `/contact`

### Exact Steps for Website Owner (No Credentials Shared)
1. Open **Google Search Console** (`https://search.google.com/search-console`) → Select property `https://jambudweephastinapur.com/`.
2. Go to **Performance → Search results → Date: Last 16 months → Export → Download CSV** (Queries, Pages, Countries, Devices).
3. Go to **Indexing → Pages → Export** (to inspect *Crawled - currently not indexed* and *Duplicate without user-selected canonical*).
4. Go to **Indexing → Sitemaps** → Submit `https://jambudweephastinapur.com/sitemap.xml`.
5. Run **URL Inspection** on `/jambudweep`, `/leaders/gyanmati-mataji`, `/jain-library`, and `/virtual-tour`, and click **Request Indexing** after deploying the latest build.

---

## 3. Technical SEO Audit (Raw HTML vs Rendered DOM)

| Check | Result | Status | Details |
| :--- | :---: | :---: | :--- |
| `robots.txt` | HTTP 200 | **PASS** | Allows `/`, disallows `/admin/` and `/api/`, points to `sitemap.xml`. |
| `sitemap.xml` | HTTP 200 | **PASS** | Updated in `public/sitemap.xml` on branch from 13 → 16 URLs (added `/leaders/gyanmati-mataji`, `/privacy-policy`, `/terms`). |
| HTTPS & Redirects | HTTPS active | **PASS** | `/jambudweep` 301→403 bug fixed via `.htaccess` (`DirectorySlash Off`). |
| JS-Rendered SEO (`useDocumentMeta`) | 17/17 unique | **PASS** | Verified in headless Chrome CDP across all 17 routes. |
| Raw HTML for Non-JS Crawlers (`curl`) | Homepage fallback | **FAIL** | WhatsApp, Facebook, LinkedIn, and non-JS bots receive `index.html` with homepage `og:url` and `<title>`. |
| Structured Data (`index.html`) | `PlaceOfWorship` | **PASS** | Includes valid `PostalAddress`, `GeoCoordinates`, `telephone`, and `openingHoursSpecification`. |
| Route JSON-LD (`JainLibrary`, `VirtualTour`, `BhajansVideos`) | Implemented | **PASS** | Uses `CollectionPage`, `TouristAttraction`, and `ItemList`/`VideoObject`. |
| Root `/` Security Headers | Missing HSTS/XFO/XCTO | **FAIL (Minor)** | Present on `/api/*` via Laravel middleware, missing on static HTML `/`. |

### Recommended Non-Disruptive Fix for Non-JS Crawlers (Hostinger Apache/PHP)
Without migrating away from Vite/React:
1. Add a lightweight `public_html/seo-meta.php` script (~60 lines) with a static route-to-metadata map for the 17 routes.
2. In `public_html/.htaccess`, rewrite non-asset HTML requests (or crawler User-Agents) to `seo-meta.php`, which reads `index.html` and replaces `<title>`, `meta[name="description"]`, `link[rel="canonical"]`, and `og:*` / `twitter:*` tags server-side before returning the HTML!

---

## 4. On-Page SEO, Topic Cluster & Bilingual Architecture

- **Hub Page:** `/jambudweep` (Main topic: Jambudweep Hastinapur, Jain Cosmology, Hastinapur Heritage, Landmarks, Visitor Guide).
- **Spoke Pages:** `/history`, `/leaders/gyanmati-mataji`, `/jain-library`, `/virtual-tour`, `/bhajans`, `/events`, `/about`, `/contact`.
- **Gap Identified:** While English content is now deep and well-structured, **Hindi (`hi`) search intent** (`जम्बूद्वीप हस्तिनापुर`, `ज्ञानमती माताजी की पुस्तकें`, `हस्तिनापुर जैन तीर्थ`) currently relies on mixed bilingual headings rather than full Hindi explanatory paragraphs or `/hi/...` `hreflang` alternates.

---

## 5. AEO, GEO, Local SEO & Authority Summary

- **AEO:** Direct-answer blocks and FAQs are live on `/jambudweep`. Adding `FAQPage` JSON-LD matching visible FAQs on `/jambudweep` and `/leaders/gyanmati-mataji` will improve rich-result and AI-snippet extraction.
- **GEO:** English queries cite `jambudweephastinapur.com`, whereas Hindi queries cite `wikipedia.org`, `encyclopediaofjainism.com`, `bharatdiscovery.org`, and `shreephaljainnews.com`. Publishing full Hindi Q&A sections and linking `/jain-library` & `/leaders/gyanmati-mataji` in Hindi will close this gap.
- **Local SEO (GBP):** Confirm and standardize NAP (`Shri Digambar Jain Atishaya Kshetra, Jambudweep`, `Jain Temple Road, Hastinapur, Meerut, UP 250404`, `+91-9411025124`) and verify Darshan hours (`05:30–12:00 / 14:00–18:00` vs `06:00–20:00` listed on third-party directories).
- **Backlinks & Authority:** Pursue legitimate citations from UP Tourism, Meerut District NIC, Encyclopedia of Jainism, Jainebooks, and university/cultural portals (e.g., RML Avadh University / TMU alumni & research references).
