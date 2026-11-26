# PDF RIGHTS & COPYRIGHT COMPLIANCE REGISTER

**Project:** Jain Digital Knowledge Library — Jambudweep Hastinapur  
**Policy Effective:** 2026-11-26  
**Governing Standard:** Zero Unauthorized Scraping, Private Quarantine Storage, Mandatory Server-Side Rights Gates  

---

## 1. Three-Tier Access Mode Governance

Every record in `library_books` operates under one of three strictly enforced `access_mode` states:

| Mode | Database State Required | Public UI Behavior | Server PDF Route Behavior |
| :--- | :--- | :--- | :--- |
| **Mode A: `authorized_pdf`** | `status = 'published'` AND `access_mode = 'authorized_pdf'` AND `permission_status = 'authorized'` AND non-empty `rights_holder` + `license_type` + genuine `%PDF-` file in `storage/app/private/library_pdfs/` | Renders **"Read Online"** (interactive zoom/fullscreen viewer modal) and **"Download Authorized PDF"** button | `GET /api/library/books/{slug}/pdf` & `/download` return `HTTP 200` (`application/pdf`, `X-Content-Type-Options: nosniff`) |
| **Mode B: `external_link_only`** | `access_mode = 'external_link_only'` AND verified `https://` `digital_catalogue_url` | Renders **"Read on Jainebooks"** external link with sign-in disclosure | Returns `HTTP 403` (local PDF streaming/downloading strictly blocked) |
| **Mode C: `metadata_only`** | `access_mode = 'metadata_only'` AND `permission_status IN ('metadata_only', 'pending_review', 'restricted', 'unverified')` | Renders bilingual citation, Granth Suchi #, and verification notice; zero fake download controls | Returns `HTTP 403` (or `HTTP 404` for drafts/archived items) |

---

## 2. Implemented Security Controls

1. **Private Storage Quarantine:** Admin-uploaded PDFs are saved exclusively via `Storage::disk('local')` (`storage/app/private/library_pdfs/`), outside Laravel's web-accessible `public/` directory.
2. **Hidden Sensitive Attributes:** `LibraryBook::$hidden` explicitly strips `protected_pdf_path` and `pdf_original_filename` from every public API JSON payload.
3. **Magic-Byte Verification:** `LibraryController::uploadPdf` validates MIME/extension AND checks the first 5 binary bytes match `%PDF-`, rejecting HTML/script payloads masquerading as `.pdf`.
4. **Non-SVG Cover Enforcement:** `LibraryController::uploadCover` permits only `jpg`, `jpeg`, `png`, `webp` up to 5 MB and blocks `.svg` to prevent stored XSS.
5. **Rights Gate on Admin Mutations & Bulk CSV:** Attempting to save `access_mode = 'authorized_pdf'` without `permission_status = 'authorized'`, `rights_holder`, and `license_type` returns `HTTP 422`. Bulk CSV imports (`POST /api/library/import-csv`) force unknown/unverified items to safe `metadata_only` or `external_link_only` defaults.
6. **External Jainebooks Compliance:** Zero authenticated scraping, token replay, or third-party PDF mirroring was executed against `jainebooks.org`. All 26 external works remain direct outbound attribution links.

---

## 3. Initial Inventory Summary

- **Encyclopedia Granth Suchi Bibliographic Records:** 352 (`metadata_only`)
- **Jainebooks Digitized Catalog Records:** 26 (`external_link_only`)
- **Admin-Uploaded Authorized Local PDFs:** 0 at initial seed (ready for temple administrator upload via `/admin/library`)
