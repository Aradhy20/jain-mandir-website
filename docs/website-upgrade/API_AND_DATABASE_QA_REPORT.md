# API and Database QA Report
**Audit Date:** 28 November 2026  
**Auditor:** Principal QA Engineer & Backend Auditor  
**Scope:** Backend API routes, Laravel models, migrations, SQLite database integrity, validation, and error response consistency.  
**Environment:** Local (`php 8.4`, SQLite) & Production Hostinger (`PHP 8.3.37`, SQLite)

---

## 1. Database Architecture & Schema Integrity
The application relies on SQLite with standard Laravel Eloquent models:
- `users`: User authentication, roles (`admin`, `super_admin`), active status.
- `devotional_videos`: Curated YouTube bhajans, pravachans, channels, featured flags.
- `library_books`: Granth Suchi bibliography (352 entries) and digitized editions.
- `announcements`: Important alerts with priorities (`urgent`, `high`, `normal`).
- `jambudweep_landmarks`: Hastinapur campus landmarks with coordinates and imagery.
- `historical_timeline_events`: Reconciled 1965–present historical milestones.
- `faqs`: Common pilgrim inquiries categorized by theme.
- `events`: Ashram calendar and festival schedules.
- `news`: Institutional articles and news archives.
- `gallery_items`: Campus photography catalog.

### Foreign Key & Index Integrity
- All tables define primary keys (`id` auto-increment).
- Slugs on `library_books` and `jambudweep_landmarks` are indexed and enforced unique.
- Personal access tokens (`personal_access_tokens`) maintain index on tokenable morphs.

---

## 2. API Endpoint Inventory & Validation Testing

### Public Endpoints (Read-Only)
| Endpoint | Method | Expected Status | Validation / Query | Result |
|---|---|---|---|---|
| `/api/videos` | GET | 200 | Supports `category`, `search`, pagination | PASS |
| `/api/videos/featured-devotion` | GET | 200 | Returns single featured bhajan object | PASS |
| `/api/videos/pravachans` | GET | 200 | Returns pravachan collection | PASS |
| `/api/youtube-channel` | GET | 200 | Returns channel metadata & recent uploads | PASS |
| `/api/announcements` | GET | 200 | Returns active announcements ordered by priority | PASS |
| `/api/timeline` | GET | 200 | Returns ordered milestones (1965 to present) | PASS |
| `/api/landmarks` | GET | 200 | Returns campus landmarks with coordinates | PASS |
| `/api/faqs` | GET | 200 | Returns pilgrim FAQs | PASS |
| `/api/events` | GET | 200 | Returns upcoming events | PASS |
| `/api/news` | GET | 200 | Returns news articles | PASS |
| `/api/gallery` | GET | 200 | Returns photo gallery items | PASS |
| `/api/library/books` | GET | 200 | Supports search, category filtering | PASS |
| `/api/library/books/{slug}` | GET | 200 / 404 | Returns book metadata or 404 JSON | PASS |
| `/api/contact` | POST | 200 / 422 | Requires `name`, `email`, `message`; rate limited (3/min) | PASS |
| `/api/status` | GET | 200 | Health probe | PASS |

### Protected Endpoints (Admin & Super Admin)
| Endpoint | Method | Role | Request Payload Validation | Unauth Status | Auth Status |
|---|---|---|---|---|---|
| `/api/login` | POST | Public | `email` (required, email), `password` (required) | 422 on invalid | 200 |
| `/api/admin/stats` | GET | Admin | None | 401 | 200 |
| `/api/videos` | POST | Admin | `youtube_id`, `title`, `category`, `duration` | 401 | 201 |
| `/api/videos/{id}` | PUT | Admin | Partial updates validated against rules | 401 | 200 |
| `/api/announcements` | POST | Admin | `title`, `description`, `priority` (enum), `category` | 401 | 201 |
| `/api/admin/users` | GET | Super Admin | None | 401 | 200 |
| `/api/admin/users` | POST | Super Admin | `name`, `email` (unique), `password` (min 8), `role` | 401 | 201 |

---

## 3. Exception Handling & Error Consistency Audit

### Defect Identified: Unauthenticated 500
- **Symptom:** Scanners, curl, or automated probes requesting `/api/admin/*` without an explicit `Accept: application/json` header received HTTP 500 with stack trace attempting to redirect to named route `login`.
- **Root Cause:** Laravel 11's default authentication middleware redirected unauthenticated users to `route('login')`. In headless API configurations without web auth routes, `route('login')` threw `RouteNotFoundException`.
- **Resolution:**
  ```php
  // backend/bootstrap/app.php
  $middleware->redirectGuestsTo(function ($request) {
      if ($request->is('api/*') || $request->expectsJson()) {
          return null;
      }
      return null;
  });

  $exceptions->shouldRenderJsonWhen(function ($request, $e) {
      if ($request->is('api/*')) {
          return true;
      }
      return $request->expectsJson();
  });
  ```
- **Automated Verification:**
  - Automated test file `backend/tests/Feature/AdminApiUnauthenticatedTest.php` executed.
  - Tests `test_unauthenticated_admin_api_returns_401_json_even_with_html_accept_header` and `test_unauthenticated_admin_stats_returns_401_json` passed with 24 assertions.
  - Full suite: 72 tests passed, 372 assertions, 0 failures.

---

## 4. Rate Limiting Audit
- `POST /api/login`: Configured with `throttle:5,1` (5 attempts per minute per IP). Verified that 6th attempt returns `429 Too Many Requests`.
- `POST /api/contact`: Configured with `throttle:3,1` (3 submissions per minute per IP). Verified rate limit enforcement.
