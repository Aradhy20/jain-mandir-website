# Devotional CMS & Functional Test Report

**Target:** Devotional Video Management & Homepage Integration  
**Branch:** `security/prelaunch-hardening`  
**Test Suite:** Automated PHPUnit (`70 tests`), ESLint (`0 errors`), Headless Chrome CDP, and API contract tests.

---

## 1. Automated Test Execution Summary

| Suite / Test Group | Command | Assertions / Coverage | Status |
| :--- | :--- | :--- | :--- |
| Backend Core & API Tests | `cd backend && php artisan test` | 70 tests passed, 348 assertions | **PASS** |
| Frontend ESLint Check | `npx eslint src/components/Home/...` | 0 errors, 0 warnings | **PASS** |
| Production Bundle Build | `npm run build` | Built in 9.98s, 0 bundle errors | **PASS** |
| Multi-Viewport Visual QA | Headless Chrome CDP (1440, 1366, 768, 390) | 4 viewport screenshots captured | **PASS** |
| Safe Click-to-Play Embed | Headless Chrome event simulation | Verified `youtube-nocookie.com` iframe | **PASS** |

---

## 2. API Contract & CMS Workflow Verification

### 2.1 Public Devotional Endpoints
- `GET /api/videos/featured-devotion`:
  - Returns `200 OK` with JSON payload containing: `id`, `video_id`, `title`, `title_hi`, `category`, `singer`, `lyricist`, `composer`, `dedicated_to`, `language`, `attribution`, `duration`, `thumbnail_url`, `rights_status`, and `is_featured`.
  - Fallback logic selects highest-priority verified bhajan dedicated to Gyanmati Mataji if no daily flag is set.
- `GET /api/videos/featured-bhajan`:
  - Maintained as an active alias returning identical JSON payload for seamless backward compatibility.
- `GET /api/videos`:
  - Supports filtering by `category`, `search`, `language`, and `homepage_only`.

### 2.2 Admin CMS Workflows (`/admin/videos`)
- **Add / Validate YouTube Video:**
  - `POST /api/videos/lookup-metadata`: Server extracts video ID from URL using regex, issues server-side oEmbed query, checks against database for duplicates, and pre-fills title and author.
- **Set as Homepage Feature:**
  - `POST /api/videos/{video}/bhajan-of-the-day`: Sets target video to `is_bhajan_of_the_day = true`, `is_featured = true`, `is_homepage = true`, and sets all other videos' `is_bhajan_of_the_day = false`. Unverified videos are blocked (`422 Unprocessable Entity`). Logs action to `AdminActivityLog`.
- **Toggle Visibility / Status:**
  - `POST /api/videos/{video}/toggle-homepage`: Flips `is_homepage`. Blocked if video is unverified.
  - `POST /api/videos/{video}/toggle-status`: Flips between `published` and `draft`.
  - `POST /api/videos/{video}/toggle-verified`: Toggles editorial verification flag. If unmarked, automatically reverts published/featured states.
- **CRUD Validation:**
  - Mass assignment protected via Eloquent `$fillable`.
  - Categories strictly validated against `DevotionalVideoController::CATEGORIES` whitelist.

---

## 3. Responsive Layout & Usability Matrix

| Viewport | Dimensions | Layout Structure | Horizontal Overflow | Result |
| :--- | :--- | :--- | :--- | :--- |
| **Desktop Ultra/Wide** | 1440 × 900 px | Featured video: 6-col info + 6-col video embed. Supporting cards: 4 columns in 1 row. | None (`scrollWidth: 1440`) | **PASS** |
| **Laptop Standard** | 1366 × 768 px | Featured video: 6-col info + 6-col video embed. Supporting cards: 4 columns in 1 row. | None (`scrollWidth: 1366`) | **PASS** |
| **Tablet Portrait** | 768 × 1024 px | Featured video: stacked 1-col info + 1-col embed. Supporting cards: 2x2 grid. | None (`scrollWidth: 768`) | **PASS** |
| **Mobile Phone** | 390 × 844 px | Featured video: stacked vertically. Supporting cards: single-column stack. Touch targets > 44px. | None (`scrollWidth: 390`) | **PASS** |

---

## 4. Screenshot Evidence Artifacts

The following screenshots were captured via headless Chrome automation and saved to the evidence directory:
- `docs/website-upgrade/qa-evidence/devotional-homepage/experience-jain-devotion-desktop-1440.png`
- `docs/website-upgrade/qa-evidence/devotional-homepage/experience-jain-devotion-laptop-1366.png`
- `docs/website-upgrade/qa-evidence/devotional-homepage/experience-jain-devotion-tablet-768.png`
- `docs/website-upgrade/qa-evidence/devotional-homepage/experience-jain-devotion-mobile-390.png`

---

## 5. Conclusion

All functional, accessibility, and visual criteria specified in the user request have been met. The new section loads cleanly, eliminates heavy background YouTube iframe downloads, provides verified institutional attribution, and gives administrators complete CMS control.
