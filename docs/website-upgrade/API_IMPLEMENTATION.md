# RESTful API Implementation & Architecture
**Project:** Shri Digambar Jain Atishaya Kshetra, Jambudweep Hastinapur  

---

## 1. Architecture
All API endpoints are implemented in Laravel 13 using standard RESTful design principles. Public endpoints offer lightweight cached reads, while mutation endpoints require Laravel Sanctum bearer authentication and CSRF protection.

---

## 2. API Endpoints Reference

### 2.1 Devotional Videos
* `GET /api/videos`: List all active videos (supports `?category=...` filter).
* `GET /api/videos/featured-bhajan`: Returns current Bhajan of the Day.
* `GET /api/videos/pravachans`: Returns latest spiritual discourses.
* `POST /api/videos`: (Auth) Create new video with regex URL validation.
* `PUT /api/videos/{id}`: (Auth) Update video details.
* `DELETE /api/videos/{id}`: (Auth) Delete video.
* `POST /api/videos/{id}/bhajan-of-the-day`: (Auth) Set as featured Bhajan of the Day.

### 2.2 Announcements
* `GET /api/announcements`: List active announcements filtered by date range.
* `POST /api/announcements`: (Auth) Create announcement.
* `PUT /api/announcements/{id}`: (Auth) Update announcement.
* `DELETE /api/announcements/{id}`: (Auth) Delete announcement.

### 2.3 Landmarks & Heritage
* `GET /api/landmarks`: List active monuments.
* `GET /api/landmarks/{idOrSlug}`: Fetch single landmark by ID or slug.
* `POST /api/landmarks`, `PUT /api/landmarks/{id}`, `DELETE /api/landmarks/{id}`: (Auth) CRUD.

### 2.4 Timeline & FAQs
* `GET /api/timeline`: Chronological milestones.
* `GET /api/faqs`: Categorized questions and answers.
* CRUD operations protected under Sanctum middleware.

### 2.5 Homepage Sections
* `GET /api/homepage-sections`: Section list with order and active status.
* `POST /api/homepage-sections/{id}/toggle`: (Auth) Toggle visibility.
* `PUT /api/homepage-sections/{id}`: (Auth) Update order/metadata.

### 2.6 Dashboard & Audit
* `GET /api/admin/stats`: (Auth) Real database counts for all entities.
* `GET /api/admin/activity-logs`: (Auth) Paginated administrative audit logs.
