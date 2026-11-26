# Homepage Transformation Specification
**Project:** Shri Digambar Jain Atishaya Kshetra, Jambudweep Hastinapur  

---

## 1. Overview
The homepage was upgraded into an engaging, multi-layered spiritual pilgrimage hub. All existing sections were retained while seamlessly integrating 7 new devotional and informative modules controlled dynamically via database settings.

---

## 2. Sequential Hero Video Architecture

### 2.1 Video Playlist Sequencing
The hero section dynamically cycles through 5 authentic, high-definition temple video assets stored in `/public/use-assets/`:
1. **Kamal Mandir (Lotus Temple):** `kamal_mandir_2.mp4`
   - *Subtitle:* A breathtaking marvel of contemporary Jain architectural grandeur.
2. **Sumeru Parvat Campus:** `sumeru_parvat_2.mp4`
   - *Subtitle:* The sacred circular continent depicted with cosmological precision.
3. **Mount Sumeru Majesty:** `sumeru_parvat_3.mp4`
   - *Subtitle:* Soaring 101 feet high, representing the center of the universe.
4. **Spiritual Sanctum:** `sumeru_parvat_5.mp4`
   - *Subtitle:* A sanctuary of eternal peace and meditation in sacred Hastinapur.
5. **Divine Panorama:** `sumeru_parvat_6.mp4`
   - *Subtitle:* Sacred tirth kshetra sanctified by three Tirthankaras.

### 2.2 Technical Invariants
* Single active `<video>` node at any instant — eliminating memory leaks and visual ghosting.
* `muted`, `autoPlay`, and `playsInline` attributes enable universal browser autoplay.
* Event-driven advancement using HTML5 `onEnded` instead of arbitrary setTimeout timers.
* Fallback poster gracefully displayed before video initialization.

---

## 3. New Homepage Sections

1. **Divine Updates (`DivineUpdates.jsx`):** Real-time noticeboard displaying temple announcements, festival dates, and urgent updates with priority badges.
2. **Bhajan of the Day (`BhajanOfTheDay.jsx`):** Curated daily devotional song or Aarti with singer attribution, duration, and click-to-load playback.
3. **Latest Pravachan & Discourses (`PravachanSection.jsx`):** Teachings by Pujya Ganini Pramukh Aryika Shri Gyanmati Mataji and revered Munis.
4. **Explore Jambudweep Landmarks (`ExploreJambudweep.jsx`):** Interactive showcase of Sumeru Parvat, Kamal Mandir, Dhyan Mandir, and Teen Murti Mandir.
5. **Historical Timeline (`HistoricalTimeline.jsx`):** Chronological heritage milestones from Mataji's 1974 vision through foundation in 1982 to the present day.
6. **Pilgrim Info & Darshan Timings (`PilgrimInfo.jsx`):** Temple opening hours (`05:30 AM - 12:00 PM` & `02:00 PM - 06:00 PM`), travel distances from Delhi/Meerut, dharamshala details, and interactive FAQ accordion.
7. **Spiritual Knowledge & Jain Philosophy (`SpiritualKnowledge.jsx`):** Summary of Ahimsa, Anekantavada, Aparigraha, and the sacred history of Tirthankaras Shantinatha, Kunthunatha, and Aranatha born at Hastinapur.
