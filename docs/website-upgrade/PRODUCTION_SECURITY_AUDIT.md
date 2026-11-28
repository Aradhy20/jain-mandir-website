# Production Security Audit — Jambudweep Hastinapur

**Live Website:** https://jambudweephastinapur.com/  
**Repository:** https://github.com/Aradhy20/jain-mandir-website  
**Branch:** `security/prelaunch-hardening` (`dd58c93`)  
**Audit Scope:** Pre-deployment, during-deployment, and post-deployment security verification for the Bhajan Collection release (`backend/`, `dist/`, Hostinger PHP 8.4 + SQLite, `.htaccess`, `seo-meta.php`, and `/bhajans` live UI).  
**Final Security Status:** **PASS WITH CONDITIONS**

---

## 1. Executive Summary

The approved Bhajan Collection deployment was executed under controlled checkpoints with an off-webroot backup on Hostinger, zero leaked secrets in Git, zero dependency vulnerabilities (`npm audit --omit=dev` = 0, `composer audit` = 0), tightened SQLite file permissions (`640`), verified `.htaccess` security headers, and strict unauthenticated rejection (`401`/`403`) on all protected admin APIs and sensitive files.

The overall status is **PASS WITH CONDITIONS** (not an unconditional `PASS`) due to two low-severity hardening items observed during testing:
1. Requests to non-existent sensitive paths such as `/database/database.sqlite` or `/storage/logs/laravel.log` fall through `.htaccess` SPA routing to `seo-meta.php` and return `HTTP 200` (`text/html`) rather than explicit `403`/`404` status codes (no raw SQLite or log content is exposed).
2. During initial deployment, `bootstrap/cache/packages.php` on the server referenced a dev-only provider (`Laravel\Pail\PailServiceProvider`) until `bootstrap/cache/*.php` was cleared and regenerated via `php artisan package:discover`. Deployment exclusions should ensure `bootstrap/cache/*.php` is never synced from a dev environment.

---

## 2. Pre-Deployment Security Checks

| Check | Scope / Method | Result |
| :--- | :--- | :--- |
| Tracked sensitive files | `git ls-files` for `.env`, `.sqlite`, `.pem`, `.key`, `.bak`, `.log` | **PASS** — 0 tracked sensitive files |
| Frontend dependencies | `npm audit --omit=dev` | **PASS** — 0 vulnerabilities (`info:0, low:0, moderate:0, high:0, critical:0`) |
| Backend dependencies | `composer audit` | **PASS** — 0 advisories |
| Server `.env` & debug mode | SSH inspection of `~/domains/jambudweephastinapur.com/backend/.env` | **PASS** — `APP_ENV=production`, `APP_DEBUG=false`, permissions `600` |
| SQLite file permissions | SSH inspection & hardening on `database/database.sqlite` | **PASS** — tightened from `664` to `640` |
| Off-webroot backup | `~/backups/jambudweep-20261128-*` outside `public_html` | **PASS** — `database.sqlite.bak` (824K), `backend-app.tar.gz` (45K), `public-html-core.tar.gz` (2.8M) |

---

## 3. Deployment & Database Integrity Verification

| Step | Action | Result |
| :--- | :--- | :--- |
| Git & Build | Pushed `dd58c93` to `origin/security/prelaunch-hardening`; ran `npm run build` | **PASS** — built `dist/assets/index-CkOW3cs1.js` (336.72 kB / 103.52 kB gzip) |
| File Sync | Synced `backend/` (excluding `.env`, `database.sqlite`, `vendor/`, logs) and `dist/` (excluding `api/`) | **PASS** — `BACKEND_SYNC_OK`, `FRONTEND_SYNC_OK` |
| Package Discovery | Cleared stale `bootstrap/cache/*.php` and ran `php artisan package:discover` | **PASS** — discovered `laravel/sanctum`, `laravel/tinker`, `nesbot/carbon`, `nunomaduro/termwind` |
| Migration & Seeder | `php artisan migrate --force` and `BhajanCollectionSeeder --force` | **PASS** — `2026_11_28_000002_add_bhajan_attribution_fields_to_devotional_videos_table` applied (38.73ms); seeder completed (38ms) |
| Config & Route Cache | `php artisan config:cache` and `php artisan route:cache` | **PASS** — cached cleanly |
| Database Verification | Schema & record check on `devotional_videos` | **PASS** — `title_hi`, `singer`, `rights_status` columns present; `COUNT=20`; `DUPLICATES=0` |

---

## 4. Post-Deployment Live Security Verification

### 4.1 Security Headers (Live HTTPS)
Verified on `/`, `/bhajans`, `/api/videos`, `/api/admin/system/health`, and `/api/admin/users`:
- `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload`
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: SAMEORIGIN`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`

### 4.2 Sensitive File & Path Probes
- `/.env` → **HTTP 403**
- `/.git/config` → **HTTP 403**
- `/api/.env` → **HTTP 403**
- `/backend/.env` → **HTTP 403**
- `/phpinfo.php` → **HTTP 403**
- `/backend/database/database.sqlite`, `/database/database.sqlite`, `/storage/logs/laravel.log` → **HTTP 200** returning `text/html` (`<!DOCTYPE html>` SPA fallback via `seo-meta.php`); zero raw database bytes or log lines exposed.

### 4.3 Authentication & Authorization (Unauthenticated Live Probes)
All protected admin endpoints and mutation routes rejected unauthenticated requests:
- `GET /api/me` → **HTTP 401**
- `GET /api/admin/stats` → **HTTP 401**
- `GET /api/admin/activity-logs` → **HTTP 401**
- `GET /api/admin/youtube-channel` → **HTTP 401**
- `GET /api/admin/library/books` → **HTTP 401**
- `GET /api/admin/users` → **HTTP 401**
- `GET /api/admin/system/health` → **HTTP 401**
- `POST /api/videos` → **HTTP 401**
- `POST /api/login` (invalid credentials) → **HTTP 422** (protected by `throttle:5,1`)

*(Note: Role-based Super Admin / Admin / Editor matrix and authenticated CRUD flows were verified locally via `php artisan test` — 70/70 tests, 348 assertions — prior to deployment; live production user accounts and data were not modified during this audit.)*

### 4.4 Live Bhajan Collection & SEO Verification
- `GET /api/videos`: **20** unique published videos (`Total=20, Unique=20, MissingNew=[]`), including all 10 newly seeded Encyclopedia bhajans with `title_hi`, `singer`, `lyricist`, `language`, and `rights_status`.
- Raw `curl` HTML on `/bhajans` and `/jambudweep`: `seo-meta.php` injects route-specific `<title>`, `<link rel="canonical">`, `og:url`, and active bundle `/assets/index-CkOW3cs1.js`.
- Headless Chrome CDP on `https://jambudweephastinapur.com/bhajans`:
  - Desktop (`1440x900`): `overflow: false`, `hasLangFilter: true`, `hasNewBhajan: true`, `CONSOLE_ERRS: 0`.
  - Lazy-loaded thumbnails after scroll: `imgCount: 29`, `brokenCount: 0`.
  - Mobile (`390x844`): `overflow: false` (`scrollWidth: 390, innerWidth: 390`).

---

## 5. Conditions & Recommendations
1. **Explicitly deny `.sqlite` and `.log` paths in `.htaccess`:** Add `<FilesMatch "\.(sqlite|sqlite3|db|log|bak|sql)$">` deny rules in `public/.htaccess` so probes to `/database/database.sqlite` or `/storage/logs/laravel.log` return `HTTP 403` instead of SPA fallback `HTTP 200`.
2. **Exclude `bootstrap/cache/*.php` from backend syncs:** Always exclude `bootstrap/cache/*.php` during deployment and regenerate via `php artisan package:discover` on the target server.

---

**Audit Verdict:** **PASS WITH CONDITIONS**
