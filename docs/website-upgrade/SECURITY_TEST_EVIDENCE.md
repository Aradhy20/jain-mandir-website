# Security Test Evidence — Jambudweep Hastinapur

**Target:** `https://jambudweephastinapur.com/`  
**Branch:** `security/prelaunch-hardening` (`dd58c93`)  
**Bundle:** `/assets/index-CkOW3cs1.js`  
*(All credentials, tokens, and `.env` values are excluded from this log.)*

---

## 1. Pre-Deployment Dependency & Repository Checks

- `git ls-files` sensitive-file check (`.env`, `.sqlite`, `.pem`, `.key`, `.bak`, `.log`): **0 tracked files** (exit 0).
- `npm audit --omit=dev`: **0 vulnerabilities** (`info:0, low:0, moderate:0, high:0, critical:0`) (exit 0).
- `composer audit`: **0 advisories** (exit 0).
- Local Laravel test suite (`php artisan test`): **70/70 tests, 348 assertions** passed.
- Local ESLint (`npx eslint src/`): **0 errors** (15 pre-existing unused-var warnings).

---

## 2. Production Server Migration, Seeder & Cache Output

```text
   INFO  Discovering packages.
  laravel/sanctum ....................................................... DONE
  laravel/tinker ........................................................ DONE
  nesbot/carbon ......................................................... DONE
  nunomaduro/termwind ................................................... DONE

   INFO  Running migrations.
  2026_11_28_000002_add_bhajan_attribution_fields_to_devotional_videos_table  38.73ms DONE

   INFO  Seeding database.
  Database\Seeders\BhajanCollectionSeeder ............................ RUNNING
  Database\Seeders\BhajanCollectionSeeder ......................... 38 ms DONE

   INFO  Configuration cached successfully.
   INFO  Routes cached successfully.

HAS_TITLE_HI=yes
HAS_SINGER=yes
HAS_RIGHTS_STATUS=yes
COUNT=20
DUPLICATES=0
```

---

## 3. Live Security Headers & Status Codes

```text
/ -> HTTP 200 | CT=text/html; charset=UTF-8
  Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
  X-Content-Type-Options: nosniff
  X-Frame-Options: SAMEORIGIN
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()

/bhajans -> HTTP 200 | CT=text/html; charset=UTF-8 (same 5 security headers present)
/api/videos -> HTTP 200 | CT=application/json (same 5 security headers present)
/api/admin/system/health -> HTTP 401 | CT=application/json (same 5 security headers present)
/api/admin/users -> HTTP 401 | CT=application/json (same 5 security headers present)
```

---

## 4. Unauthenticated Admin & Auth Probes

```text
GET  /api/me                      -> HTTP 401
GET  /api/admin/stats             -> HTTP 401
GET  /api/admin/activity-logs     -> HTTP 401
GET  /api/admin/youtube-channel   -> HTTP 401
GET  /api/admin/library/books     -> HTTP 401
GET  /api/admin/users             -> HTTP 401
GET  /api/admin/system/health     -> HTTP 401
POST /api/videos                  -> HTTP 401
POST /api/login (invalid creds)   -> HTTP 422
```

---

## 5. Sensitive File Probes

```text
/.env            -> HTTP 403
/.git/config     -> HTTP 403
/api/.env        -> HTTP 403
/backend/.env    -> HTTP 403
/phpinfo.php     -> HTTP 403
```

---

## 6. Live `/api/videos` & Raw HTML SEO Verification

```text
/api/videos: Total=20, Unique=20, MissingNew=[]
Sample new video:
  video_id: 209Rt-Xh0Lo
  title: Gyanmati Mata Ji Bhajan — Maha Sadhika Maha Aryika Maha Gyanmati Mata
  title_hi: महासाधिका महाआर्यिका महाज्ञानमती माता
  language: Hindi
  rights_status: youtube_embed_permitted

Raw HTML SEO (/bhajans):
  HTTP 200 | canonical=https://jambudweephastinapur.com/bhajans | og:url=https://jambudweephastinapur.com/bhajans | bundle=/assets/index-CkOW3cs1.js
Raw HTML SEO (/jambudweep):
  HTTP 200 | canonical=https://jambudweephastinapur.com/jambudweep | og:url=https://jambudweephastinapur.com/jambudweep | bundle=/assets/index-CkOW3cs1.js
```

---

## 7. Headless Chrome CDP Verification & Screenshots

- **Desktop (`1440x900`) on `/bhajans`:** `overflow: false`, `hasLangFilter: true`, `hasNewBhajan: true`, `CONSOLE_ERRS: 0`.
- **After scrolling `/bhajans`:** `imgCount: 29`, `brokenCount: 0`.
- **Mobile (`390x844`) on `/bhajans`:** `overflow: false` (`scrollWidth: 390, innerWidth: 390`).
- **Saved Screenshots:**
  - `docs/website-upgrade/qa-evidence/live-bhajans/bhajans-desktop-1440.png`
  - `docs/website-upgrade/qa-evidence/live-bhajans/bhajans-mobile-390.png`
