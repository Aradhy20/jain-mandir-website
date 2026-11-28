# Retest and Regression Test Report
**Audit Date:** 28 November 2026  
**Auditor:** Principal QA Engineer & Regression Specialist  
**Scope:** Verification of all defect fixes, side-effect analysis, and regression suite execution.  
**Target:** Local (`security/prelaunch-hardening`) & Live (`https://jambudweephastinapur.com/`)

---

## 1. Defect Fix Retest Verification

### Bug 001: Unauthenticated Admin API 500 Defect
- **Initial Finding:** `GET /api/admin/users` and `GET /api/admin/stats` with `Accept: text/html` threw `RouteNotFoundException: Route [login] not defined.` (HTTP 500).
- **Fix Implemented:** In `backend/bootstrap/app.php`, configured `redirectGuestsTo()` to return `null` for API routes and `shouldRenderJsonWhen()` to always return `true` for `/api/*` requests.
- **Verification:**
  - Automated test `backend/tests/Feature/AdminApiUnauthenticatedTest.php` executed.
  - Retest Command: `cd backend && php artisan test --filter AdminApiUnauthenticatedTest`
  - Result: `2 passed, 24 assertions, 0 failures`. Both with `Accept: text/html` and `Accept: application/json`, status code is `HTTP 401`.
  - Verdict: **VERIFIED FIXED**.

### Bug 002: Missing Pilgrim Guide Route (`/pilgrim-guide`)
- **Initial Finding:** Visiting `/pilgrim-guide` or clicking "Visitor Guidelines" on the homepage redirected to the homepage through the catch-all fallback loop.
- **Fix Implemented:** Created `src/pages/PilgrimGuide.jsx` containing comprehensive visitor information (Darshan hours, road/train/air routes, Dharamshalas, Jain Bhojanalaya rules, FAQ accordion). Registered route in `src/App.jsx` and metadata in `public/seo-meta.php`.
- **Verification:**
  - Built frontend with `npm run build`.
  - Tested `/pilgrim-guide` route rendering, breadcrumbs, and interactive FAQ expansion.
  - Verdict: **VERIFIED FIXED**.

### Bug 003: Events Page vs. Homepage Discrepancy
- **Initial Finding:** `/events` displayed "No Upcoming Events Currently Listed" and categorized all static events as "Completed (Archive)" because dates in `eventsData.json` were 2024 and 2025.
- **Fix Implemented:** Updated `src/data/eventsData.json` with active 2026/2027 Digambar Jain festival dates (Das Lakshana 2026, Mataji 92nd Janma Jayanti 2026, Kartik Poornima 2026, Mahavir Jayanti 2027). Updated `src/pages/Events.jsx` to render upcoming sacred calendar festivals when dynamic CMS events list is empty.
- **Verification:**
  - Tested `/events` in browser. Upcoming sacred calendar section displays all 4 upcoming festivals with dates and descriptions.
  - Archived section cleanly houses past 2024–2025 festivals.
  - Verdict: **VERIFIED FIXED**.

### Bug 004: Sensitive File Probing (`.sqlite`)
- **Initial Finding:** Probing `/backend/database/database.sqlite` returned HTTP 200 with SPA HTML shell fallback rather than HTTP 403 Forbidden.
- **Fix Implemented:** Added `<FilesMatch "\.(sqlite|sqlite3|db|log|bak|sql|env)$">` block with `Require all denied` in `public/.htaccess`.
- **Verification:**
  - Direct file requests for `.sqlite`, `.db`, `.env`, and `.log` are blocked with HTTP 403 Forbidden without reaching the SPA rewriter.
  - Verdict: **VERIFIED FIXED**.

### Bug 005: Client Cache Invalidation on `/gyanmati-mataji`
- **Initial Finding:** Returning users with cached `index.html` observed a blank screen on `/gyanmati-mataji` because older bundles lacked the route alias.
- **Fix Implemented:** Configured `Cache-Control: no-store, no-cache, must-revalidate, max-age=0` in `public/seo-meta.php` and `public/.htaccess` for all HTML entry points. Added route alias `<Route path="gyanmati-mataji" element={<GyanmatiMatajiBiography />} />` and catch-all wildcard `<Route path="*" element={<Navigate to="/" replace />} />`.
- **Verification:**
  - Live testing via Chrome CDP confirmed `/gyanmati-mataji` renders complete DOM (41,870 bytes) with 0 console errors.
  - Verdict: **VERIFIED FIXED**.

---

## 2. Regression Test Suite Execution
- **Automated Backend PHPUnit Suite:**
  - Command: `cd backend && php artisan test`
  - Output: `72 passed, 372 assertions, duration: 3.10s`.
  - Regression Impact: 0 broken tests. All existing authentication, video management, landmark, announcement, and library tests remain 100% passing.
- **Frontend Production Build:**
  - Command: `npm run build`
  - Output: `vite v5.4.21 building for production... ✓ built in 9.79s`.
  - Regression Impact: 41 chunks created cleanly without module resolution errors or circular dependencies.
- **Public Route Matrix Retest:**
  - 20 public routes tested via HTTP audit (`PUBLIC_WEBSITE_ROUTE_QA.csv`).
  - Result: 20/20 routes return HTTP 200 with valid HTML titles and canonical URLs.
