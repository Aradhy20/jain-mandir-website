# SEO & Metadata Optimization Strategy
**Project:** Shri Digambar Jain Atishaya Kshetra, Jambudweep Hastinapur  

---

## 1. Search Engine Optimization Highlights
The website was optimized for search engines to ensure that pilgrims, researchers, and devotees globally can discover authentic information regarding Jambudweep Hastinapur, Tirthankara birthplaces, darshan timings, and festival schedules.

---

## 2. Structured Schema & Meta Tags

### 2.1 OpenGraph & Twitter Cards
* Standardized `og:title`, `og:description`, `og:image`, and `og:url` across all pages.
* Canonical URLs pointing to `https://jambudweephastinapur.com/`.

### 2.2 JSON-LD Structured Data
* **TouristAttraction / PlaceOfWorship:** Identifies Jambudweep Hastinapur with geographic coordinates (Hastinapur, Meerut, Uttar Pradesh, India), opening hours, and official contact numbers.
* **FAQPage Schema:** Configured on the Pilgrim Guide and FAQ sections to enable Google rich snippet search answers.
* **VideoObject Schema:** Embedded for devotional bhajans and pravachans including thumbnail URL, upload date, and speaker details.

---

## 3. Performance & Core Web Vitals
* **Largest Contentful Paint (LCP):** Hero video utilizes preloaded high-priority assets without blocking main thread execution.
* **Cumulative Layout Shift (CLS):** Zero CLS maintained across video playback by establishing explicit aspect ratios (`aspect-video`, `h-full`) and isolate stacking contexts.
* **First Input Delay (FID) / INP:** JavaScript split into efficient vendor bundles (`vendor-core`, `vendor-motion`, `vendor-icons`).
