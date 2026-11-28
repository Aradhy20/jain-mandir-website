# LIVE BHAJAN COLLECTION — ACCEPTANCE QA REPORT

**Live URL Tested:** `https://jambudweephastinapur.com/bhajans`  
**Audit Date & Time (Asia/Kolkata):** 28 November 2026, 13:22 IST  
**Branch:** `security/prelaunch-hardening`  

---

## 1. Deployment Verification (`NOT DEPLOYED`)

| Check | Expected (`556d916`) | Actual Live / Remote State | Status |
| :--- | :--- | :--- | :---: |
| **Remote `origin/security/prelaunch-hardening`** | `556d916` | `3778f66` (`556d916` is local-only, not pushed) | **NOT DEPLOYED** |
| **Live Frontend Bundle** | `assets/index-CkOW3cs1.js` | `assets/index-q8KBGMWr.js` (`3778f66`) | **NOT DEPLOYED** |
| **Live `/bhajans` Language Filter & New Credits UI** | Present (`hasLangFilter=True`) | `hasLangFilter=False` across all 4 viewports | **NOT DEPLOYED** |
| **Live DB Columns (`title_hi`, `singer`, `rights_status`, etc.)** | Present | `HAS_TITLE_HI=NO`, `HAS_SINGER=NO`, `HAS_RIGHTS_STATUS=NO` | **NOT DEPLOYED** |
| **Live `devotional_videos` Count** | `20` (`10` existing + `10` new) | `10` (existing 10 only; zero duplicates) | **NOT DEPLOYED** |

---

## 2. Verification of the 10 New YouTube Videos (oEmbed + Live Presence)

All 10 YouTube IDs from `https://encyclopediaofjainism.com/ज्ञानमती-माता-जी-भजन/` were validated against YouTube's live oEmbed API (`HTTP 200`, embeddable, channel `JainbhajanbyChandanamatimataji`), **but none of the 10 are deployed to production `/api/videos` yet**:

| Video ID | YouTube oEmbed Status | Live `/api/videos` Status | Attributed Channel / Category (`556d916`) |
| :--- | :---: | :---: | :--- |
| `209Rt-Xh0Lo` | **PASS** (HTTP 200) | **NOT DEPLOYED** | `JainbhajanbyChandanamatimataji` / Dedicated to Gyanmati Mataji (Class E) |
| `3HxNa1uygHw` | **PASS** (HTTP 200) | **NOT DEPLOYED** | `JainbhajanbyChandanamatimataji` / Dedicated to Gyanmati Mataji (Class E) |
| `FFl8rw2pCcg` | **PASS** (HTTP 200) | **NOT DEPLOYED** | `JainbhajanbyChandanamatimataji` / Dedicated to Gyanmati Mataji (Class E) |
| `Gq8eHpui9e0` | **PASS** (HTTP 200) | **NOT DEPLOYED** | `JainbhajanbyChandanamatimataji` / Dedicated to Gyanmati Mataji (Class E) |
| `NAj6MIW-6BQ` | **PASS** (HTTP 200) | **NOT DEPLOYED** | `JainbhajanbyChandanamatimataji` / Dedicated to Gyanmati Mataji (Class E) |
| `UISwU0UaxEc` | **PASS** (HTTP 200) | **NOT DEPLOYED** | `JainbhajanbyChandanamatimataji` / Dedicated to Gyanmati Mataji (Class E) |
| `UfTm2byGp2I` | **PASS** (HTTP 200) | **NOT DEPLOYED** | `JainbhajanbyChandanamatimataji` / Aryika Chandnamati Mataji (Class C) |
| `W_mwyPiGaLw` | **PASS** (HTTP 200) | **NOT DEPLOYED** | `JainbhajanbyChandanamatimataji` / General Jain Bhajans (Class F) |
| `mTGIfWwmzoE` | **PASS** (HTTP 200) | **NOT DEPLOYED** | `JainbhajanbyChandanamatimataji` / Dedicated to Gyanmati Mataji (Class E) |
| `rWfKZTDLrcE` | **PASS** (HTTP 200) | **NOT DEPLOYED** | `JainbhajanbyChandanamatimataji` / Dedicated to Gyanmati Mataji (Class E) |

---

## 3. Live Regression & Responsive QA (`/bhajans` on Production `3778f66`)

- **1440×900, 1366×768, 768×1024, 390×844:** `0` JS console errors, `0` failed API requests, `0` broken thumbnails, `0` horizontal overflow (**`PASS — LIVE VERIFIED`** for existing 10-video page).
- **Admin Videos Module (`ManageVideos.jsx`):** Existing module loads on live (`errs=0, fails=0`), but new fields (`title_hi`, `singer`, `lyricist`, `composer`, `dedicated_to`, `language`, `rights_status`) are **`NOT DEPLOYED`**.
- **Screenshots (`LIVE PRODUCTION`):** `docs/website-upgrade/qa-evidence/live-bhajans/live-bhajans-1440.png` and `live-bhajans-390.png`.

---

## 4. Safe Deployment Commands (Awaiting Approval)

```bash
git push origin security/prelaunch-hardening
npm run build && rsync -avz --exclude='api' dist/ hostinger:domains/jambudweephastinapur.com/public_html/
rsync -avz --exclude='.git' --exclude='.env' --exclude='database/database.sqlite' --exclude='.phpunit.result.cache' --exclude='storage/logs/*.log' --exclude='vendor/' backend/ hostinger:domains/jambudweephastinapur.com/backend/
ssh hostinger 'PHP84=/opt/alt/php84/usr/bin/php && cd ~/domains/jambudweephastinapur.com/backend && $PHP84 artisan migrate --force && $PHP84 artisan db:seed --class=BhajanCollectionSeeder --force && $PHP84 artisan config:cache && $PHP84 artisan route:cache'
```

---

## 5. Final Decision

**`LIVE BHAJAN COLLECTION — NOT DEPLOYED`**
