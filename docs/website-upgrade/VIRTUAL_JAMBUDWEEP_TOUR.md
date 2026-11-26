# VIRTUAL JAMBUDWEEP TOUR — ARCHITECTURE & MEDIA AUTHENTICITY REPORT

**Route:** `/virtual-tour`  
**Admin CMS Route:** `/admin/landmarks`  
**Branch:** `security/prelaunch-hardening`  
**Date:** 2026-11-26  

---

## 1. Honest Visual Architecture Decisions

Because no verified 3D CAD mesh or equirectangular 360° panorama captures currently exist in the repository—and generating speculative 3D replicas or relabeling flat photos as 360° panoramas compromises factual integrity—the Virtual Jambudweep Tour implements two grounded, truthful exploration modes:

1. **Interactive High-Resolution Guided Tour Stage (`/virtual-tour` Photo Inspector):**
   - Multi-angle authentic EXIF-verified drone and DSLR campus photographs from `public/use-assets/`.
   - Smooth zoom (`100%`–`250%`), mouse/touch drag panning, keyboard navigation (`ArrowLeft` / `ArrowRight`), and zone filtering (`Core Mandala`, `Sacred Temples`, `Water Channels`, `Research & Memorials`, `Hastinapur Sacred Heritage`).
   - Built-in Documentary View integrating the verified Paras TV documentary broadcast (`video_id: qIw-zXD312M`) via privacy-enhanced `youtube-nocookie.com`.
2. **Interactive Aerial Campus Orientation Map (`Aerial Campus Map` mode):**
   - Plots numbered, clickable landmark hotspots (`map_x`, `map_y` percentages) directly over the authentic DJI drone aerial overview photograph (`/use-assets/22.jpg`), strictly labeled as a schematic orientation overlay rather than fabricated surveyor GPS coordinates or exact metric room measurements.

---

## 2. Verified Tour Stops & Corrected Asset Provenance

During implementation visual audit, landmark image mappings were verified against actual pixel content and EXIF metadata:

| Order | Tour Stop Name | Verified Zone | Primary Photo Asset | Verification Notes |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Mount Sumeru & Jambudweep Rachna** | Core Mandala | `/use-assets/23.jpg` | DJI FC3411 1920×1280 drone shot showing `"सुमेरु पर्वत"` signboard & bridge (fixed prior seeder mismatch where `/use-assets/14.jpg` indoor hall photo had been assigned). |
| 2 | **Kamal Mandir (Lotus Temple)** | Sacred Temples | `/use-assets/lotus_temple_wiki.jpeg` | 1920×1440 white marble lotus temple photo with water moat (replaced prior `/use-assets/11.jpg` indoor garland card photo). |
| 3 | **Dhyan Mandir (Meditation Center)** | Sacred Temples | `/use-assets/dhyan_mandir.jpg` | 1440×1080 entrance view showing `"ध्यान मन्दिर – Meditation Temple"` signage & grass mound. |
| 4 | **Lavana Samudra Channel & Nauka Vihar** | Water Channels | `/use-assets/16.jpg` | 1160×536 wide aerial view clearly depicting turquoise moat canal and boats around Jambudweep island. |
| 5 | **Bhagwan Rishabhdev Aahar Mahal** | Research & Memorials | `/use-assets/15.jpg` | 1494×726 sandstone monument photo clearly inscribed `"भगवान ऋषभदेव आहार महल"`. |
| 6 | **Ashtapad & Golden Peak Complex** | Sacred Temples | `/use-assets/24.jpg` | DJI FC3411 1920×1280 aerial drone shot showing golden stepped pyramid roof & white triple shikharas. |
| 7 | **Indoor Cosmological Exhibition & Chaubisi Hall** | Research & Memorials | `/use-assets/14.jpg` | 300 DPI indoor octagonal-windowed marble exhibition rotunda showing miniature Adhaidweep models. |
| 8 | **Raksha Bandhan Mandir** | Hastinapur Sacred Heritage | `/use-assets/21.jpg` | DJI FC3411 1920×1280 facade capture inscribed `"रक्षाबंधन मन्दिर"`. |
| 9 | **Complete Campus Aerial Panorama** | Core Mandala | `/use-assets/22.jpg` | Full bird’s-eye drone campus panorama orienting every major monument. |

---

## 3. Database & Admin CMS Synchronization

- Migration `2026_11_26_000005_extend_jambudweep_landmarks_for_tour.php` added `tour_enabled`, `tour_zone`, `map_x`, `map_y`, `panorama_url`, `is_360_verified`, `gallery_images`, `video_id`, `source_attribution`, and `verified_notes` to `jambudweep_landmarks`.
- **Server-Side Panorama Honesty Guard:** `JambudweepLandmarkController` forces `is_360_verified = false` whenever `panorama_url` is empty and rejects non-HTTP/local image URLs (such as `javascript:`).
- **Admin CMS Fix (`ManageLandmarks.jsx`):** Reconciled legacy field mismatches (`name_hindi` -> `hindi_name`, `significance` -> `cosmology_reference`, `architectural_style` -> `architectural_significance`, `is_active` -> `is_featured` / `tour_enabled`) and exposed Virtual Tour zone, pin coordinates, and YouTube documentary ID controls.
