<?php
/**
 * Lightweight route-specific SEO & Open Graph metadata injector for Vite SPA.
 * Uses a strict route allowlist and HTML-escapes all output.
 */

$baseUrl = 'https://jambudweephastinapur.com';
$defaultImage = $baseUrl . '/use-assets/16.jpg';

$routes = [
    '/' => [
        'title' => 'Jambudweep Hastinapur — Jain Cosmology & Heritage',
        'description' => 'Explore the 250-ft Jambudweep model, 101-ft Mount Sumeru, Kamal Mandir, and Ganini Gyanmati Mataji’s legacy in Hastinapur.',
        'image' => $baseUrl . '/assets/images/jambudweep-sumeru-parvat-wide.webp',
        'h1' => 'Shri Digambar Jain Atishaya Kshetra, Jambudweep Hastinapur',
    ],
    '/about' => [
        'title' => 'About Jambudweep Hastinapur — History, Mission & Sansthan',
        'description' => 'Learn about Shri Digambar Jain Atishaya Kshetra Jambudweep, Digambar Jain Trilok Shodh Sansthan, and the vision of Pujya Ganini Gyanmati Mataji.',
        'image' => $baseUrl . '/use-assets/18.jpg',
    ],
    '/jambudweep' => [
        'title' => 'Jambudweep Complex & Cosmological Monuments — Hastinapur',
        'description' => 'Explore the 250-ft Jambudweep model, 101-ft Mount Sumeru, Kamal Mandir, Terahdweep Jinayalaya, Teenlok Tower, and pilgrim facilities at Hastinapur.',
        'image' => $defaultImage,
    ],
    '/history' => [
        'title' => 'Historical Milestones of Jambudweep (1965–Present) — Hastinapur',
        'description' => 'Chronological timeline of Shri Digambar Jain Atishaya Kshetra Jambudweep from Ganini Gyanmati Mataji’s 1965 Shravanabelagola vision to Mount Sumeru and Terahdweep Jinalaya.',
        'image' => $baseUrl . '/jambudweep/gyanmati_mataji.png',
    ],
    '/leaders' => [
        'title' => 'Spiritual Guides & Institutional Leaders — Jambudweep Hastinapur',
        'description' => 'Meet Pujya Ganini Pramukh Aryika Shri 105 Gyanmati Mataji, Aryika Chandnamati Mataji, Swasti Shri Ravindra Kirti Swami Ji, and Sansthan leadership.',
        'image' => $baseUrl . '/jambudweep/gyanmati_mataji.png',
    ],
    '/leaders/gyanmati-mataji' => [
        'title' => 'Param Pujya Ganini Pramukh Aryika Shiromani Shri 105 Gyanmati Mataji — Biography & Legacy',
        'description' => 'Complete biography of Ganini Pramukh Shri 105 Gyanmati Mataji: early life as Maina (1934), renunciation (1952), Aryika Deeksha (1956), Jambudweep vision, and 350+ literary works.',
        'image' => $baseUrl . '/jambudweep/gyanmati_mataji.png',
    ],
    '/gyanmati-mataji' => [
        'title' => 'Param Pujya Ganini Pramukh Aryika Shiromani Shri 105 Gyanmati Mataji — Biography & Legacy',
        'description' => 'Complete biography of Ganini Pramukh Shri 105 Gyanmati Mataji: early life as Maina (1934), renunciation (1952), Aryika Deeksha (1956), Jambudweep vision, and 350+ literary works.',
        'image' => $baseUrl . '/jambudweep/gyanmati_mataji.png',
    ],
    '/pilgrim-guide' => [
        'title' => 'Pilgrim & Visitor Guide — Shri Digambar Jain Atishaya Kshetra, Jambudweep Hastinapur',
        'description' => 'Comprehensive visitor guide for pilgrims to Jambudweep Hastinapur: temple Darshan timings, how to reach from Delhi/Meerut, Dharamshala accommodation, pure Jain Bhojanalaya rules, and visitor FAQs.',
        'image' => $baseUrl . '/use-assets/11.jpg',
    ],
    '/virtual-tour' => [
        'title' => 'Virtual Jambudweep Tour — Interactive Hastinapur Campus Darshan',
        'description' => 'Take an interactive virtual tour of Shri Digambar Jain Atishaya Kshetra, Jambudweep Hastinapur featuring verified campus photography, orientation map, and documentary exploration.',
        'image' => $defaultImage,
    ],
    '/learn' => [
        'title' => 'Jain Learning Centre & Educational Guides — Jambudweep Hastinapur',
        'description' => 'Explore beginner-friendly bilingual guides on Jain cosmology, Jambudweep, Mount Sumeru, Ganini Gyanmati Mataji, the 24 Tirthankaras, and Hastinapur heritage.',
        'image' => $baseUrl . '/use-assets/22.jpg',
    ],
    '/jain-library' => [
        'title' => 'Jain Digital Knowledge Library — Works of Ganini Gyanmati Mataji',
        'description' => 'Searchable catalog of 352 official Granth Suchi entries and 26 digitized Jainebooks editions authored by Pujya Ganini Pramukh Shri 105 Gyanmati Mataji.',
        'image' => $baseUrl . '/use-assets/11.jpg',
    ],
    '/bhajans' => [
        'title' => 'Devotional Bhajans & Spiritual Pravachans — Jambudweep Hastinapur',
        'description' => 'Watch verified devotional bhajans, aartis, and pravachans of Pujya Ganini Pramukh Shri 105 Gyanmati Mataji and Jambudweep Hastinapur.',
        'image' => $baseUrl . '/use-assets/11.jpg',
    ],
    '/events' => [
        'title' => 'Events, Festivals & Ashram Projects — Jambudweep Hastinapur',
        'description' => 'View upcoming Jain festivals, Panchkalyanak schedules, ongoing institutional projects, and past festival archives at Jambudweep Hastinapur.',
        'image' => $defaultImage,
    ],
    '/news' => [
        'title' => 'Institutional News & Archive — Jambudweep Hastinapur',
        'description' => 'Read institutional news, Ashram updates, and archived articles on Jain philosophy from Jambudweep Hastinapur.',
        'image' => $defaultImage,
    ],
    '/gallery' => [
        'title' => 'Photo Gallery — Shri Digambar Jain Atishaya Kshetra, Jambudweep',
        'description' => 'Browse photographs of Mount Sumeru, Kamal Mandir, Terahdweep Jinalaya, and spiritual events at Jambudweep Hastinapur.',
        'image' => $defaultImage,
    ],
    '/contact' => [
        'title' => 'Contact & Visit Jambudweep Hastinapur — Address, Timings & Directions',
        'description' => 'Plan your pilgrimage to Shri Digambar Jain Atishaya Kshetra, Jambudweep Hastinapur. Find Ashram phone numbers, road/rail access, and inquiry form.',
        'image' => $defaultImage,
    ],
    '/donations' => [
        'title' => 'Seva & Donations — Shri Digambar Jain Atishaya Kshetra, Jambudweep Hastinapur',
        'description' => 'Support temple preservation, cosmographic research, and charitable welfare at Shri Digambar Jain Trilok Shodh Sansthan, Jambudweep Hastinapur.',
        'image' => $defaultImage,
    ],
    '/privacy-policy' => [
        'title' => 'Privacy Policy — Shri Digambar Jain Atishaya Kshetra, Jambudweep Hastinapur',
        'description' => 'Privacy Policy for jambudweephastinapur.com explaining how contact inquiries and browser data are handled.',
        'image' => $defaultImage,
    ],
    '/terms' => [
        'title' => 'Terms of Service — Shri Digambar Jain Atishaya Kshetra, Jambudweep Hastinapur',
        'description' => 'Terms of Service and content usage guidelines for jambudweephastinapur.com and the Jain Digital Knowledge Library.',
        'image' => $defaultImage,
    ],
];

$rawPath = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
$path = '/' . trim($rawPath, '/');
if ($path === '//') {
    $path = '/';
}

$meta = $routes[$path] ?? null;

// Handle /jain-library/{slug} safely with strict slug validation
if ($meta === null && preg_match('#^/jain-library/([a-z0-9-]+)$#', $path, $matches)) {
    $slug = $matches[1];
    $readable = ucwords(str_replace(['jb-', '-'], ['', ' '], $slug));
    $meta = [
        'title' => $readable . ' — Jain Digital Knowledge Library',
        'description' => 'Bibliographic record and edition details for ' . $readable . ' in the Jain Digital Knowledge Library of Pujya Ganini Gyanmati Mataji.',
        'image' => $baseUrl . '/use-assets/11.jpg',
    ];
}

// Handle /learn/{slug} safely with strict slug validation
if ($meta === null && preg_match('#^/learn/([a-z0-9-]+)$#', $path, $matches)) {
    $slug = $matches[1];
    $readable = ucwords(str_replace('-', ' ', $slug));
    $meta = [
        'title' => $readable . ' — Jain Learning Centre | Jambudweep Hastinapur',
        'description' => 'Bilingual educational guide on ' . $readable . ' from Shri Digambar Jain Atishaya Kshetra, Jambudweep Hastinapur.',
        'image' => $baseUrl . '/use-assets/22.jpg',
    ];
}

if ($meta === null) {
    $meta = $routes['/'];
    $canonical = $baseUrl . '/';
} else {
    $canonical = $baseUrl . ($path === '/' ? '/' : $path);
}

$indexFile = __DIR__ . '/index.html';
if (!is_file($indexFile)) {
    http_response_code(404);
    exit('Application index not found.');
}

$html = file_get_contents($indexFile);
$e = static fn (string $v): string => htmlspecialchars($v, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');

$title = $e($meta['title']);
$desc = $e($meta['description']);
$canon = $e($canonical);
$img = $e($meta['image']);

$html = preg_replace('/<title>.*?<\/title>/s', '<title>' . $title . '</title>', $html, 1);
$html = preg_replace('/<meta\s+name="title"\s+content="[^"]*"\s*\/?>/i', '<meta name="title" content="' . $title . '" />', $html, 1);
$html = preg_replace('/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i', '<meta name="description" content="' . $desc . '" />', $html, 1);
$html = preg_replace('/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i', '<link rel="canonical" href="' . $canon . '" />', $html, 1);

$html = preg_replace('/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i', '<meta property="og:url" content="' . $canon . '" />', $html, 1);
$html = preg_replace('/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i', '<meta property="og:title" content="' . $title . '" />', $html, 1);
$html = preg_replace('/<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i', '<meta property="og:description" content="' . $desc . '" />', $html, 1);
$html = preg_replace('/<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i', '<meta property="og:image" content="' . $img . '" />', $html, 1);

$html = preg_replace('/<meta\s+property="twitter:url"\s+content="[^"]*"\s*\/?>/i', '<meta property="twitter:url" content="' . $canon . '" />', $html, 1);
$html = preg_replace('/<meta\s+property="twitter:title"\s+content="[^"]*"\s*\/?>/i', '<meta property="twitter:title" content="' . $title . '" />', $html, 1);
$html = preg_replace('/<meta\s+property="twitter:description"\s+content="[^"]*"\s*\/?>/i', '<meta property="twitter:description" content="' . $desc . '" />', $html, 1);
$html = preg_replace('/<meta\s+property="twitter:image"\s+content="[^"]*"\s*\/?>/i', '<meta property="twitter:image" content="' . $img . '" />', $html, 1);

// Inject crawlable semantic HTML fallback inside #root for search engines & AI bots (replaced on React mount)
$ssrHeading = $e($meta['h1'] ?? $meta['title']);
$ssrFallback = '<div id="root"><main style="max-width:960px;margin:0 auto;padding:2rem 1rem;font-family:sans-serif;color:#1C1917;">'
    . '<h1>' . $ssrHeading . '</h1>'
    . '<p>' . $desc . '</p>'
    . '<section aria-label="Visit Jambudweep"><h2>Visit Jambudweep Hastinapur</h2>'
    . '<p>Shri Digambar Jain Atishaya Kshetra, Jambudweep is located on Jain Temple Road, Hastinapur, District Meerut, Uttar Pradesh - 250404, India. Daily Darshan timings: Morning 05:30 AM - 12:00 PM, Evening 02:00 PM - 06:00 PM. Contact: +91-9520554138, +91-9520554164, +91-9520554171, +91-9520554172 | Email: jambudweeptirth@gmail.com.</p></section>'
    . '<nav aria-label="Key Sections"><ul>'
    . '<li><a href="/jambudweep">Jambudweep Complex &amp; Mount Sumeru</a></li>'
    . '<li><a href="/gyanmati-mataji">Ganini Pramukh Shri 105 Gyanmati Mataji Biography</a></li>'
    . '<li><a href="/virtual-tour">Interactive Virtual Tour</a></li>'
    . '<li><a href="/pilgrim-guide">Pilgrim &amp; Visitor Guide</a></li>'
    . '<li><a href="/learn">Jain Learning Centre (English &amp; Hindi)</a></li>'
    . '<li><a href="/jain-library">Jain Digital Knowledge Library</a></li>'
    . '<li><a href="/bhajans">Devotional Bhajans &amp; Pravachans</a></li>'
    . '</ul></nav></main></div>';
$html = str_replace('<div id="root"></div>', $ssrFallback, $html);

header('Content-Type: text/html; charset=UTF-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('Pragma: no-cache');
header('Expires: 0');
echo $html;
