# Devotional Security & Content Integrity Review

**Project:** Jambudweep Hastinapur  
**Branch:** `security/prelaunch-hardening`  
**Review Date:** 2026-11-28  
**Scope:** Security audit of the upgraded Devotional Experience section, YouTube embed architecture, video validation endpoints, Admin CMS controllers, and privacy safeguards.

---

## 1. Threat Modeling & Controls Summary

| Security Vector | Potential Vulnerability / Risk | Implemented Countermeasure | Verification Status |
| :--- | :--- | :--- | :--- |
| **Iframe Injection / XSS** | Malicious iframe src or raw HTML injection in video embed | Embedded component (`YouTubeEmbed.jsx`) strictly accepts alphanumeric 11-char video IDs and generates hardcoded URLs using `https://www.youtube-nocookie.com/embed/{id}`. Arbitrary HTML or iframes from CMS/API are never rendered directly. | **VERIFIED CLEAN** |
| **Network & Privacy Tracking** | Third-party tracking cookies loaded before user consent | Uses YouTube's privacy-enhanced mode (`youtube-nocookie.com`). Embed is strictly click-to-play: no iframe or external scripts are loaded until the user explicitly clicks the play button. | **VERIFIED CLEAN** |
| **Video ID Tampering** | Input of malicious protocols (e.g. `javascript:`, SSRF URLs) | Validated server-side in `YouTubeUrlParser` using strict regex matching official YouTube patterns (`youtube.com/watch?v=`, `youtu.be/`, `/embed/`, `/shorts/`). Invalid formats trigger `422 Unprocessable Entity`. | **VERIFIED CLEAN** |
| **Admin Route Authorization** | Unauthorized mutation of video records, featured flags, or status | Protected behind `auth:sanctum` and `admin` middleware in `routes/api.php`. Unauthenticated requests to `/api/videos` mutations or `/api/admin/*` receive `401 Unauthorized`. | **VERIFIED CLEAN** |
| **Relevance & Misinformation** | Promotion of unverified, off-topic, or defamatory video content | `DevotionalVideoController` enforces `$video->is_verified` checks before permitting videos to be published, featured, or made Homepage Feature. Toggling verified off automatically downgrades status to draft. | **VERIFIED CLEAN** |
| **Mass Assignment** | Injection of unpermitted columns during video creation/update | Guarded by Eloquent `$fillable` on `DevotionalVideo` and strict form request validation rules in `DevotionalVideoController`. | **VERIFIED CLEAN** |
| **Audit Logging** | Untracked administrative changes | All status changes, featured toggles, creations, updates, and deletions create an entry in `AdminActivityLog` recording `user_id`, `action`, `module`, and `ip_address`. | **VERIFIED CLEAN** |

---

## 2. YouTube Embed Security Analysis

The frontend component `src/components/common/YouTubeEmbed.jsx` enforces the following security boundaries:
1. **Video ID Sanitization:** Validated using `isValidYouTubeId(videoId)` (`/^[a-zA-Z0-9_-]{11}$/`). Any invalid ID triggers the fallback UI without rendering an iframe.
2. **Domain Isolation:** Restricts iframe domain strictly to `https://www.youtube-nocookie.com/`.
3. **Sandbox & Permissions:** Sets explicit allow attributes:
   `allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"`.
4. **Fallback Handling:** Catches loading errors and provides a safe external link rather than breaking the UI.

---

## 3. Rate Limiting & Input Validation

- **Auth Protection:** Login endpoints are throttled by `throttle:5,1`.
- **YouTube Metadata Lookup:** Endpoint `/api/videos/lookup-metadata` requires administrative authentication and validates input length (`max:500`) to prevent denial-of-service via oversized payloads.
- **Category Whitelist:** Only string values matching `DevotionalVideoController::CATEGORIES` are permitted by the controller.

---

## 4. Security Findings & Verdict

- **Critical Vulnerabilities:** 0
- **High Vulnerabilities:** 0
- **Medium Vulnerabilities:** 0
- **Low Vulnerabilities:** 0
- **Security Posture Verdict:** **PASS**

All security and content integrity criteria for the devotional homepage and video CMS upgrade have been verified and approved.
