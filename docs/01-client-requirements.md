# Phase 1 — Client Requirements Document

**Project:** Shri Digambar Jain Atishaya Kshetra, Jambudweep, Hastinapur (`https://jambudweephastinapur.com/`)  
**Branch:** `security/prelaunch-hardening`  
**Phase:** 1 — Requirements Specification (Pending Written Approval)  
**Sources of Truth:**
- `[CLIENT]` — Client & Ashram team audio recording (`Sarvagya_Bhaiya_Tmu-2612081945.mp3_(1).mpeg`) + explicit user prompts in this session.
- `[TECH]` — Phase 0 Read-Only Audit (`docs/00-audit.md`) & codebase inspection.
- `[REC]` — Earlier architectural/UX/SEO/GEO recommendations (Section C was not pasted separately; prior UX/SEO/GEO proposals are tagged `[REC]` and will **not** be implemented without explicit approval).

> **Ground Rule:** Unverified religious, historical, or factual claims are marked `⚠ NEEDS CLIENT VERIFICATION`.

---

## 1. Client Discussion Summary (Chronological)

The recording (`Sarvagya_Bhaiya_Tmu-2612081945.mp3_(1).mpeg`) features Aradhy, Bhaiya (coordinator), and Didi (Ashram team) reviewing the website section by section:

1. **Homepage Popup & Admin Panel Control `[CLIENT]` (Recording):**  
   - *"Starting mein ek popup section aata hai... jaise abhi Pushpadantnath Janmakalyanak aa raha hai ya Kalpadrum Aradhana... daily ke hisaab se hum usko change kar sakte hain... usko admin panel se connect kar dein taaki Didi khud hi change kar sakein."*  
   - Popup dimensions/framing must adapt to the uploaded poster so nothing is clipped.
2. **Divine Updates / Announcements & Live Links `[CLIENT]` (Recording):**  
   - *"Jo upar Divine Updates from Jambudweep aata hai, usmein abhi teen column mein text aa raha hai jo confusing lagta hai. Usko photo cards bana dein jo left-to-right swipe hon, aur latest announcement sabse pehle aaye."*  
   - Add an "All Announcements" view showing all cards, plus a **Zoom / YouTube Live link** section controllable from the Admin Panel so devotees can join live with one click.
3. **Curiosity / Engagement Hook `[CLIENT]` (Recording):**  
   - *"Aisa kuch interactive / curious dalna hai — quiz ya paheliyan ya Hastinapur ke interesting facts — jisse log site kholein toh poori website scroll karein aur jaanne ki iccha ho."* (Drives organic engagement and SEO.)
4. **Explore the Wonders of Jambudweep — 26 Temples Slider `[CLIENT]` (Recording):**  
   - Currently shows 4 cards. *"Ismein 26 mandir/mandap hain... 26 cards ka horizontal slider hona chahiye, aur har ek par click karke uska alag detail page khule with Hindi & English description."* Didi & Anshul Bhaiya will provide photos and descriptions via WhatsApp.
5. **Sister Sites / Other Tirth Projects (New Navbar Item) `[CLIENT]` (Recording):**  
   - Mataji explicitly requested a dedicated navbar item called **"Sister Sites"** showcasing ~10–12 other institutional tirths/projects inspired by Ganini Gyanmati Mataji (e.g. Ayodhya, Kakandi, Bhaddalpur, Hastinapur, Mangi-Tungi, Shirdi, Prayagraj, etc. `⚠ NEEDS CLIENT VERIFICATION` for exact list). Each entry needs 1 photo, short description, contact number, and map/directions.
6. **Google Maps Location & Footer "Get Location" Quick Link `[CLIENT]` (Recording):**  
   - Add clear Google Maps embed/location for Jambudweep Hastinapur and a **"Get Location"** quick link in the Footer that opens Google Maps directions directly.
7. **Events & Festivals Section (Posters + Live Join + Past Dates) `[CLIENT]` (Recording):**  
   - Show poster images instead of heavy text walls; clicking a poster opens an enlarged modal/popup.  
   - Support online/live events (Zoom / Google Meet / YouTube Live link) — when an event is live, surface it first/prominently.  
   - Past event posters must retain their **original event date**, never the CMS upload date.
8. **Bhajan Section (Spotify-Style Audio Player + Download) `[CLIENT]` (Recording):**  
   - Alongside video bhajans, add a clean **Spotify-style audio list** for written/audio bhajans: clicking plays online immediately, includes a **Download** button, and displays newest bhajans first (Latest-first).
9. **Jain Digital Library & Homepage Image Fixes `[CLIENT]` (Recording):**  
   - Replace Mataji's portrait backdrop in the Homepage "Digital Library" & "Experience Hastinapur / Literature" sections with dedicated banners.  
   - Fix 1974 timeline image where Mataji's photo was cropped/cut off (already updated to `/use-assets/22.jpg`; keep verified in build).
10. **Sangh / Leaders Photos & Gallery (Photos + Videos) `[CLIENT]` (Recording):**  
    - Add full Sangh photos (Mataji, Maharaj, Didi, Bhaiya) in the Leaders section.  
    - Gallery must support **both photos and short videos**, with click-to-enlarge lightbox on Homepage and Gallery.
11. **Linked Institutional Portals & Apps `[CLIENT]` (Recording):**  
    - Link Ayodhya Tirth website, *Encyclopedia of Jainism*, *Gyananjali App*, official YouTube channels (*Bharat Gaurav Gyanmati Mataji* + main channel), Facebook, Instagram, and WhatsApp Channel.
12. **Bilingual Content Balance `[CLIENT]` (Recording):**  
    - Balance English (for SEO and broader reach) with accessible Hindi (Devanagari) for devotees.

---

## 2. Exact Requirements

| ID | Requirement | Tag | Source |
| :--- | :--- | :--- | :--- |
| REQ-01 | Homepage Event/Poster Popup connected to Admin CMS (`is_popup` toggle, responsive sizing to poster aspect ratio). *(Note: Base `EventPopupModal` & `ManageEvents` implemented; verify sizing & daily workflow)* | `[CLIENT]` | Recording + User Prompt #24 |
| REQ-02 | "Divine Updates / Announcements" redesigned as horizontal swipeable photo cards (latest first), with "All Announcements" view and 1-click Live (Zoom/YouTube) link controllable from Admin. | `[CLIENT]` | Recording |
| REQ-03 | Add interactive Curiosity/Engagement module (Jain Cosmology / Hastinapur Quiz, Paheliyan/Riddles, or "Did You Know" facts) to encourage full-page exploration. | `[CLIENT]` | Recording |
| REQ-04 | Expand "Explore the Wonders of Jambudweep" from 4 cards to **26 Temples/Mandaps** in a horizontal slider, each linking to its own dedicated detail page (Hindi + English). `⚠ NEEDS CLIENT VERIFICATION` for 26 photos & descriptions from Didi/Anshul Bhaiya. | `[CLIENT]` | Recording |
| REQ-05 | Add **"Sister Sites"** to main navigation showcasing ~10–12 Tirths inspired by Ganini Gyanmati Mataji (1 photo, short description, contact number, Google Maps link each). `⚠ NEEDS CLIENT VERIFICATION` for exact list. | `[CLIENT]` | Recording |
| REQ-06 | Add **"Get Location"** quick link in Footer + clear Google Maps directions for Jambudweep Hastinapur. | `[CLIENT]` | Recording |
| REQ-07 | Events & Festivals: poster-first cards with click-to-enlarge popup, Live link (`live_url`) surfacing active/live events first, and explicit `event_date` / `end_date` preservation for past events (never upload date). *(Partially implemented; verify past-date sorting & live-first rule)* | `[CLIENT]` | Recording + User Prompt #24 |
| REQ-08 | Bhajans: add Spotify-style inline audio player list with **Play** and **Download** buttons, sorted newest-first, alongside existing YouTube video bhajans. | `[CLIENT]` | Recording |
| REQ-09 | Replace Mataji portrait backdrop on Homepage "Digital Library" / "Literature" cards with dedicated banners; keep 1974 timeline photo uncropped. | `[CLIENT]` | Recording |
| REQ-10 | Leaders / Sangh section: display full Sangh photos (Mataji, Maharaj, Didi, Bhaiya). `⚠ NEEDS CLIENT VERIFICATION` for approved names, titles, and photos. | `[CLIENT]` | Recording |
| REQ-11 | Gallery: support both **Photos and Short Videos** (`.mp4`/embed) with click-to-enlarge lightbox on Homepage & Gallery page. | `[CLIENT]` | Recording |
| REQ-12 | Link official portals/apps: Ayodhya Tirth, Encyclopedia of Jainism, Gyananjali App, *Bharat Gaurav Gyanmati Mataji* YouTube, Main YouTube, WhatsApp Channel (`0029Vb6S9nr5fM5WXz09Uy0p`), Facebook, Instagram. `⚠ NEEDS CLIENT VERIFICATION` for exact URLs of portals/apps not yet in repo. | `[CLIENT]` | Recording + User Prompt #21 |
| REQ-13 | Update official contact numbers (`9520554138`, `9520554164`, `9520554171`, `9520554172`) and email (`jambudweeptirth@gmail.com`) with clear department/purpose labels. *(Numbers live; department labels `⚠ NEEDS CLIENT VERIFICATION`)* | `[CLIENT]` / `[TECH]` | User Prompt #11 + Audit |
| REQ-14 | Fix Lighthouse Mobile Performance (73 → ≥90) and SEO (85 → 100): convert heavy unoptimized images in `public/use-assets/`, preload LCP hero image, add `width`/`height` attributes, eliminate render-blocking requests, and add `robots.txt` / sitemap completeness. | `[TECH]` | `docs/00-audit.md` |
| REQ-15 | Ensure unique `<title>` (≤60 chars), `<meta description>` (≤155 chars), canonical, `hreflang`, and 1200×630 OG image per route in `public/seo-meta.php` and React `SeoHead`. | `[TECH]` | `docs/00-audit.md` |
| REQ-16 | Bilingual routing (`/en/...`, `/hi/...`) or persisted language toggle (`EN | हिंदी`) with full Devanagari translation across navigation, headings, buttons, forms, and metadata. | `[REC]` | Earlier UX/SEO Prompt |
| REQ-17 | Concentric-ring cosmos visual motif + GSAP scroll/mandala motion system (`prefers-reduced-motion` compliant, `transform`/`opacity` only). | `[REC]` | Earlier UX/Motion Prompt |
| REQ-18 | JSON-LD structured data (`Organization`, `PlaceOfWorship`/`TouristAttraction`, `Person`, `FAQPage`, `VideoObject`, `Event`, `BreadcrumbList`) + `llms.txt` & AI crawler `robots.txt` policy. | `[REC]` | Earlier SEO/AEO/GEO Prompt |

---

## 3. Website Changes (Add / Change / Remove)

| Area / Route | Change Type | Description | Tag | Source |
| :--- | :--- | :--- | :--- | :--- |
| Global Navbar | **Change** | Add **"Sister Sites"** menu item; ensure clean mobile drawer & `EN | हिंदी` toggle. | `[CLIENT]` | Recording |
| Homepage Popup | **Verify / Refine** | Ensure `EventPopupModal` sizes cleanly to poster aspect ratio without cropping and connects seamlessly to Admin `is_popup`. | `[CLIENT]` | Recording |
| Homepage — Divine Updates | **Change** | Replace 3-column text layout with horizontal swipeable photo cards (latest first), "All Announcements" link, and 1-click Live link banner. | `[CLIENT]` | Recording |
| Homepage — Curiosity Hook | **Add** | Add interactive Quiz / Paheliyan / "Did You Know" Hastinapur explorer widget to boost scroll depth & engagement. | `[CLIENT]` | Recording |
| Homepage — Wonders of Jambudweep | **Change** | Expand 4-card grid to **26-temple horizontal slider** linking to `/temples/:slug` detail pages. | `[CLIENT]` | Recording |
| Homepage — Digital Library & History | **Change** | Swap out Mataji portrait backdrop on Digital Library/Literature banner; verify 1974 timeline photo framing. | `[CLIENT]` | Recording |
| `/sister-sites` (new) | **Add** | Dedicated page listing ~10–12 Sister Tirths inspired by Mataji with photo, short bio, contact, and map link. | `[CLIENT]` | Recording |
| `/temples/:slug` (new) | **Add** | 26 individual temple/mandap detail pages (bilingual description, photos, architectural notes). | `[CLIENT]` | Recording |
| `/events` | **Change** | Poster-first cards, click-to-enlarge modal, active `live_url` events pinned first, past posters preserving original `event_date`. | `[CLIENT]` | Recording |
| `/bhajans` | **Change** | Add Spotify-style audio player list (Play online + Download MP3/audio, newest first) above/beside YouTube videos. | `[CLIENT]` | Recording |
| `/gallery` & Homepage Gallery | **Change** | Support short `.mp4`/video items alongside photos; click-to-enlarge lightbox. | `[CLIENT]` | Recording |
| `/leaders` | **Change** | Add full Sangh photography & bios (Mataji, Maharaj, Didi, Bhaiya). | `[CLIENT]` | Recording |
| Footer | **Change** | Add **"Get Location"** Google Maps quick link, label the 4 phone numbers by department, and add linked portals/apps/YouTube channels. | `[CLIENT]` / `[TECH]` | Recording + Audit |
| `/learn`, `/pilgrim-guide`, `/gyanmati-mataji` | **Verify** | Ensure full bilingual copy, verified timings/dates, and crawlable `seo-meta.php` SSR fallback. | `[TECH]` | `docs/00-audit.md` |

---

## 4. Content Requirements & Inventory

| Content Block | Languages | Owner | Verification Status | Tag | Source |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 26 Temples / Mandaps photos & Hindi/English descriptions | EN + HI | Didi & Anshul Bhaiya | `⚠ NEEDS CLIENT VERIFICATION` (awaiting WhatsApp pack) | `[CLIENT]` | Recording |
| Sister Sites (~10–12 Tirths: name, photo, bio, phone, map URL) | EN + HI | Ashram / Didi | `⚠ NEEDS CLIENT VERIFICATION` | `[CLIENT]` | Recording |
| Sangh / Leaders full photos, names, and honorifics | EN + HI | Ashram / Didi | `⚠ NEEDS CLIENT VERIFICATION` | `[CLIENT]` | Recording |
| Bhajan audio files (MP3) + written lyrics/titles | HI (+ EN title) | Ashram / Didi | `⚠ NEEDS CLIENT VERIFICATION` | `[CLIENT]` | Recording |
| Quiz / Riddles / Hastinapur facts | EN + HI | Ashram + Dev draft | `⚠ NEEDS CLIENT VERIFICATION` (religious accuracy review) | `[CLIENT]` | Recording |
| 4 Phone numbers department labels (`9520554138`, `4164`, `4171`, `4172`) | EN + HI | Ashram Office | `⚠ NEEDS CLIENT VERIFICATION` | `[TECH]` | Audit |
| Darshan, Aarti, Bhojanshala & Yatri Niwas timings | EN + HI | Trust / Office | `⚠ NEEDS CLIENT VERIFICATION` | `[TECH]` | Audit |
| Historical timeline dates (1965–2010) & campus statistics | EN + HI | Trust / Scholars | `⚠ NEEDS CLIENT VERIFICATION` | `[REC]` | Audit |
| External portal URLs (Encyclopedia of Jainism, Gyananjali App, Ayodhya Tirth, 2nd YouTube channel) | EN + HI | Ashram / Dev | `⚠ NEEDS CLIENT VERIFICATION` | `[CLIENT]` | Recording |

---

## 5. Image Mapping (`WhatsApp Unknown 2026-12-09 at 10.02.08 PM`)

Source folder: `/Volumes/DevDrive/jain-mandir-website/WhatsApp Unknown 2026-12-09 at 10.02.08 PM/` (100 files inspected across 4 contact sheets: 99 JPEGs + 1 MP4). Originals remain untouched; selected WebP conversions live in `public/assets/images/`.

| Source Range / File | WebP Output (if converted) | Page | Section | Alt Text (EN / HI) | Caption | Aspect / Crop | Tag |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `#00–#05`, `#08–#12` (Sumeru & Courtyard) | `jambudweep-sumeru-parvat-sky.webp`, `jambudweep-sumeru-parvat-wide.webp`, `jambudweep-courtyard-gate.webp` | Homepage, `/jambudweep`, `/virtual-tour` | Hero, Wonders Slider, Architecture | EN: `101-ft Mount Sumeru and Jambudweep complex at Hastinapur` / HI: `हस्तिनापुर में 101 फुट ऊंचा सुमेरु पर्वत एवं जम्बूद्वीप परिसर` | Jambudweep & Mount Sumeru, Hastinapur | 16:9 / 1600×900 | `[CLIENT]` |
| `#06–#07` (Terahdweep Jinalaya) | `terahdweep-jinalaya-facade.webp`, `terahdweep-jinalaya-interior.webp` | `/temples/terahdweep-jinalaya`, `/gallery` | Wonders Slider, Temple Detail | EN: `Terahdweep Jinalaya facade and sacred interior at Jambudweep` / HI: `जम्बूद्वीप स्थित तेरहद्वीप जिनालय एवं गर्भगृह` | Terahdweep Jinalaya | 4:3 / 1200×900 | `[CLIENT]` |
| `#13–#21`, `#27` (Gyanmati Mataji portraits) | `gyanmati-mataji-campus-walk.webp`, `gyanmati-mataji-scripture-wide.webp`, `gyanmati-mataji-writing-desk.webp` | `/gyanmati-mataji`, Homepage, `/leaders` | Biography, Vision, Leaders | EN: `Ganini Pramukh Aryika Shri Gyanmati Mataji` / HI: `गणिनी प्रमुख आर्यिका श्री ज्ञानमती माताजी` | Ganini Pramukh Shri Gyanmati Mataji | 4:5 (800×1000) / 16:9 | `[CLIENT]` |
| `#20–#31` (Event & Vidhan posters) | `public/assets/images/events/*.webp` (13 posters) | Homepage Popup, `/events` | Popup Modal, Upcoming/Past Posters | EN: `Jambudweep & Ayodhya religious festival announcement poster` / HI: `धार्मिक महोत्सव एवं विधान आमंत्रण पोस्टर` | Festival / Vidhan Poster (preserve original date) | Original poster ratio (no crop) | `[CLIENT]` |
| `#54–#75` (Stage, Discourse & Sangh gatherings) | Pending selection | `/events`, `/gallery`, `/leaders` | Past Events, Sangh Gallery | EN: `Religious discourse and Sangh gathering at Jambudweep` / HI: `जम्बूद्वीप में धर्मसभा एवं संघ सान्निध्य` | `⚠ NEEDS CLIENT VERIFICATION` (identify exact event & date) | 4:3 / 1200×900 | `[CLIENT]` |
| `#30–#98` (Newspaper clippings & press scans) | `press-500-granth-digitization.webp`, `press-shatkhandagam-heritage.webp` | `/news`, `/history` (Press Archive) | Press & Media Archive | EN: `Historical newspaper clipping covering Jambudweep literary heritage` / HI: `जम्बूद्वीप साहित्यिक एवं ऐतिहासिक समाचार पत्र कतरन` | Press Archive (publication/date `⚠ NEEDS CLIENT VERIFICATION`) | Uncropped document | `[CLIENT]` |
| `#99` (`*.mp4` video) | Pending WebM/MP4 optimization | `/gallery`, Homepage | Video Gallery | EN: `Jambudweep Hastinapur campus video clip` / HI: `जम्बूद्वीप हस्तिनापुर दर्शन वीडियो` | Campus Video | 16:9 / 9:16 | `[CLIENT]` |
| Unclear / duplicate / low-res WhatsApp thumbnails | **Flagged — Do Not Use** | — | — | — | `⚠ NEEDS CLIENT VERIFICATION` (replace with high-res originals where needed) | — | `[TECH]` |

---

## 6. UI/UX Changes

| Item | Specification | Tag | Source |
| :--- | :--- | :--- | :--- |
| **Colour Palette** | Preserve institutional cream/marble (`#FAF7F2`), deep maroon (`#7A2438`), and gold (`#C9973E`) with accessible contrast (≥4.5:1 body text). | `[CLIENT]` / `[TECH]` | Existing design + Audit |
| **Typography** | Pair `Noto Sans Devanagari` / `Noto Serif Devanagari` for Hindi with clean Latin display/body fonts; `font-display: swap`. | `[TECH]` / `[REC]` | Audit + UX Spec |
| **Navigation & Sister Sites** | Single clean top bar with **Sister Sites** link, mobile drawer with ≥44×44px touch targets, and visible `EN | हिंदी` switcher. | `[CLIENT]` / `[TECH]` | Recording + Audit |
| **Swipeable Photo Cards** | Horizontal snap-scroll container for Divine Updates (Announcements) and 26-Temple Slider with prev/next buttons & keyboard arrow support. | `[CLIENT]` / `[TECH]` | Recording + Accessibility |
| **Poster Modal Sizing** | Event/Announcement poster popups must use `max-h-[90vh] w-auto object-contain` so tall portrait posters never clip on mobile or desktop. | `[CLIENT]` | Recording |
| **Spotify-Style Bhajan Player** | Compact sticky/inline audio row list with track number, title, duration, Play/Pause button, progress bar, and direct Download button. | `[CLIENT]` | Recording |
| **Motion & Accessibility** | Smooth ease-out transitions (`transform`/`opacity` only), `prefers-reduced-motion` fallback, visible focus rings, no horizontal overflow at 360px/375px. | `[REC]` / `[TECH]` | Audit + Motion Spec |

---

## 7. SEO, AEO & GEO Requirements

| Category | Requirement | Tag | Source |
| :--- | :--- | :--- | :--- |
| **Technical SEO** | Serve route-specific `<title>`, `<meta description>`, canonical, OG/Twitter tags, and crawler-readable HTML summary via `public/seo-meta.php` for every public route (including `/sister-sites`, `/temples/:slug`, `/learn`). | `[TECH]` | `docs/00-audit.md` |
| **Meta Standards** | Unique `<title>` (≤60 chars), `<meta description>` (≤155 chars), and unique 1200×630 OG image per primary page; descriptive image filenames and `alt` text (EN + HI). | `[TECH]` / `[REC]` | Audit + SEO Plan |
| **Sitemaps & Robots** | Complete `sitemap.xml` covering all public routes and 26 temple pages; valid `robots.txt` blocking `/admin` and `/api/admin`. | `[TECH]` | `docs/00-audit.md` |
| **Core Web Vitals** | Target Mobile Lighthouse Performance ≥90, Accessibility ≥95, SEO = 100; LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 (preload hero image, WebP/AVIF, explicit image dimensions). | `[TECH]` | `docs/00-audit.md` |
| **Bilingual `hreflang`** | Implement `en-IN`, `hi-IN`, and `x-default` `hreflang` tags if `/en/` and `/hi/` URLs are approved. | `[REC]` | Earlier SEO Plan |
| **AEO (Answer Blocks & FAQs)** | Plain-language first-sentence answers for "Visit Jambudweep", timings, how to reach (Delhi/Meerut), entry/dress code, and natural-language FAQs. | `[REC]` | Earlier AEO Plan |
| **GEO (Structured Data & `llms.txt`)** | JSON-LD (`Organization`, `TouristAttraction`/`PlaceOfWorship`, `Person`, `FAQPage`, `VideoObject`, `Event`, `BreadcrumbList`), consistent NAP, AI-crawler `robots.txt` policy, and `llms.txt`. | `[REC]` | Earlier GEO Plan |

---

## 8. Laravel + React/Vite Implementation Plan (Architecture Overview)

> **Architecture Note `[TECH]`:** Unlike a traditional Laravel Blade app, this repository uses **React 19 + Vite 5.4 SPA** (`src/`) served by Hostinger Apache, backed by **Laravel 13 JSON API + SQLite** (`backend/`) and **`public/seo-meta.php`** for server-side meta/crawler injection.

| Layer | Planned Changes | Tag | Source |
| :--- | :--- | :--- | :--- |
| **Frontend (`src/pages/`, `src/components/`)** | Add `SisterSites.jsx` (`/sister-sites`), `TempleDetail.jsx` (`/temples/:slug`), `CuriosityQuiz.jsx` component, Spotify-style `BhajanAudioList.jsx`, swipeable `AnnouncementsCarousel.jsx`, video+photo `Gallery.jsx`, updated `Navbar.jsx` & `Footer.jsx` ("Get Location", labelled phones, portals). | `[CLIENT]` / `[TECH]` | Recording + Audit |
| **Admin CMS (`src/pages/admin/`)** | Add/extend CRUD modules for: **26 Temples**, **Sister Sites**, **Bhajan Audio tracks** (MP3 upload/URL + lyrics), **Announcements** (photo + live link toggle), **Events** (`is_popup`, `live_url`, `event_date`, `end_date`), **Gallery** (photo + `.mp4` video), and **Quiz/Facts**. | `[CLIENT]` | Recording |
| **Backend (`backend/` Laravel 13 API)** | Migrations & models/controllers for `temples` (26 items), `sister_sites`, `bhajan_audios`, `gallery_items` (`media_type: image|video`), and `live_url` / `image_url` on `announcements` & `events`. Maintain Sanctum auth (`401` unauthenticated) and public read endpoints. | `[CLIENT]` / `[TECH]` | Recording + Audit |
| **SEO / Meta (`public/seo-meta.php`, `sitemap.xml`)** | Register metadata for `/sister-sites`, `/temples/:slug`, `/learn`, `/pilgrim-guide`; generate dynamic/complete `sitemap.xml`. | `[TECH]` | Audit |
| **Deployment & Safety** | Build `dist/`, run ESLint + PHPUnit, back up live `public_html` + SQLite DB before any upload, never overwrite `backend/.env` or `database.sqlite`. | `[TECH]` | Audit |

---

## 9. Priority and Timeline

| ID | Task | Tag | Priority | Effort | Dependency | Owner |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| T-01 | Finalize Popup poster aspect-ratio sizing & Admin daily toggle workflow | `[CLIENT]` | P0 | S | None | Dev |
| T-02 | Announcements swipeable photo cards + "All Announcements" + Admin Live Link | `[CLIENT]` | P0 | M | None | Dev |
| T-03 | Events: poster-first UI, enlarge modal, live-event-first sorting, past `event_date` fix | `[CLIENT]` | P0 | M | None | Dev |
| T-04 | Footer "Get Location" Google Maps link + labelled phone numbers + official portal links | `[CLIENT]` / `[TECH]` | P0 | S | Phone labels & URLs | Dev + Client |
| T-05 | Homepage Digital Library / Literature banner image swap (remove Mataji backdrop) | `[CLIENT]` | P0 | S | Banner image choice | Dev |
| T-06 | Lighthouse Mobile Performance (≥90) & SEO (100) fixes (`use-assets` WebP, preload, `seo-meta.php`, `sitemap.xml`) | `[TECH]` | P0 | M | None | Dev |
| T-07 | Bhajans Spotify-style audio player + Download + newest-first ordering | `[CLIENT]` | P1 | M | Audio MP3 files | Dev + Didi |
| T-08 | Explore Wonders of Jambudweep: 26-temple horizontal slider + 26 detail pages + Admin CRUD | `[CLIENT]` | P1 | L | 26 photos & copy | Dev + Didi/Anshul |
| T-09 | Sister Sites navbar item + `/sister-sites` page + Admin CRUD | `[CLIENT]` | P1 | M | 10–12 Tirth details | Dev + Didi |
| T-10 | Gallery photo + short video support & click-to-enlarge lightbox | `[CLIENT]` | P1 | M | Approved videos | Dev + Didi |
| T-11 | Leaders / Sangh full photos & verified titles | `[CLIENT]` | P1 | S | Approved Sangh photos | Dev + Didi |
| T-12 | Curiosity Engine (Quiz / Paheliyan / Hastinapur Facts widget) | `[CLIENT]` | P1 | M | Approved Q&A copy | Dev + Didi |
| T-13 | Full bilingual `/en/` & `/hi/` routing + `hreflang` tags | `[REC]` | P2 | L | Client approval | Dev |
| T-14 | Concentric-ring cosmos motif + GSAP motion system | `[REC]` | P2 | M | Client approval | Dev |
| T-15 | JSON-LD schemas + AEO answer blocks + `llms.txt` + AI crawler `robots.txt` | `[REC]` | P2 | M | Client approval | Dev |

---

## 10. Client Approval Checklist (Pre-Publish Gate)

- [ ] **26 Temples Pack:** Approved photos + Hindi & English descriptions for all 26 temples/mandaps (`Didi / Anshul Bhaiya`).
- [ ] **Sister Sites List:** Exact list of 10–12 Sister Tirths, each with 1 photo, description, phone number, and Google Maps link.
- [ ] **Phone Number Labels:** Confirm purpose/department for `9520554138`, `9520554164`, `9520554171`, `9520554172`.
- [ ] **Timings & Rules:** Confirm official Darshan, Aarti, Bhojanshala, and Yatri Niwas timings.
- [ ] **Sangh & Leaders:** Confirm approved photos, names, and honorifics for Mataji, Maharaj, Didi, and Bhaiya.
- [ ] **Bhajan Audio Files:** Supply MP3/audio tracks and titles for the Spotify-style player.
- [ ] **External Portal URLs:** Confirm exact URLs for Ayodhya Tirth, Encyclopedia of Jainism, Gyananjali App, and 2nd YouTube channel (*Bharat Gaurav Gyanmati Mataji*).
- [ ] **Quiz / Riddles / History:** Religious-sensitivity and historical-date review by Trust/Didi.
- [ ] **`[REC]` Scope Decision:** Approve or defer P2 `[REC]` items (T-13, T-14, T-15).

---

## Conflicts & Open Questions

1. **Section C Not Provided:** The prompt's Section C (`claude.ai` share notes) was left as a placeholder. Any SEO/AEO/GEO/motion items beyond the audio recording have been tagged `[REC]` and held for approval.
2. **Laravel Blade vs. React/Vite SPA:** The prompt template references Blade templates, whereas the live repository is a **React 19 + Vite SPA** with a **Laravel 13 API** and **`public/seo-meta.php`**. Confirm you want to keep extending the React + Laravel API + `seo-meta.php` stack rather than rewriting in Blade.
3. **Bilingual URL Structure (`/en/`, `/hi/` vs. Toggle):** The site currently uses `LanguageContext` (`EN | हिंदी` toggle) without `/en/` or `/hi/` URL prefixes. Should we add `/en/` and `/hi/` crawlable routes (`[REC]`, T-13), or keep clean single URLs with bilingual content?
4. **26 Temples & Sister Sites Data Readiness:** Can we build the **26-Temple Slider + Detail Pages** and **Sister Sites** modules now using the existing CMS structure + placeholder slots (`⚠ NEEDS CLIENT VERIFICATION`), or wait until Didi & Anshul Bhaiya send the final photos and copy?
5. **AI Crawlers & `llms.txt` (`[REC]`):** Confirm whether `robots.txt` should allow AI search/training crawlers (`GPTBot`, `OAI-SearchBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`) and include `llms.txt`.
6. **Approval of `[REC]` Items (T-13, T-14, T-15):** Confirm which `[REC]` items (if any) should be included in **Phase 2 (`docs/02-implementation-plan.md`)**.
