# Dynamic YouTube Video & Bhajan Management Module
**Project:** Shri Digambar Jain Atishaya Kshetra, Jambudweep Hastinapur  

---

## 1. Functional Scope
The Devotional Video & Bhajan Management Module enables temple administrators to curate and publish verified YouTube recordings of bhajans, aartis, pravachans, stotras, and documentaries.

---

## 2. Security & YouTube URL Parsing

### 2.1 Server-Side Validation (`DevotionalVideoController.php`)
Every submitted URL is strictly validated using regex against trusted YouTube domains:
```regex
/^(https?:\/\/)?(www\.|m\.)?(youtube\.com\/(watch\?.*v=|embed\/|v\/|shorts\/)|youtu\.be\/)([\w-]{11})([?&].*)?$/i
```
* **Strict ID Extraction:** Extracts the 11-character alphanumeric identifier (`[\w-]{11}`).
* **Allowlist Enforcement:** Blocks any arbitrary URL, javascript: protocol, or untrusted domain.
* **Thumbnail Resolution:** Defaults automatically to `https://i.ytimg.com/vi/{videoId}/hqdefault.jpg`.

### 2.2 Client-Side Click-to-Load Embed (`YouTubeEmbed.jsx`)
* **Zero Cookie Intrusion:** Uses privacy-enhanced domain `https://www.youtube-nocookie.com/embed/{videoId}`.
* **Performance Optimization:** Instead of loading heavy iframes immediately (saving ~600KB and dozens of HTTP requests per video), renders high-resolution YouTube poster with a golden play button. Clicking the play button mounts the interactive player on demand.

---

## 3. Video Categorization & Features
* **Categories:** `bhajan`, `aarti`, `pravachan`, `documentary`, `stotra`.
* **Bhajan of the Day Feature:** Administrators can toggle any bhajan to become the featured &quot;Bhajan of the Day&quot; on the homepage. Setting one video atomically clears the flag on all other videos (`POST /api/videos/{id}/bhajan-of-the-day`).
* **Duration & Speaker Attribution:** Supports speaker/singer naming (e.g. &quot;Aryika Shri Gyanmati Mataji&quot;) and duration formatting (`15:30`).
