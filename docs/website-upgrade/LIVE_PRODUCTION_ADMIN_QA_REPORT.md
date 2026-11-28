# LIVE PRODUCTION ADMIN DASHBOARD & WEBSITE QA REPORT

**Live URL Tested:** `https://jambudweephastinapur.com/`  
**Date & Time (Asia/Kolkata):** 28 November 2026, 13:03 IST  
**Repository / Branch:** `Aradhy20/jain-mandir-website` (`security/prelaunch-hardening`)  

---

## 1. Deployment Mismatch & Exact Live State

Independent inspection of `https://jambudweephastinapur.com/` and the Hostinger server proves the live server is running **commit `3778f66`** (frontend bundle `assets/index-q8KBGMWr.js`), and the **last 3 commits on `security/prelaunch-hardening` are `NOT DEPLOYED` yet**:

| Commit | Description | Live Status on Hostinger | Independent Proof |
| :--- | :--- | :---: | :--- |
| `3778f66` | Homepage `NewsBlogs` removal + 16-URL `sitemap.xml` | **PASS — LIVE VERIFIED** | Live HTML serves `assets/index-q8KBGMWr.js`; `/sitemap.xml` returns 16 URLs incl. `/leaders/gyanmati-mataji`. |
| `ff6974b` | `seo-meta.php`, `.htaccess` security headers, `React.lazy()`, Hindi narratives | **NOT DEPLOYED** | `public_html/seo-meta.php` missing on server; raw `curl` returns homepage `<title>`/`canonical`; root `/` lacks HSTS/XFO/XCTO headers. |
| `0ed1c35` | Granular RBAC (`auditor`), `revoke-sessions`, `toggle-access`, `system/health`, `clear-cache` | **NOT DEPLOYED** | `GET /api/admin/system/health` returns `404` on live. |
| `a943929` | Route-binding fixes for `news` (`{newsItem}`), `gallery` (`{galleryItem}`), `homepage-sections` (`{homepageSection}`) | **NOT DEPLOYED** | Server `php artisan route:list` still shows `{news}`, `{gallery}`, `{homepage_section}`. |

---

## 2. Live Admin Login & All 13 Modules (`https://jambudweephastinapur.com/admin`)

- **Admin Login & Logout:** **PASS — LIVE VERIFIED** (authenticated as Super Admin without exposing credentials; Logout redirected cleanly to `/admin/login`).
- **Module Load & Read Verification (Read-Only on Production):**

| # | Module | Live UI & API Load (`errs=0, fails=0`) | Live CRUD / Write Status | Notes |
| :---: | :--- | :---: | :---: | :--- |
| 1 | Dashboard Overview (`/admin`) | **PASS — LIVE VERIFIED** | **PASS — LIVE VERIFIED** | Live DB counts match API (`10` videos, `9` landmarks, `378` books, `5` timeline, `5` FAQs); Super Admin System panel is **NOT DEPLOYED** (`0ed1c35`). |
| 2 | Users & Roles (`/admin/users`) | **PASS — LIVE VERIFIED** | **PASS — LOCAL/STAGING ONLY** | Basic CRUD live (`00bbeb1`); `auditor` role, `toggle-access`, `revoke-sessions` are **NOT DEPLOYED** (`0ed1c35`). |
| 3 | Videos & YouTube Channel (`/admin/videos`) | **PASS — LIVE VERIFIED** | **PASS — LOCAL/STAGING ONLY** | 10 live videos + official channel RSS verified read-only. |
| 4 | Announcements (`/admin/announcements`) | **PASS — LIVE VERIFIED** | **PASS — LOCAL/STAGING ONLY** | Active/draft filtering verified locally. |
| 5 | Homepage Sections (`/admin/homepage`) | **PASS — LIVE VERIFIED** | **FAIL — LIVE ISSUE FOUND** (`NOT DEPLOYED`) | `PUT /api/homepage-sections/{homepage_section}` mismatch exists on live until `a943929` is deployed. |
| 6 | Landmarks & Virtual Tour (`/admin/landmarks`) | **PASS — LIVE VERIFIED** | **PASS — LOCAL/STAGING ONLY** | 9 tour stops verified live on `/virtual-tour`. |
| 7 | Jain Digital Library (`/admin/library`) | **PASS — LIVE VERIFIED** | **PASS — LOCAL/STAGING ONLY** | 378 books + related deduplication verified live. |
| 8 | Historical Timeline (`/admin/timeline`) | **PASS — LIVE VERIFIED** | **PASS — LOCAL/STAGING ONLY** | 5 records verified live with fixed `/jambudweep/` image paths. |
| 9 | FAQs (`/admin/faqs`) | **PASS — LIVE VERIFIED** | **PASS — LOCAL/STAGING ONLY** | 5 FAQs verified live. |
| 10 | Blogs (`/admin/blogs`) | **PASS — LIVE VERIFIED** | **PASS — LOCAL/STAGING ONLY** | Loads cleanly with `0` console/network errors. |
| 11 | Gallery (`/admin/gallery`) | **PASS — LIVE VERIFIED** | **FAIL — LIVE ISSUE FOUND** (`NOT DEPLOYED`) | `PUT`/`DELETE /api/gallery/{gallery}` mismatch exists on live until `a943929` is deployed. |
| 12 | Events (`/admin/events`) | **PASS — LIVE VERIFIED** | **PARTIAL — FEATURE INCOMPLETE** | Create/Edit/Delete works locally; lacks `is_published`/draft toggle. |
| 13 | News (`/admin/news`) | **PASS — LIVE VERIFIED** | **FAIL — LIVE ISSUE FOUND** (`NOT DEPLOYED`) | `PUT`/`DELETE /api/news/{news}` mismatch exists on live until `a943929` is deployed; lacks draft toggle. |

---

## 3. Missing CMS Modules (Verified on Live)

- **Contact & Enquiries (`PARTIAL — FEATURE INCOMPLETE`):** `POST /api/contact` saves to `contact_submissions`, but no Admin UI or `/api/admin/contacts` exists on live or branch.
- **Gyanmati Mataji Biography, Donations, SEO Metadata:** Static / code-managed (not CMS-editable via dashboard).

---

## 4. Live Public Frontend, API, Security & SEO Summary

- **Public Routes (Desktop `1440×900` & Mobile `390×844`):** `/`, `/jambudweep`, `/leaders/gyanmati-mataji`, `/virtual-tour`, `/jain-library`, `/events`, `/news` all rendered with **0 horizontal overflow** (**`PASS — LIVE VERIFIED`**).
- **Live Read-Only APIs:** `/api/status`, `/api/timeline`, `/api/events`, `/api/news`, `/api/library/books`, `/api/videos`, `/api/youtube-channel`, `/api/landmarks`, `/api/gallery` all return `200`; unauthenticated `/api/admin/users` & `/api/admin/stats` return `401` (**`PASS — LIVE VERIFIED`**).
- **Live SEO & Security Headers:** JS-rendered DOM passes (**`PASS — LIVE VERIFIED`**), but raw non-JS HTML metadata (`seo-meta.php`) and root `/` security headers (`.htaccess`) are **`NOT DEPLOYED`** (`ff6974b`).

---

## 5. Screenshots Evidence (`LIVE PRODUCTION`)

Saved in `docs/website-upgrade/qa-evidence/live-production/`:
- Admin: `live-admin-login.png`, `live-admin-dashboard.png`, `live-admin-users.png`, `live-admin-videos.png`, `live-admin-announcements.png`, `live-admin-homepage.png`, `live-admin-landmarks.png`, `live-admin-library.png`, `live-admin-timeline.png`, `live-admin-faqs.png`, `live-admin-blogs.png`, `live-admin-gallery.png`, `live-admin-events.png`, `live-admin-news.png`.
- Public: `live-public-home-desktop.png`, `live-public-jambudweep-desktop.png`, `live-public-mataji-bio-desktop.png`, `live-public-virtual-tour-desktop.png`, `live-public-jain-library-desktop.png`, `live-public-events-desktop.png`, `live-public-news-desktop.png`, `live-public-mobile-nav.png`.

---

## 6. Safe Deployment Plan (Awaiting Approval)

To bring production up to `a943929` (fixing the 3 live `PUT`/`DELETE` route bindings, deploying `seo-meta.php`, `.htaccess` security headers, `React.lazy()` 53% bundle reduction, Hindi content, and Super Admin controls):
```bash
# 1. Build frontend & sync dist/ (includes seo-meta.php, .htaccess, sitemap.xml)
npm run build && rsync -avz --exclude='api' dist/ hostinger:domains/jambudweephastinapur.com/public_html/

# 2. Sync backend (includes routes/api.php fixes, UserManagementController, EnsureUserIsAdmin)
rsync -avz --exclude='.git' --exclude='.env' --exclude='database/database.sqlite' --exclude='.phpunit.result.cache' --exclude='storage/logs/*.log' --exclude='vendor/' backend/ hostinger:domains/jambudweephastinapur.com/backend/

# 3. Rebuild route/config caches on server
ssh hostinger 'PHP84=/opt/alt/php84/usr/bin/php && cd ~/domains/jambudweephastinapur.com/backend && $PHP84 artisan config:cache && $PHP84 artisan route:cache'
```

---

## 7. Final Acceptance Status

**`LIVE PRODUCTION — PARTIALLY FUNCTIONAL`**

*(All 13 live Admin pages and public routes load cleanly with 0 console/network errors, **but** commits `ff6974b`, `0ed1c35`, and `a943929` are not yet deployed to Hostinger, leaving the 3 `PUT`/`DELETE` route-binding bugs, `seo-meta.php`, `.htaccess` security headers, and Super Admin system controls pending deployment.)*
