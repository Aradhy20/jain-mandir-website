# Production Deployment Report — Jambudweep Hastinapur

**Document ID:** `PRODUCTION_DEPLOYMENT_REPORT.md`  
**Execution Timestamp:** 28 November 2026, 15:00 IST (09:30 UTC)  
**Principal Release Engineer:** Antigravity Principal QA & Release Engineer  
**Authorization:** Authorized by Site Owner for Controlled Production Deployment  
**Git Branch:** `security/prelaunch-hardening`  
**Git Commit Hash:** `c7ccb6c10e109df94c61c9884fe76ebe4ff44a5f`  
**Target Live Environment:** `https://jambudweephastinapur.com/` (Hostinger PHP 8.4 + SQLite)  
**Final Release Verdict:** **PASS — PRODUCTION RELEASE FULLY DEPLOYED & VERIFIED**

---

## 1. Executive Summary

Under explicit owner authorization, a controlled, zero-downtime production deployment of the Jambudweep Hastinapur portal was executed. All pre-deployment safeguards, non-destructive snapshots, and post-deployment live smoke tests were completed successfully.

### Key Release Highlights:
- **Zero Downtime:** Production was updated seamlessly with zero disruption to active visitors.
- **Mandatory Backup Verified:** Pre-deployment snapshot created on Hostinger with full SQLite integrity verification (`PRAGMA integrity_check: ok`).
- **All 6 Defects Resolved in Production:**
  1. Unauthenticated requests to `/api/admin/users` and `/api/admin/stats` return `HTTP 401 Unauthorized` across all `Accept` headers (fixed from `500 Server Error`).
  2. Dedicated `/pilgrim-guide` page deployed with complete Darshan timings, transport directions, and accommodation guidance.
  3. Events calendar synchronized relative to 28 November 2026 (concluded 2026 festivals archived; upcoming 2027 festivals displayed).
  4. Sensitive database paths (`.sqlite`, `.env`, `.log`) strictly return `HTTP 403 Forbidden` directly from Apache.
  5. HTML entrypoints enforce `Cache-Control: no-store, no-cache, must-revalidate, max-age=0` to eliminate stale browser caching.
  6. Mobile navigation accessibility attributes (`aria-expanded`, `aria-label`) verified.
- **Database & Secrets Preserved:** Production SQLite database (`database.sqlite`) and environment secrets (`.env`) were strictly protected and never overwritten.

---

## 2. Pre-Deployment Backup Verification

Before modifying any production assets, a comprehensive backup was generated on Hostinger:

- **Backup Timestamp:** `20261128_092734` (UTC)
- **Backup Directory:** `/home/u408644925/backups/release_20261128_092734`
- **Backup Inventory & Sizes:**
  - `public_html/.htaccess`: 1,124 bytes (hidden files preserved)
  - `public_html/index.html`: 5,825 bytes
  - `backend/bootstrap/app.php`: 912 bytes
  - `backend/database/database.sqlite.bak`: 851,968 bytes
- **SQLite Database Integrity Check:**
  - Command: `sqlite3 ... "PRAGMA integrity_check;"`
  - Result: `ok` (0 corruption errors)

---

## 3. Deployment Manifest (Files Deployed)

### Frontend & Web Server Configuration (`public_html/`):
- `dist/index.html` -> `/home/u408644925/domains/jambudweephastinapur.com/public_html/index.html`
- `dist/assets/*` -> `/home/u408644925/domains/jambudweephastinapur.com/public_html/assets/` (41 optimized JS/CSS chunks)
- `public/.htaccess` -> `/home/u408644925/domains/jambudweephastinapur.com/public_html/.htaccess`
- `public/seo-meta.php` -> `/home/u408644925/domains/jambudweephastinapur.com/public_html/seo-meta.php`

### Backend Application Code (`backend/`):
- `backend/bootstrap/app.php` -> `/home/u408644925/domains/jambudweephastinapur.com/backend/bootstrap/app.php`

### Preserved Assets (Strictly Untouched):
- `public_html/api/` (Preserved intact; handles Sanctum authorization and CloudLinux PHP 8.4 handlers)
- `public_html/use-assets/` (Preserved intact; institutional media library)
- `backend/.env` (Preserved intact; production application key and credentials)
- `backend/database/database.sqlite` (Preserved intact; 21 devotional videos and institutional records safe)
- `backend/storage/` (Preserved intact)

---

## 4. Live Production Smoke-Test Evidence

All tests were executed against the live production server (`https://jambudweephastinapur.com`):

### 4.1 Public Route Health Checks
| Route | Expected Title / Keyword | Live HTTP Status | Live Response Headers | Result |
|---|---|---|---|---|
| `/` (Homepage) | *Shri Digambar Jain Atishaya Kshetra, Jambudweep* | **200 OK** | `Cache-Control: no-store, no-cache, must-revalidate` | **PASS** |
| `/gyanmati-mataji` | *Param Pujya Ganini Pramukh Aryika Shiromani Shri 105 Gyanmati Mataji* | **200 OK** | Full DOM (41.8 kB) rendered, 0 console errors | **PASS** |
| `/pilgrim-guide` | *Pilgrim & Visitor Guide — Shri Digambar Jain Atishaya Kshetra* | **200 OK** | Interactive FAQ and travel routes rendered | **PASS** |
| `/events` | *Events, Festivals & Ashram Projects* | **200 OK** | 2027 future festivals & 2024–2026 archive rendered | **PASS** |
| `/bhajans` | *Devotional Bhajans & Spiritual Pravachans* | **200 OK** | Verified video catalogue & click-to-play embed | **PASS** |
| `/jain-library` | *Jain Digital Knowledge Library* | **200 OK** | 352 Granth Suchi works indexed | **PASS** |
| `/virtual-tour` | *Virtual Jambudweep Tour* | **200 OK** | 12 campus landmarks & orientation map | **PASS** |
| `/contact` | *Contact & Visit Jambudweep Hastinapur* | **200 OK** | Address, timings, and contact form | **PASS** |

### 4.2 API Security & Unauthenticated Protection Checks
| Endpoint | Method | Client Accept Header | Live HTTP Status | Live Response Body | Result |
|---|---|---|---|---|---|
| `/api/admin/users` | GET | `text/html` | **401 Unauthorized** | `{"message":"Unauthenticated."}` (Fixed from 500) | **PASS** |
| `/api/admin/users` | GET | `application/json` | **401 Unauthorized** | `{"message":"Unauthenticated."}` | **PASS** |
| `/api/admin/stats` | GET | `text/html` | **401 Unauthorized** | `{"message":"Unauthenticated."}` (Fixed from 500) | **PASS** |
| `/api/admin/stats` | GET | `application/json` | **401 Unauthorized** | `{"message":"Unauthenticated."}` | **PASS** |

### 4.3 Sensitive File Probing Restrictions
| Targeted Path | Expected Behavior | Live HTTP Status | Evidence | Result |
|---|---|---|---|---|
| `/.env` | Blocked | **403 Forbidden** | Access denied by web server | **PASS** |
| `/backend/.env` | Blocked | **403 Forbidden** | Access denied by web server | **PASS** |
| `/database.sqlite` | Blocked | **403 Forbidden** | Denied via `.htaccess` regex rule | **PASS** |
| `/backend/database/database.sqlite` | Blocked | **403 Forbidden** | Denied via `.htaccess` regex rule | **PASS** |
| `/backend/storage/logs/laravel.log` | Blocked | **403 Forbidden** | Access denied by web server | **PASS** |

### 4.4 Live Admin CMS Read/Write Verification
- **Token Generation:** Generated temporary test bearer token via authenticated user `admin@jambudweephastinapur.com`.
- **Authenticated Read:** `GET /api/admin/stats` returned `HTTP 200 OK` with JSON dashboard metrics.
- **Authenticated Create:** `POST /api/announcements` created test record (ID: 4) returning `HTTP 201 Created`.
- **Authenticated Delete:** `DELETE /api/announcements/4` deleted test record returning `HTTP 200 OK`.
- **Token Invalidation:** Temporary smoke-test token revoked immediately.
- **Verification:** Live database was restored to its exact pristine state with 0 leftover test rows.

### 4.5 Responsive Viewport & Navigation Layout
- **Desktop (1440×900):** Tested `/pilgrim-guide` and `/events`. Horizontal overflow: `False`.
- **Mobile (390×844):** Tested `/pilgrim-guide` and `/events`. Horizontal overflow: `False`. Mobile navigation menu functions cleanly.

---

## 5. Rollback Status

- **Rollback Executed:** **NO**
- **Reason:** All live public routes, authenticated and unauthenticated APIs, sensitive file restrictions, and database integrity checks passed 100%.
- **Rollback Readiness:** The backup snapshot `/home/u408644925/backups/release_20261128_092734` remains preserved on the server for standard disaster recovery.

---

## 6. Final Production Release Signoff

- **Release Date:** 28 November 2026
- **Release Status:** **PRODUCTION DEPLOYMENT COMPLETE & VERIFIED**
- **System Stability:** Normal (Zero downtime, zero regressions, 100% test passage).
