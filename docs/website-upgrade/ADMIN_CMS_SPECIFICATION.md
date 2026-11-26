# Dynamic Admin CMS Specification
**Project:** Shri Digambar Jain Atishaya Kshetra, Jambudweep Hastinapur  

---

## 1. Overview
The Admin CMS (`/admin`) provides full lifecycle management of all website content with role-based access control, real-time metrics, live previews, and instantaneous toggling of homepage sections.

---

## 2. Admin Modules

### 2.1 Dashboard (`AdminDashboard.jsx`)
* Live KPI metrics aggregated from the database: Total Videos, Active Announcements, Landmarks, FAQs, Timeline Milestones, Gallery Images, Blogs, and Events.
* Quick action cards for rapid data entry.
* Recent activity log displaying administrative actions.

### 2.2 YouTube & Bhajans Management (`ManageVideos.jsx`)
* Searchable and category-filtered grid of all media items.
* One-click &quot;Set as Bhajan of the Day&quot; feature.
* Modal for URL input with live YouTube video ID detection and thumbnail preview.
* Display order, speaker attribution, and duration fields.

### 2.3 Divine Announcements (`ManageAnnouncements.jsx`)
* Priority badges: `Urgent`, `High`, `Normal`, `Low`.
* Date range scheduling (`start_date`, `end_date`).
* Direct hyperlink attachments (`link_url`, `link_text`).

### 2.4 Homepage Section Manager (`ManageHomepage.jsx`)
* Controls visibility of all 16 distinct homepage sections with zero code redeployment.
* Instant toggle button calling `/api/homepage-sections/{id}/toggle`.
* Re-ordering and description editing.

### 2.5 Landmarks & Architecture (`ManageLandmarks.jsx`)
* Dual-language title support (English and Devanagari Hindi).
* URL slug generation, architectural categorization, and full spiritual significance markdown.

### 2.6 Historical Timeline (`ManageTimeline.jsx`)
* Heritage milestones by year from 1974 to present day.
* Chronological ordering controls.

### 2.7 Pilgrim FAQs (`ManageFaqs.jsx`)
* Grouped by category: `General`, `Darshan & Timings`, `Accommodation`, `Guidelines`.
* In-line question and answer updating.
