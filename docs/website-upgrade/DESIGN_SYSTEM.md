# Jain Spiritual Heritage Design System
**Project:** Shri Digambar Jain Atishaya Kshetra, Jambudweep Hastinapur  

---

## 1. Visual Direction & Philosophy
The Jambudweep Hastinapur design system reflects the sacred atmosphere of Jain spiritual heritage: peace, restraint, spiritual clarity, and architectural majesty. It blends classical Indian temple motifs with modern, high-contrast, accessible digital typography.

---

## 2. Color Palette & Token Definitions

| Color Name | Hex Code | Tailwind Token | Semantic Usage |
| :--- | :--- | :--- | :--- |
| **Deep Temple Maroon** | `#6E2525` | `primary-dark` / `primary` | Sacred focal points, badges, hero accents, primary buttons |
| **Temple Gold** | `#C6A15B` | `accent` / `amber-400` | Spiritual radiance, active tabs, stars, milestone years, borders |
| **Warm Ivory** | `#FAF7F0` | `surface` / `surface-warm` | Background canvas for readable editorial prose |
| **Dark Charcoal / Text** | `#292522` | `text-main` | Primary headings, high-contrast reading text |
| **Soft Sand / Stone** | `#EEE5D7` | `border-primary/20` | Gentle dividers, card borders, and subtle containers |
| **Deep Devotional Charcoal**| `#0A0A0A` / `#141414` | Admin theme / Hero Overlay | Cinematic video backdrops, admin CMS surfaces |

---

## 3. Typography Architecture

* **Editorial & Sacred Headings:** `Playfair Display`, `Cinzel`, `Merriweather`, serif.
* **Body Text & Information Hierarchy:** `Inter`, `sans-serif` (clean geometric readability across mobile and desktop).
* **Hindi & Sanskrit Script:** Natively optimized font stack (`Noto Sans Devanagari`, sans-serif) for mantras, Hindi landmark titles, and Tirthankara names.

---

## 4. Component Patterns

### 4.1 Spiritual Cards
* Soft backdrop blur (`backdrop-blur-sm`).
* Warm borders with gold and maroon accents (`border-primary/10 hover:border-accent/40`).
* Gentle elevation transitions (`hover:-translate-y-1 hover:shadow-xl duration-300`).

### 4.2 YouTube & Video Embeds
* Zero-layout-shift aspect ratio containers (`aspect-video`).
* Click-to-load privacy thumbnail states to avoid intrusive third-party cookies on initial page render.
* Rounded corners matching the sanctuary aesthetic (`rounded-2xl`).

### 4.3 Badges & Tags
* Micro-typography with subtle tracking (`text-[11px] font-bold uppercase tracking-wider`).
* Pill styling for priority tags (`urgent`, `high`, `normal`, `bhajan`, `pravachan`).
