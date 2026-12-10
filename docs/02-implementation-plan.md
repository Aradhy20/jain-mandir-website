# Phase 2 — Implementation Plan

**Project:** Shri Digambar Jain Atishaya Kshetra, Jambudweep, Hastinapur (`https://jambudweephastinapur.com/`)  
**Branch:** `security/prelaunch-hardening`  
**Stack:** React 19 + Vite 5.4 SPA + Tailwind CSS 3.4 + Laravel 13 JSON API + SQLite + `public/seo-meta.php`  
**Approval:** Phase 1 approved by user (`"yes same stack and do want ever you want but in best or think like devloper or designer and animator..."`).

---

## 1. Branch & Commit Strategy

- Work strictly on `security/prelaunch-hardening`. Never commit directly to or merge into `main` without explicit release authorization.
- Group changes into small, testable increments mapped to Task IDs (`T-01` .. `T-15`).
- Never overwrite `backend/.env`, `backend/database/database.sqlite`, or live `uploads/`.

---

## 2. File-Level Change List (`[CLIENT]` & `[TECH]` Core)

### A. Backend (`backend/` — Laravel 13 + SQLite)

| Task ID | File(s) | Change |
| :--- | :--- | :--- |
| `T-02` | `database/migrations/2026_12_10_000002_add_media_and_live_to_announcements_table.php` | Add `image_url`, `live_url`, `is_live` to `announcements`. |
| `T-02` | `app/Models/Announcement.php`, `app/Http/Controllers/Api/AnnouncementController.php` | Validate & expose `image_url`, `live_url`, `is_live`; sort live/latest first. |
| `T-07` | `database/migrations/2026_12_10_000003_create_bhajan_audios_table.php` | Create `bhajan_audios` table (`title`, `title_hi`, `artist`, `audio_url`, `duration`, `lyrics`, `lyrics_hi`, `is_published`, `sort_order`). |
| `T-07` | `app/Models/BhajanAudio.php`, `app/Http/Controllers/Api/BhajanAudioController.php`, `routes/api.php` | Public `GET /api/bhajan-audios` (newest first) + Admin CRUD + audio upload endpoint. |
| `T-08` | `database/migrations/2026_12_10_000004_extend_jambudweep_landmarks_bilingual.php` | Add `slug`, `title_hi`, `description_hi`, `category`, `temple_number` (1–26) to `jambudweep_landmarks` + seeder for all 26 Mandaps/Temples. |
| `T-08` | `app/Models/JambudweepLandmark.php`, `app/Http/Controllers/Api/JambudweepLandmarkController.php` | Support `GET /api/landmarks/{slug}` lookup and ordered 26-temple listing. |
| `T-09` | `database/migrations/2026_12_10_000005_create_sister_sites_table.php` | Create `sister_sites` table (`name`, `name_hi`, `location`, `description`, `description_hi`, `image_url`, `contact_phone`, `map_url`, `website_url`, `sort_order`, `is_published`). |
| `T-09` | `app/Models/SisterSite.php`, `app/Http/Controllers/Api/SisterSiteController.php`, `routes/api.php` | Public `GET /api/sister-sites` + Admin CRUD + default seeder for institutional Sister Tirths (`⚠ NEEDS CLIENT VERIFICATION`). |
| `T-10` | `database/migrations/2026_12_10_000006_add_video_support_to_gallery_items_table.php` | Add `media_type` (`image`/`video`) and `video_url` to `gallery_items`. |
| `T-10` | `app/Models/GalleryItem.php`, `app/Http/Controllers/Api/GalleryController.php` | Validate `media_type` and `video_url` (`.mp4` upload or URL). |

### B. Frontend (`src/` — React 19 + Vite + Tailwind + GSAP)

| Task ID | File(s) | Change |
| :--- | :--- | :--- |
| `T-01` | `src/components/Home/EventPopupModal.jsx` | Refine poster aspect-ratio sizing (`max-h-[82vh] w-auto object-contain`) so tall portrait posters never clip; show Live Join CTA when `live_url` exists. |
| `T-02` | `src/components/Home/DivineUpdates.jsx`, `src/admin/pages/ManageAnnouncements.jsx` | Replace 3-column text layout with horizontal swipeable photo cards (latest first), "All Announcements" modal/drawer, and 1-click Live Link (`live_url`) banner. |
| `T-03` | `src/pages/Events.jsx`, `src/admin/pages/ManageEvents.jsx` | Poster-first event cards, click-to-enlarge poster modal, active/live events pinned first, past posters sorted by original `event_date`. |
| `T-04` | `src/components/layout/Footer.jsx`, `src/pages/Contact.jsx` | Add **"Get Location"** Google Maps quick link, label the 4 official numbers (`9520554138`, `4164`, `4171`, `4172`), add official portals (Ayodhya Tirth, Encyclopedia of Jainism, Gyananjali App, YouTube channels, WhatsApp Channel). |
| `T-05` | `src/components/Home/ExploreAndLearn.jsx`, `src/components/Home/SpiritualKnowledge.jsx` | Swap Mataji portrait backdrop on Digital Library / Literature cards for dedicated heritage/library banners (`/assets/images/press-500-granth-digitization.webp`, `/assets/images/jambudweep-courtyard-gate.webp`). |
| `T-06` | `index.html`, `public/seo-meta.php`, `public/sitemap.xml`, `public/robots.txt`, `src/components/Home/HeroSlider.jsx` | Preload LCP hero WebP, add `width`/`height` attributes, optimize remaining `use-assets` heavy images used on homepage, register all routes in `seo-meta.php` & `sitemap.xml`. |
| `T-07` | `src/components/Bhajans/BhajanAudioPlayer.jsx`, `src/pages/BhajansVideos.jsx`, `src/admin/pages/ManageVideos.jsx` | Spotify-style inline audio player with Play/Pause, seek bar, duration, and Download button (newest first), plus Admin audio upload/management tab. |
| `T-08` | `src/components/Home/ExploreJambudweep.jsx`, `src/pages/TempleDetail.jsx`, `src/admin/pages/ManageLandmarks.jsx`, `src/App.jsx` | 26-Temple horizontal snap slider with prev/next controls, linking to `/temples/:slug` bilingual detail pages. |
| `T-09` | `src/pages/SisterSites.jsx`, `src/components/layout/Navbar.jsx`, `src/admin/pages/ManageSisterSites.jsx`, `src/App.jsx` | Add **"Sister Sites"** to Navbar, `/sister-sites` showcase page, and Admin CRUD. |
| `T-10` | `src/components/Home/Gallery.jsx`, `src/pages/GalleryPage.jsx`, `src/admin/pages/ManageGallery.jsx` | Support Photos + Short Videos (`.mp4` / embed) with click-to-enlarge lightbox. |
| `T-11` | `src/pages/Leaders.jsx` | Full Sangh photo cards & bilingual bios (`⚠ NEEDS CLIENT VERIFICATION` markers where final Sangh photo is pending). |
| `T-12` | `src/components/Home/CuriosityQuiz.jsx`, `src/pages/Home.jsx` | Interactive Jain Cosmology & Hastinapur Quiz / Paheliyan widget with progress indicator & shareable score to drive scroll depth. |

---

## 3. Approved `[REC]` Enhancements (Growth, Design, Motion & SEO/AEO/GEO)

| Task ID | Scope | Files |
| :--- | :--- | :--- |
| `T-13` | Bilingual SEO & `hreflang` | `src/components/common/SeoHead.jsx`, `public/seo-meta.php` — add `en-IN`, `hi-IN`, `x-default` `hreflang`, concise ≤60-char titles, ≤155-char descriptions, and Hindi/English metadata. |
| `T-14` | Design & GSAP Motion System | `src/utils/motion.js`, `src/components/Home/ConcentricCosmosExplorer.jsx`, `src/pages/Home.jsx` — install `gsap`, implement slow ease-out (`600–900ms`, `transform`/`opacity` only) staggered section reveals, subtle rotating mandala ring, and `prefers-reduced-motion` guard. |
| `T-15` | AEO / GEO / AI Discovery | `public/seo-meta.php`, `public/llms.txt`, `public/robots.txt`, `src/components/Home/PilgrimInfo.jsx` — structured JSON-LD (`Organization`, `PlaceOfWorship`/`TouristAttraction`, `Person`, `FAQPage`, `Event`), answer-ready "Visit Jambudweep" summary block, `llms.txt`, and AI search crawler rules (`OAI-SearchBot`, `GPTBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`). |

---

## 4. Rollback Plan

1. Before any production upload, create timestamped backup of `public_html` (including `.htaccess`), `backend/bootstrap/app.php`, and SQLite integrity-checked snapshot (`sqlite3 database.sqlite ".backup ..."`).
2. If any smoke test fails after deploy, restore `public_html` from backup without touching live `backend/.env`, `backend/database/database.sqlite`, or `uploads/`.

---

## 5. Verification & Test Plan

1. **Backend (`backend/`):** Run `php artisan test` with new feature tests for `SisterSite`, `BhajanAudio`, `Announcement` live/image fields, `JambudweepLandmark` slug lookup, and `GalleryItem` video support (expect 0 failures).
2. **Frontend:** Run `npm run lint` and `npm run build` (expect 0 errors).
3. **Browser & Motion QA:** Test locally/preview at `360×800`, `390×844`, `768×1024`, and `1440×900` — verify zero horizontal overflow, zero console/network errors, GSAP `prefers-reduced-motion` compliance, poster modal sizing, Spotify-style audio playback, 26-temple slider, and `/sister-sites`.
4. **Lighthouse Mobile:** Re-run Lighthouse Mobile on homepage and measure Performance (target ≥90), Accessibility (target ≥95), Best Practices (100), SEO (target 100), LCP, INP, CLS.
