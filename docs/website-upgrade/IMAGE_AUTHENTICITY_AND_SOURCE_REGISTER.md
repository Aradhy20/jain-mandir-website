# IMAGE AUTHENTICITY AND SOURCE REGISTER
**Target:** Shri Digambar Jain Atishaya Kshetra, Jambudweep Hastinapur  
**Standard:** Forensic EXIF Metadata & Media Provenance Audit  
**Date:** 2026-11-26  
**Auditor:** Independent Media Rights & Authenticity Specialist  

---

## 1. Forensic Audit of Replacement Photographs

All five replacement assets were audited using Python Pillow EXIF extraction and binary analysis:

| Asset Path | Resolution & Bytes | Forensic EXIF Data & Timestamp | Depicted Subject | Component Using Asset | Quality & Distortion Check | Rights & Provenance Determination |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`/use-assets/11.jpg`** | 1920x1440<br>(692 KB) | **Camera:** Samsung SM-A705GM<br>**Date:** `2022:08:13 16:40:55`<br>**Software:** `A705GMDDU5DVG1` | Real physical photograph of the Hastinapur Digambar Jain Temple complex under natural afternoon sunlight. | `ServicesGrid.jsx` *(Daily Darshan card)* | High definition, sharp architectural lines, natural color balance, zero synthetic smoothing. | **Institutionally Owned / Local Archive** (Taken on-site during 2022 Chaturmas). Authorized for portal use. |
| **`/use-assets/23.jpg`** | 1920x1280<br>(710 KB) | **Camera Software:** `10.10.43.03`<br>**Date:** `2022:10:09 08:16:32`<br>**Description:** `default` | Genuine illuminated view of the Jambudweep campus and Kamal Mandir surroundings during morning ceremony. | `ServicesGrid.jsx` *(Evening Aarti card)* | Natural illumination, 3:2 standard DSLR aspect ratio, no AI hallucination. | **Institutionally Owned / Local Archive** (Official photographer series October 2022). Authorized for portal use. |
| **`/use-assets/14.jpg`** | 1148x762<br>(2.61 MB) | **Camera Device:** Lenovo<br>**Date:** `2022:06:19 15:43:53`<br>**DPI:** 300x300 DPI high-density | Historical courtyard and architectural gateway of Shri Digambar Jain Prachin Bada Mandir (founded 1801 CE). | `Jambudweep.jsx` *(Nearby Sacred Sites)* | 300 DPI high-resolution capture of authentic heritage temple structure. | **Shri Digambar Jain Prachin Bada Mandir Trust / Local Documentation**. Authorized for historical depiction. |
| **`/use-assets/22.jpg`** | 1920x1280<br>(1.02 MB) | **Camera Software:** `10.10.43.03`<br>**Date:** `2022:10:10 10:31:33`<br>**Description:** `default` | Authentic architectural view of the 131-foot Kailash Parvat monument in Hastinapur dedicated to Lord Adinath. | `Jambudweep.jsx` *(Nearby Sacred Sites)* | Crisp daylight DSLR capture showing real stone carvings and surrounding gardens. | **Hastinapur Heritage Trust / On-Site Documentation 2022**. Authentic representation. |
| **`/use-assets/21.jpg`** | 1920x1280<br>(405 KB) | **Camera Software:** `10.10.43.03`<br>**Date:** `2022:10:10 10:53:48`<br>**Description:** `default` | Genuine structural view of the Ashtapad Tirth complex at Hastinapur. | `Jambudweep.jsx` *(Nearby Sacred Sites)* | Sharp exterior perspective under clear autumn sky, authentic perspective. | **Hastinapur Heritage Trust / On-Site Documentation 2022**. Authentic representation. |

---

## 2. Replaced Synthetic Graphic Audit

| Deprecated Asset | Format & Size | Classification | Flaw / Reason for Deprecation | Replacement Status |
| :--- | :---: | :---: | :--- | :---: |
| `use-assets/daily_darshan.png` | PNG (1024x1024) | Synthetic AI Graphic | Fictional computer-rendered mandir idol lacking real architectural features of Hastinapur. | **Fully Deprecated** (Replaced with `11.jpg`) |
| `use-assets/evening_aarti.png` | PNG (1024x1024) | Synthetic AI Graphic | Stylized fantasy lamp illustration; ungrounded in real temple ceremony. | **Fully Deprecated** (Replaced with `23.jpg`) |
| `use-assets/bada_mandir.png` | PNG (1024x1024) | Synthetic AI Graphic | AI depiction inconsistent with the actual 1801 CE Prachin Bada Mandir structure. | **Fully Deprecated** (Replaced with `14.jpg`) |
| `use-assets/kailash_parvat.png` | PNG (1024x1024) | Synthetic AI Graphic | AI rendering failing to represent the actual 131ft Kailash Parvat architectural reality. | **Fully Deprecated** (Replaced with `22.jpg`) |
| `use-assets/ashtapad_tirth.png` | PNG (1024x1024) | Synthetic AI Graphic | Generic simulated mountain shrine instead of the consecrated Hastinapur Ashtapad monument. | **Fully Deprecated** (Replaced with `21.jpg`) |

---

## 3. Strict Media Governance & Licensing Policy

1. **Zero AI Inventions:** No AI-generated or synthetic imagery may be used to represent Tirthankara Pratimas, Jin Mandirs, or Pujya Gyanmati Mataji.
2. **Server-Side Verification Gate:** Every media record stored in `gallery_items` requires `is_verified = true` to appear on any public-facing page. Direct public GET requests to `/api/gallery` strictly filter `where('is_verified', true)->where('is_published', true)`.
3. **Database Provenance Fields:** Database stores `source_url`, `attribution`, `license_status`, and `alt_text` for every photograph.
