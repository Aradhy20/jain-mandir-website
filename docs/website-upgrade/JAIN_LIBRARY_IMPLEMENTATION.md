# JAIN DIGITAL KNOWLEDGE LIBRARY — TECHNICAL IMPLEMENTATION REPORT

**Routes:** `/jain-library`, `/jain-library/:slug`, `/admin/library`  
**Repository:** `Aradhy20/jain-mandir-website` (`security/prelaunch-hardening`)  
**Date:** 2026-11-26  

---

## 1. Database Architecture

Migration: `backend/database/migrations/2026_11_26_000004_create_library_books_table.php`

- **`library_categories` (12 records):** `id`, `name`, `hindi_name`, `slug`, `description`, `display_order`
- **`library_books` (378 seeded records):**
  - Core identification & bilingual indexing: `category_id`, `slug`, `bibliography_number`, `hindi_title`, `english_title`, `transliteration`, `alternative_title`, `author`
  - Publication metadata: `category`, `language`, `volume_part`, `pages_count`, `publisher`, `publication_year`, `isbn_or_code`, `description`
  - Links & display: `bibliography_source_url`, `digital_catalogue_url`, `cover_image_url`, `is_cover_placeholder`
  - Governance & rights tracking: `access_mode` (`authorized_pdf` | `external_link_only` | `metadata_only`), `permission_status`, `rights_holder`, `license_type`, `attribution`, `verification_status`, `verified_by_admin_id`, `permission_verified_at`
  - Quarantine private storage (hidden from public JSON via `$hidden`): `protected_pdf_path`, `pdf_file_size`, `pdf_original_filename`
  - Publishing & metrics: `edition_group`, `related_book_ids`, `status` (`published` | `draft` | `archived`), `is_featured`, `display_order`, `view_count`

---

## 2. Backend API Endpoints (`LibraryController`)

### Public Endpoints
- `GET /api/library/categories` — Lists all 12 categories with published book counts (`published_books_count`) and catalog summary totals.
- `GET /api/library/books` — Bilingual Unicode Hindi + English search (`search`), plus `category`, `language`, `volume_part`, `publisher`, `access_mode`, `pdf_available`, `online_reader`, `featured_only`, and sorting (`bibliography`, `featured`, `popular`, `title`, `newest`) with pagination. Excludes `draft`/`archived` items for non-admin requests.
- `GET /api/library/books/{slug}` — Fetches publication profile, increments `view_count`, and returns up to 6 companion/related works.
- `GET /api/library/books/{slug}/pdf` & `GET /api/library/books/{slug}/download` — Streams or downloads locally hosted PDFs **only** when `status = 'published'`, `access_mode = 'authorized_pdf'`, `permission_status = 'authorized'`, and private file exists on `local` disk; returns HTTP `403` otherwise.
- `GET /api/library/covers/{filename}` — Safely serves admin-uploaded JPG/PNG/WEBP cover images by strict basename sanitization.

### Admin CMS Endpoints (`auth:sanctum` + `admin` middleware)
- `GET /api/admin/library/books` — Admin listing across all statuses (`published`, `draft`, `archived`).
- `POST /api/library/books`, `PUT /api/library/books/{libraryBook}`, `DELETE /api/library/books/{libraryBook}` — CRUD + archival with rights validation and `AdminActivityLog` audit entries.
- `POST /api/library/books/{libraryBook}/upload-cover` — Accepts JPG/PNG/WEBP (`<= 5 MB`), blocks SVG.
- `POST /api/library/books/{libraryBook}/upload-pdf` — Accepts PDF (`<= 50 MB`), verifies `%PDF-` magic header, stores privately in `storage/app/private/library_pdfs`, requires rights metadata for authorization.
- `GET /api/library/books/{libraryBook}/preview-pdf` — Admin-only preview of private PDFs regardless of publication status.
- `POST /api/library/import-csv` — Bulk imports CSV bibliographies safely defaulting unknown entries to `metadata_only` or `external_link_only`.

---

## 3. Frontend Architecture

- `src/pages/JainLibrary.jsx` — Main Knowledge Library workspace with summary ribbon, featured canonical showcase, 12-category visual selector, debounced Unicode Hindi + English multi-filter search bar, paginated catalog cards, curated scriptural collections, external repositories section, and Granth Suchi heritage bio.
- `src/pages/LibraryBookDetail.jsx` — Dedicated book detail view (`/jain-library/:slug`) with SEO `Book` Schema.org JSON-LD, bilingual titles, citation copy button, strict Mode A/B/C reader actions, and companion volumes.
- `src/components/Library/BookCoverPlaceholder.jsx` — Clean maroon & gold manuscript placeholder displaying `"Metadata Record • No Cover Scan"` when digital cover scans are unavailable, or lazy-loaded authentic covers where present.
- `src/components/Library/PdfReaderModal.jsx` — Interactive online PDF reader modal (`70%`–`160%` zoom, fullscreen size toggle, mobile new-tab link, and download button rendered exclusively for `authorized_pdf` works).
- `src/components/Home/ExploreAndLearn.jsx` — Homepage editorial portal uniting Virtual Jambudweep Tour (`/virtual-tour`) and Jain Digital Knowledge Library (`/jain-library`).
- `src/admin/pages/ManageLibrary.jsx` — Admin CMS page (`/admin/library`) for catalog management, PDF uploads & rights clearance, cover uploads, previewing, archiving, and CSV bulk imports.
