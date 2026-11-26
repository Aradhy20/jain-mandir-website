# Implementation Changelog
**Project:** Shri Digambar Jain Atishaya Kshetra, Jambudweep Hastinapur  
**Working Branch:** `security/prelaunch-hardening`  

---

## [2.1.0] - November 2026

### Added
- **Sequential Background Video Playlist:**
  - Added `src/data/heroPlaylist.js` containing 5 authenticated temple video clips (`kamal_mandir_2.mp4`, `sumeru_parvat_2.mp4`, `sumeru_parvat_3.mp4`, `sumeru_parvat_5.mp4`, `sumeru_parvat_6.mp4`) with matching titles and descriptions.
  - Implemented single-node HTML5 sequential player in `src/components/Home/HeroSlider.jsx`.
- **Spiritual Public Homepage Components:**
  - `src/components/Home/DivineUpdates.jsx`
  - `src/components/Home/BhajanOfTheDay.jsx`
  - `src/components/Home/PravachanSection.jsx`
  - `src/components/Home/ExploreJambudweep.jsx`
  - `src/components/Home/HistoricalTimeline.jsx`
  - `src/components/Home/PilgrimInfo.jsx`
  - `src/components/Home/SpiritualKnowledge.jsx`
- **Dedicated Public Pages:**
  - `src/pages/BhajansVideos.jsx` (Searchable video library)
  - `src/pages/PilgrimGuide.jsx` (Comprehensive pilgrim guidebook)
  - `src/pages/HistoricalTimelinePage.jsx` (Deep heritage timeline)
- **Admin CMS Portal Pages (`src/admin/pages/`):**
  - `ManageVideos.jsx`: Full YouTube CRUD, category filtering, Bhajan of the Day toggle.
  - `ManageAnnouncements.jsx`: Notice publishing, priority badges, date scheduling.
  - `ManageHomepage.jsx`: Dynamic visibility and order management of 16 homepage sections.
  - `ManageLandmarks.jsx`: Landmark and cosmological monument manager.
  - `ManageTimeline.jsx`: Historical milestones manager.
  - `ManageFaqs.jsx`: Categorized FAQs manager.
- **Backend Architecture (`backend/`):**
  - 7 Database migrations: `devotional_videos`, `announcements`, `historical_timelines`, `jambudweep_landmarks`, `faqs`, `homepage_sections`, `admin_activity_logs`.
  - 7 Eloquent Models with fillable attributes and relationships.
  - 7 API Controllers with validation and Sanctum security.
  - Database seeder `JambudweepContentSeeder.php` with rich initial content.
- **Documentation (`docs/website-upgrade/`):**
  - Complete 11 technical specifications and architectural reports.

### Changed
- **`src/components/layout/Footer.jsx`:**
  - Removed outdated number `+91-9412708203`.
  - Removed Morning Aarti badge.
  - Updated Evening Darshan to `02:00 PM - 06:00 PM` and Evening Aarti to `06:00 PM`.
- **`src/components/layout/Header.jsx`:**
  - Added navigation links for `Bhajans & Pravachan` and `Pilgrim Guide` with responsive formatting.
- **`src/App.jsx`:**
  - Registered all new public and admin routes cleanly.
- **`src/admin/components/AdminLayout.jsx`:**
  - Updated sidebar navigation with modern icons and routes.

### Fixed
- Fixed critical hero video overlapping where multiple video/image layers created transparency ghosting.
- Fixed React 19 ESLint warnings on `useEffect` state synchronization.
