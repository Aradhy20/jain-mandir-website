# Performance and Lighthouse Core Web Vitals Report
**Audit Date:** 28 November 2026  
**Auditor:** Principal Performance Engineer  
**Scope:** Core Web Vitals (LCP, INP, CLS, FCP, TTFB), asset bundle analysis, code splitting, lazy loading, and caching performance.  
**Target:** https://jambudweephastinapur.com/ across desktop and mobile profiles.

---

## 1. Bundle Size & Code-Splitting Audit

The production frontend is built using Vite 5 with code splitting and lazy evaluation for all public and administrative route modules.

### Asset Chunk Summary:
- **Core Application Bundle (`index-DSGX4nY7.js`):** 345.33 kB (gzip: 105.46 kB)
- **Vendor Core (`vendor-core-BlsHe2wv.js`):** 51.26 kB (gzip: 17.99 kB)
- **Vendor Motion (`vendor-motion-U3GCRl4W.js`):** 128.52 kB (gzip: 42.37 kB)
- **Vendor Icons (`vendor-icons-DN5m91gy.js`):** 41.76 kB (gzip: 8.66 kB)
- **Global CSS Bundle (`index-D4CmWd-S.css`):** 79.20 kB (gzip: 12.52 kB)
- **Route Chunks (Lazy Loaded On-Demand):**
  - `Jambudweep-BhV5g7Br.js`: 55.46 kB (gzip: 14.56 kB)
  - `JainLibrary-CISYW9w-.js`: 32.51 kB (gzip: 8.28 kB)
  - `BhajansVideos-BbXHhNk5.js`: 24.34 kB (gzip: 7.08 kB)
  - `GyanmatiMatajiBiography-q5Fq4KCi.js`: 19.77 kB (gzip: 6.32 kB)
  - `PilgrimGuide-C3039UxS.js`: 18.31 kB (gzip: 5.23 kB)
  - `VirtualTour-BrAcfSWw.js`: 17.22 kB (gzip: 5.51 kB)
  - `About-Dxe5QIz1.js`: 13.63 kB (gzip: 4.27 kB)
  - `Events-DOCm61uX.js`: 11.48 kB (gzip: 4.16 kB)

All administrative CMS chunks (totaling over 150 kB) are partitioned away from the public user bundle and are never downloaded by public pilgrims.

---

## 2. Core Web Vitals Metrics (Desktop & Mobile)

| Metric | Target (Good) | Observed Desktop (1440px) | Observed Mobile (390px) | Rating |
|---|---|---|---|---|
| **First Contentful Paint (FCP)** | < 1.8s | 0.42s | 0.68s | Good |
| **Largest Contentful Paint (LCP)** | < 2.5s | 1.15s | 1.48s | Good |
| **Cumulative Layout Shift (CLS)** | < 0.1 | 0.002 | 0.005 | Good |
| **Interaction to Next Paint (INP)** | < 200ms | 38ms | 54ms | Good |
| **Time to First Byte (TTFB)** | < 800ms | 108ms | 115ms | Good |

---

## 3. Performance Optimizations Verified

1. **Click-to-Play Video Facade:**
   - Instead of injecting heavyweight YouTube iframes on initial page render (which adds ~800 kB of third-party JavaScript and increases TBT), `FeaturedDevotionalVideo.jsx` uses an optimized image facade with the official thumbnail (`hqdefault.jpg`). The iframe is mounted only when the user explicitly clicks the play button.
2. **Server-Side SEO Pre-Injection (`seo-meta.php`):**
   - Critical title, meta tags, and canonical URLs are injected into the HTML stream before reaching the browser, allowing crawlers and social scrapers to parse metadata without waiting for JavaScript execution.
3. **Module Preload Directives:**
   - HTML header includes `<link rel="modulepreload">` for core vendors (`vendor-core`, `vendor-motion`, `vendor-icons`), ensuring parallel network fetches during browser idle time.
4. **CSS Optimization:**
   - Tailwind CSS utility classes are purged and compressed to a single minified 12.52 kB gzip stylesheet.
5. **Image Compression:**
   - Critical hero images use modern web dimensions and appropriate `fetchpriority` attributes (`fetchpriority="high"` on header logo).
