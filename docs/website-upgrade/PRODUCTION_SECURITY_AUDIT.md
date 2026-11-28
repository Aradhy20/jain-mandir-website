# Production Security Audit
**Audit Date:** 28 November 2026  
**Auditor:** Senior Application Security Tester & Code Auditor  
**Scope:** Dependency vulnerabilities, authentication barriers, OWASP Top 10 vulnerabilities, sensitive file protection, HTTP security headers, and input sanitization.  
**Target:** Local (`security/prelaunch-hardening`) & Live (`https://jambudweephastinapur.com/`)

---

## 1. Automated Dependency Audits
- **PHP Dependencies (`composer audit`):**
  - Result: `No security vulnerability advisories found.`
  - Severity Count: 0 Critical, 0 High, 0 Medium, 0 Low.
- **Node.js Production Dependencies (`npm audit --omit=dev`):**
  - Result: `found 0 vulnerabilities.`
  - Severity Count: 0 Critical, 0 High, 0 Medium, 0 Low.

---

## 2. Sensitive File & Path Probing Audit

| Targeted Path | Observed Live Behavior | Hardened Behavior (.htaccess) | Security Verdict |
|---|---|---|---|
| `/.env` | HTTP 403 Forbidden | HTTP 403 Forbidden | PASS |
| `/backend/.env` | HTTP 403 Forbidden | HTTP 403 Forbidden | PASS |
| `/backend/storage/logs/laravel.log` | HTTP 403 Forbidden | HTTP 403 Forbidden | PASS |
| `/backend/database/database.sqlite` | HTTP 200 (SPA HTML fallback, 0 DB bytes leaked) | HTTP 403 Forbidden | PASS (Explicit Deny Added) |
| `/database/database.sqlite` | HTTP 200 (SPA HTML fallback, 0 DB bytes leaked) | HTTP 403 Forbidden | PASS (Explicit Deny Added) |
| `/.git/` | HTTP 403 Forbidden | HTTP 403 Forbidden | PASS |

### Hardening Applied in `public/.htaccess`:
```apache
<FilesMatch "\.(sqlite|sqlite3|db|log|bak|sql|env)$">
    <IfModule mod_authz_core.c>
        Require all denied
    </IfModule>
    <IfModule !mod_authz_core.c>
        Order deny,allow
        Deny from all
    </IfModule>
</FilesMatch>
```

---

## 3. HTTP Security Headers Audit

| Header | Live Server Value | Recommended Practice | Status |
|---|---|---|---|
| `Strict-Transport-Security` | `max-age=31536000; includeSubDomains; preload` | 1 Year + Preload | PASS |
| `X-Content-Type-Options` | `nosniff` | `nosniff` | PASS |
| `X-Frame-Options` | `SAMEORIGIN` | `SAMEORIGIN` / `DENY` | PASS |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | `strict-origin-when-cross-origin` | PASS |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=()` | Restricted features | PASS |
| `Cache-Control` (HTML) | `no-store, no-cache, must-revalidate, max-age=0` | Prevents stale client SPA caching | PASS (Configured) |

---

## 4. OWASP Top 10 Security Evaluation

### 4.1 Broken Access Control (A01:2021)
- All mutation routes (`POST`, `PUT`, `DELETE` on `/api/videos`, `/api/announcements`, `/api/library/books`, `/api/events`, etc.) are protected behind Sanctum token authentication and `admin` middleware.
- User management and system health routes (`/api/admin/users`, `/api/admin/system/*`) are protected by `super_admin` middleware.
- Unauthenticated requests receive HTTP 401 Unauthenticated across all HTTP Accept variations.

### 4.2 Cryptographic Failures (A02:2021)
- Production enforces HTTPS with HTTP/2 and TLS 1.3.
- User passwords hashed using Bcrypt with standard work factor.
- Sensitive environment variables are kept out of version control and locked down on server file permissions (chmod 600).

### 4.3 Injection (A03:2021)
- SQL Injection: All database queries utilize Eloquent ORM or parameterized PDO statements. No raw unescaped SQL concatenation detected.
- XSS: React JSX automatically escapes dynamic values. Server-side metadata in `seo-meta.php` utilizes `htmlspecialchars(..., ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8')`.

### 4.4 Insecure Design & Rate Limiting (A04:2021)
- Login endpoint throttled at 5 attempts per minute to mitigate brute-force attacks.
- Contact form throttled at 3 submissions per minute to mitigate form spam.

### 4.5 Security Misconfiguration (A05:2021)
- `APP_DEBUG=false` verified in production environment.
- Directory listing disabled via `Options -Indexes` and `DirectorySlash Off`.

### 4.6 Server-Side Request Forgery (SSRF) (A10:2021)
- YouTube video metadata lookup restricts input to verified YouTube URL patterns and IDs (`v=` and `youtu.be`). Does not perform arbitrary URL fetching to internal hosts.
