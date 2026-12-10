# Phase 0 — Read-Only Repository & Live Site Audit (`jambudweephastinapur.com`)

**Audit Date:** 10 December 2026  
**Branch:** `security/prelaunch-hardening` (no code modified during Phase 0)

---

## 1. Verified Technology Stack (Repo Inspection)

| Layer | Actual Implementation | Notes |
|---|---|---|
| **Frontend** | **React `^19.2.5` + Vite `^5.4.11` + Tailwind CSS `^3.4.17`** | Client-rendered SPA (`src/App.jsx`, `src/pages/*`), NOT Blade templates for public pages |
| **Backend** | **Laravel `^13.0` (`php: ^8.2`) + Laravel Sanctum `^4.0`** | Pure JSON API under `/api/*` (`backend/routes/api.php`) |
| **Database** | **SQLite** (`backend/database/database.sqlite`) | Migrations in `backend/database/migrations/` |
| **Admin CMS** | **React Admin Panel** (`/admin/*` in `src/admin/pages/*`) | Manages Videos, Announcements, Homepage, Landmarks, Library, Timeline, FAQs, Blogs, Gallery, Events, News, Users |
| **SEO / HTML Shell** | **PHP Route Meta Injector** (`public/seo-meta.php` via `public/.htaccess`) | Injects route-specific `<title>`, `<meta>`, canonical, OG/Twitter tags, and `#root` SSR fallback HTML before React mounts |
| **i18n Setup** | **`src/context/LanguageContext.jsx`** (`en` / `hi`, `localStorage`) | Google Fonts `Inter`, `Playfair Display`, `Hind`, `Mukta`; `EN \| हिंदी` toggle in `Header.jsx`; no separate `/en/` vs `/hi/` URLs yet |

---

## 2. Live Site & Fetch Findings (Clarifying Section A Observations)

| Observation | Verified Reality | Tag |
|---|---|---|
| **Quick-fetch saw plain text list & no header/footer** | `public/seo-meta.php` injects a semantic HTML fallback (`<h1>`, Visit summary, and `<nav><ul>...</ul></nav>`) inside `<div id="root">` for non-JS crawlers. When JavaScript executes in a browser, React 19 replaces `#root` with the full styled UI (Header, Hero, Concentric Explorer, Footer). | `[TECH]` |
| **Identical Title / OG / Twitter & Intro repeating Description** | In `public/seo-meta.php`, `$title`, `$desc`, OG, and Twitter tags currently reuse the same strings, and the SSR fallback `<p>` repeats `$desc`. | `[TECH]` |
| **Four phone numbers with no labels** | `Footer.jsx`, `Contact.jsx`, `Donations.jsx`, and `seo-meta.php` list `+91-9520554138`, `+91-9520554164`, `+91-9520554171`, `+91-9520554172` without individual department/purpose labels (e.g., Office, Dharamshala, Yatra Desk). | `[TECH]` / `[CLIENT]` |
| **Bilingual URLs (`/en/...`, `/hi/...`)** | Currently client-side state only (`EN \| हिंदी` toggle); separate `/en/` and `/hi/` URLs with reciprocal `hreflang` are not yet implemented. | `[REC]` |
| **Hostinger hCDN burst rate-limiting** | Rapid sequential `curl` requests (`0.2s` apart) trigger intermittent `HTTP 403` from Hostinger hCDN (also affecting Lighthouse's `robots-txt` check). Individual requests with normal spacing return `HTTP 200`. | `[TECH]` |
| **`llms.txt`** | Not currently present at `/llms.txt`. | `[REC]` |

---

## 3. Latest Lighthouse Mobile Baseline (`lighthouse_mobile_final.json`)

| Category / Metric | Measured Value | Target |
|---|---:|---:|
| **Performance** | **73 / 100** | `>= 90` |
| **Accessibility** | **94 / 100** | `>= 95` |
| **Best Practices** | **100 / 100** | `100` |
| **SEO** | **85 / 100** | `100` |
| **FCP** | **1.9 s** | `<= 1.8 s` |
| **LCP** | **4.0 s** | `<= 2.5 s` |
| **TBT** | **470 ms** | `<= 200 ms` |
| **CLS** | **0.002** | `<= 0.1` |

---

## 4. Phase 1 Blocker — Missing Source Inputs
Before `docs/01-client-requirements.md` can be authored without inventing `[CLIENT]` instructions:
1. **Section B** still contains `[PASTE TRANSCRIPT HERE]`.
2. **Section C** still contains `[PASTE EARLIER CHAT HERE]`.
3. **Section D** still contains `[PATH / FOLDER]`.
