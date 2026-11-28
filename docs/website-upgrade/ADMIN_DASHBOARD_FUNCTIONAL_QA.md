# ADMIN DASHBOARD & FRONTEND FUNCTIONAL QA REPORT

**Project:** Jambudweep Hastinapur (`https://jambudweephastinapur.com/`)  
**Branch:** `security/prelaunch-hardening`  
**Audit Date:** 28 November 2026  

---

## 1. Executive Summary

A full-stack functional QA audit was executed across all **13 Admin Dashboard modules**, Laravel API endpoints, SQLite persistence, role-based access control (RBAC), and public frontend synchronization.

- **Automated Backend Suite (`php artisan test`):** **70 passed / 70 tests, 348 assertions** (`3019ms`) — including end-to-end CRUD + public sync tests in `AdminDashboardCrudE2ETest.php` and granular RBAC tests in `UserManagementTest.php`.
- **Admin Browser Verification (13 Modules):** All 13 routes (`/admin`, `/admin/users`, `/admin/videos`, `/admin/announcements`, `/admin/homepage`, `/admin/landmarks`, `/admin/library`, `/admin/timeline`, `/admin/faqs`, `/admin/blogs`, `/admin/gallery`, `/admin/events`, `/admin/news`) rendered with **0 JS console errors** and **0 failed network requests**.
- **Real Bugs Discovered & Fixed During E2E Testing:**
  - `routes/api.php` `apiResource('news', ...)`, `apiResource('gallery', ...)`, and `apiResource('homepage-sections', ...)` had route parameter mismatches (`{news}` vs `$newsItem`, `{gallery}` vs `$galleryItem`, `{homepage_section}` vs `$homepageSection`) causing silent no-op `PUT`/`DELETE` requests. Fixed via explicit `->parameters([...])` bindings and verified with passing E2E tests.

---

## 2. Module-by-Module Findings & Limitations

### Fully CMS-Managed Modules (`PASS`)
- **Dashboard Overview (`/admin`):** Real-time DB counts via `/api/admin/stats` + Super Admin System Health & Activity Logs.
- **Users, Roles & Access Control (`/admin/users`):** Full CRUD, `super_admin` / `admin` / `editor` / `auditor` / `user` roles, suspend/restore access, force logout (revoke tokens), and self-protection guards.
- **YouTube & Bhajans (`/admin/videos`):** Metadata lookup, video ID validation, publish/featured/verified toggles, official channel RSS refresh & import.
- **Digital Library (`/admin/library`):** 378 records, cover/PDF upload, external Jainebooks URLs, publish/unpublish, related-work deduplication.
- **Landmarks & Virtual Tour (`/admin/landmarks`):** 9 tour stops, display order, `tour_enabled`, public `/virtual-tour` sync.
- **Announcements, Timeline, FAQs, Blogs, Gallery, Events, News, Homepage Sections:** All verified via CRUD E2E tests and browser module checks.

### Partially CMS-Managed or Missing CMS UI (`PARTIAL` / `NOT APPLICABLE`)
1. **Contact & Enquiry Management (`PARTIAL` — Backend only):** `POST /api/contact` validates, sanitizes XSS, and persists to `contact_submissions`, but there is **no Admin UI (`ManageContacts.jsx`) or `/api/admin/contacts` endpoint** to view or mark enquiries as read.
2. **Gyanmati Mataji Biography (`/leaders/gyanmati-mataji` & `/leaders`):** Static React/JSON content (`GyanmatiMatajiBiography.jsx`, `leadersData.json`); only `/history` timeline milestones are CMS-managed (`ManageTimeline`).
3. **Donations Management (`/donations`):** Static Trust Verification Notice; no payment gateway or transaction CMS.
4. **SEO Management:** Route metadata managed in code (`public/seo-meta.php` allowlist + `useDocumentMeta`), not in an Admin UI.
5. **Events & News Publish Toggle (`PARTIAL`):** `EventController` and `NewsController` support full Create/Edit/Delete and sync to `/events` and `/news`, but lack a `status`/`is_published` draft toggle (unlike `Blog`, `Announcement`, `DevotionalVideo`, `LibraryBook`).

---

## 3. Screenshots Evidence

Captured in `docs/website-upgrade/qa-evidence/admin/`:
- `dashboard.png`, `users.png`, `videos.png`, `announcements.png`, `homepage.png`, `landmarks.png`, `library.png`, `timeline.png`, `faqs.png`, `blogs.png`, `gallery.png`, `events.png`, `news.png`.

---

## 4. Final Acceptance Decision

**PARTIALLY FUNCTIONAL — FIXES REQUIRED** *(before claiming 100% no-code CMS coverage)*

**Reason:** All 13 existing Admin CMS modules, RBAC, and CRUD workflows pass (including the 3 route-binding fixes on `news`, `gallery`, and `homepage-sections`), **but** Contact Enquiries (`contact_submissions` viewer), Gyanmati Mataji Biography, Donations, and SEO metadata do not yet have Admin Dashboard UIs, and Events/News lack draft/publish toggles. In addition, the latest commits (`ff6974b` and `0ed1c35` + route-binding fix) are on `security/prelaunch-hardening` locally and awaiting approval to deploy to Hostinger.
