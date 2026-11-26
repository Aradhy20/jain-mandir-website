# Database Schema & Migrations
**Project:** Shri Digambar Jain Atishaya Kshetra, Jambudweep Hastinapur  

---

## 1. Schema Overview
Seven high-performance database tables were created using Laravel migrations, supporting SQLite, MySQL, and PostgreSQL environments.

---

## 2. Table Specifications

### 2.1 `devotional_videos`
| Column | Type | Modifiers | Description |
| :--- | :--- | :--- | :--- |
| `id` | bigint | auto_increment | Primary Key |
| `title` | string | not null | Title of bhajan or discourse |
| `youtube_url` | string | not null | Full validated YouTube URL |
| `youtube_id` | string(32) | index, not null | Extracted 11-char YouTube ID |
| `category` | enum | not null | `bhajan`, `aarti`, `pravachan`, `documentary`, `stotra` |
| `speaker_or_singer`| string | nullable | Acharya, Muni, or Singer name |
| `description` | text | nullable | Video overview |
| `thumbnail_url` | string | nullable | Cached or custom thumbnail |
| `duration` | string(32) | nullable | Runtime (e.g. 15:30) |
| `display_order` | integer | default(0) | Sequence priority |
| `is_active` | boolean | default(true) | Publication toggle |
| `is_bhajan_of_the_day` | boolean | default(false) | Featured on homepage |
| `timestamps` | timestamp | not null | Created and updated at |

### 2.2 `announcements`
* `id`, `title`, `content` (text), `priority` (`low`, `normal`, `high`, `urgent`), `start_date`, `end_date`, `link_url`, `link_text`, `is_active`, `display_order`, `timestamps`.

### 2.3 `historical_timelines`
* `id`, `year` (string), `title`, `description` (text), `image_url`, `order_index`, `is_active`, `timestamps`.

### 2.4 `jambudweep_landmarks`
* `id`, `name`, `name_hindi`, `slug` (unique), `short_description`, `full_description`, `significance`, `image_url`, `architectural_style`, `display_order`, `is_active`, `timestamps`.

### 2.5 `faqs`
* `id`, `question`, `answer` (text), `category` (`general`, `darshan`, `accommodation`, `guidelines`), `display_order`, `is_active`, `timestamps`.

### 2.6 `homepage_sections`
* `id`, `section_key` (unique), `display_name`, `description`, `display_order`, `is_active`, `config` (json), `timestamps`.

### 2.7 `admin_activity_logs`
* `id`, `user_id`, `action`, `module`, `details` (json), `ip_address`, `timestamps`.
