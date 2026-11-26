# Website Audit & Pre-Upgrade Assessment
**Project:** Shri Digambar Jain Atishaya Kshetra, Jambudweep Hastinapur  
**Website:** https://jambudweephastinapur.com/  
**Repository Branch:** `security/prelaunch-hardening`  
**Date:** November 2026

---

## 1. Executive Summary
An exhaustive architectural and frontend audit was conducted on the existing Jambudweep Hastinapur web application to resolve critical video overlapping bugs, modernize the pilgrimage user experience, and institute a dynamic, administrator-controlled content management system (CMS) without disrupting existing working pages or deleting institutional heritage content.

---

## 2. Issues Identified in Existing System

### 2.1 Hero Video Overlapping & Multi-Layer Bleed
* **Root Cause:** In `src/components/Home/HeroSlider.jsx`, the hero background mounted both a `<video>` and a fallback `<img>` (`/use-assets/16.jpg`) simultaneously. The `<video>` tag was styled with `opacity-60`, allowing the static image underneath to bleed through, resulting in double exposures, ghosting, and blurred temple scenes.
* **Secondary Defect:** The playlist timer in the previous implementation transitioned slides on an arbitrary timer rather than waiting for the background video clip to end, causing desynchronization between audio-visual elements and on-screen typography.
* **Fix Applied:** Re-engineered `HeroSlider.jsx` with strict layer isolation (`isolation: isolate`). Removed the underlying `<img>` during active video playback, set `<video>` opacity to 100% (`opacity-100`), placed a dark gradient overlay on top (`bg-gradient-to-t from-black/80 via-black/40 to-black/60 pointer-events-none`), and wired the native HTML5 `onEnded` event to advance through the curated playlist.

### 2.2 Outdated Contact and Darshan Timing Details in Footer
* **Discrepancy 1:** The outdated mobile number `+91-9412708203` was present in the footer contact block alongside `+91-9411025124`.
* **Discrepancy 2:** Morning Aarti (`06:00 AM`) was listed in the darshan timings, which temple authorities requested removed.
* **Discrepancy 3:** Evening Darshan was listed as `04:00 PM - 09:00 PM` and Evening Aarti was listed as `07:30 PM`.
* **Fix Applied:** Updated `src/components/layout/Footer.jsx`:
  - Retained exclusively verified contact numbers (`+91-9411025124`).
  - Removed Morning Aarti badge.
  - Adjusted Evening Darshan to authentic temple timing: `02:00 PM - 06:00 PM`.
  - Adjusted Evening Aarti to authentic sunset timing: `06:00 PM`.

### 2.3 Static vs. Dynamic Content Architecture
* Previously, announcements, video clips, and temple landmarks were hardcoded in React bundles, requiring code deployments for minor notices.
* **Fix Applied:** Introduced 7 dedicated database tables in Laravel (`devotional_videos`, `announcements`, `historical_timelines`, `jambudweep_landmarks`, `faqs`, `homepage_sections`, `admin_activity_logs`) backed by RESTful APIs with Sanctum authentication and an intuitive Admin CMS.

---

## 3. Preserved Architecture & Invariants
* All existing public routes (`/about`, `/leaders`, `/gallery`, `/events`, `/jambudweep`, `/donations`, `/contact`, `/news`) were preserved without modification.
* Existing design tokens and color variables (`#6E2525`, `#FAF7F0`, `#C6A15B`) were strictly respected.
* Existing secure Sanctum cookie/token architecture in `src/admin/api/client.js` was maintained.
