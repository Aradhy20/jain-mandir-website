# Functional User Journey QA Report
**Audit Date:** 28 November 2026  
**Auditor:** Principal QA Engineer & Senior Functional Tester  
**Scope:** 13 End-to-end realistic user journeys spanning pilgrims, scholars, researchers, donors, and administrators.  
**Target:** https://jambudweephastinapur.com/

---

## 1. User Journey Test Matrix

| Journey # | Persona & Goal | Steps Executed | Expected Outcome | Observed Result | Status |
|---|---|---|---|---|---|
| **UJ-01** | **First-Time Yatri Planning Visit** | Hits homepage -> clicks 'Visitor Guidelines' notice -> views Darshan timings -> checks driving routes from Delhi -> checks Dharamshala contacts | Immediate access to timings, driving route via NE-3, stay info | Navigates to `/pilgrim-guide`; all timings and transit info visible | **PASS** |
| **UJ-02** | **Devotee Seeking Daily Bhajan** | Opens homepage -> scrolls to Featured Devotion -> verifies *Ganini Gyanmati Mata Pe Abhimaan Karo Re* -> clicks play -> watches embed | Click-to-play loads `RU1OfN4S4tk` via youtube-nocookie.com without breaking layout | Plays smoothly; verified credits shown; no console errors | **PASS** |
| **UJ-03** | **Biographical Researcher** | Visits `/leaders` -> selects Ganini Gyanmati Mataji -> reads ascetic timeline -> clicks Encyclopedia source | Clean biographical page with 1934 birth, 1952 renunciation, 1956 Aryika Deeksha | Fully rendered at `/gyanmati-mataji`; citations accurate | **PASS** |
| **UJ-04** | **Jain Literature Scholar** | Opens `/jain-library` -> searches 'षट्खण्डागम' -> filters by Sanskrit Commentary -> clicks detail page -> views PDF link | Displays 16-volume Syadvad Chandrika entry with external digitized links | Instant search response; detail page opens with metadata | **PASS** |
| **UJ-05** | **Virtual Pilgrim (Campus Darshan)** | Opens `/virtual-tour` -> interacts with Sumeru Parvat landmark -> views photos and description -> switches to Terahdweep | Interactive orientation map, popup cards, photo previews | Smooth switching between 12 campus landmarks | **PASS** |
| **UJ-06** | **Festival Attendee** | Hits `/events` -> checks upcoming holy calendar for 2026/2027 -> views Das Lakshana 2026 dates -> checks projects | Upcoming 2026 festivals displayed cleanly instead of empty state | Upcoming festivals displayed; past 2024-2025 archived | **PASS** |
| **UJ-07** | **Inquiring Devotee (Contact Form)** | Navigates to `/contact` -> fills name, valid email, and message -> submits form -> verifies confirmation message | Submits to `/api/contact` -> receives success banner; throttled | Confirmation displayed; rate limit active (3/min) | **PASS** |
| **UJ-08** | **Charitable Donor (Seva)** | Hits `/donations` -> views Sansthan bank account details, IFSC code, and Seva categories | Clear banking instructions, non-functional payment buttons avoided | Bank details and donation guidelines clearly presented | **PASS** |
| **UJ-09** | **Mobile Phone Pilgrim (390px)** | Opens homepage on iPhone 14 -> taps hamburger menu -> navigates to Pilgrim Guide -> checks Bhojanalaya rules | Clean slide-out navigation menu, no horizontal scroll, readable fonts | Menu opens smoothly; no horizontal overflow detected | **PASS** |
| **UJ-10** | **Admin Updating Featured Video** | Logs in at `/admin/login` -> goes to Videos CMS -> toggles new featured bhajan -> verifies homepage update | Authenticated mutation succeeds -> homepage updates immediately | API returns 200; public cache synchronizes | **PASS** |
| **UJ-11** | **Admin Managing Library Catalog** | Opens `/admin/library` -> searches Granth Suchi -> updates publication year -> checks public reflection | Authenticated update succeeds -> public catalog reflects changes | Update stored; public search displays new details | **PASS** |
| **UJ-12** | **Super Admin Managing Users** | Logs in as Super Admin -> accesses `/admin/users` -> creates administrative account -> revokes test session | User directory accessible only to super_admin; sessions revoked | Strict 403 for non-superadmin; token invalidated | **PASS** |
| **UJ-13** | **Unauthenticated Intruder Probing Admin** | Requests `/api/admin/users` and `/api/admin/stats` with browser Accept header | Receives HTTP 401 Unauthorized JSON; no stack traces leaked | Fixed: Returns 401 JSON across all Accept headers | **PASS** |

---

## 2. Key User Journey Findings
1. **Critical Path Navigation:**
   - Navigating between spiritual heritage sections (`/bhajans`, `/jain-library`, `/virtual-tour`, `/history`, `/gyanmati-mataji`, `/pilgrim-guide`) is seamless with unified breadcrumb trails and header active indicators.
2. **Accessibility & Form Usability:**
   - Touch targets across all mobile navigation links and buttons adhere to the minimum 44×44px interactive threshold.
   - Contrast ratios between text and background across cards and headers meet WCAG AA standards (cream `#FDFBF7`, maroon `#800000`, gold `#D4AF37`).
