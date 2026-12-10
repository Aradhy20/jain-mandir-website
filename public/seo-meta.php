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
        'title' => 'Jambudweep Complex & Mount Sumeru — Hastinapur',
        'description' => 'Discover the 101-ft Mount Sumeru, Kamal Mandir, Terahdweep Jinalaya, and Jain Madhyaloka architecture at Hastinapur.',
        'image' => $baseUrl . '/assets/images/jambudweep-sumeru-parvat-wide.webp',
    ],
    '/history' => [
        'title' => 'History of Jambudweep (1965–Present) — Hastinapur',
        'description' => 'Chronological timeline of Jambudweep Hastinapur from Ganini Gyanmati Mataji’s 1965 vision to Mount Sumeru and Terahdweep.',
        'image' => $baseUrl . '/assets/images/jambudweep-sumeru-parvat-sky.webp',
    ],
    '/leaders' => [
        'title' => 'Spiritual Guides & Leaders — Jambudweep Hastinapur',
        'description' => 'Meet Ganini Pramukh Aryika Shri 105 Gyanmati Mataji, Aryika Chandnamati Mataji, and Swasti Shri Ravindra Kirti Swami Ji.',
        'image' => $baseUrl . '/assets/images/gyanmati-mataji-scripture-wide.webp',
    ],
    '/leaders/gyanmati-mataji' => [
        'title' => 'Ganini Gyanmati Mataji — Biography & 350+ Works',
        'description' => 'Life story of Param Pujya Shri 105 Gyanmati Mataji (1934–present), her Aryika Deeksha, Shatkhandagam commentary, and Jambudweep vision.',
        'image' => $baseUrl . '/assets/images/gyanmati-mataji-scripture-wide.webp',
    ],
    '/gyanmati-mataji' => [
        'title' => 'Ganini Gyanmati Mataji — Biography & 350+ Works',
        'description' => 'Life story of Param Pujya Shri 105 Gyanmati Mataji (1934–present), her Aryika Deeksha, Shatkhandagam commentary, and Jambudweep vision.',
        'image' => $baseUrl . '/assets/images/gyanmati-mataji-scripture-wide.webp',
    ],
    '/pilgrim-guide' => [
        'title' => 'Visit Jambudweep Hastinapur — Timings, Stay & Route',
        'description' => 'Plan your trip to Jambudweep: Darshan timings (5:30 AM–6 PM), Delhi/Meerut route, Dharamshala rooms, and Satvik Bhojanalaya.',
        'image' => $baseUrl . '/assets/images/jambudweep-courtyard-gate.webp',
    ],
    '/virtual-tour' => [
        'title' => 'Virtual Tour — Jambudweep Hastinapur Darshan',
        'description' => 'Explore Jambudweep Hastinapur online with an interactive aerial map, Mount Sumeru views, Kamal Mandir, and audio guide.',
        'image' => $baseUrl . '/assets/images/jambudweep-sumeru-parvat-wide.webp',
    ],
    '/learn' => [
        'title' => 'Jain Learning Centre — Cosmology & Heritage Guides',
        'description' => 'Beginner-friendly bilingual guides on Jambudweep, Mount Sumeru, 24 Tirthankaras, Ahimsa, and Hastinapur’s Jain history.',
        'image' => $baseUrl . '/assets/images/terahdweep-jinalaya-interior.webp',
    ],
    '/jain-library' => [
        'title' => 'Jain Digital Library — 352 Works of Gyanmati Mataji',
        'description' => 'Search 352 Granth Suchi entries and 26 digitized Jainebooks editions by Ganini Pramukh Shri 105 Gyanmati Mataji.',
        'image' => $baseUrl . '/assets/images/gyanmati-mataji-writing-desk.webp',
    ],
    '/bhajans' => [
        'title' => 'Jain Bhajans & Pravachans — Jambudweep Hastinapur',
        'description' => 'Watch verified devotional bhajans, aartis, and spiritual pravachans from Jambudweep Hastinapur.',
        'image' => $baseUrl . '/assets/images/gyanmati-mataji-scripture-wide.webp',
    ],
    '/events' => [
        'title' => 'Events & Festivals — Jambudweep Hastinapur',
        'description' => 'Check verified Panchkalyanak schedules, Jain festivals, and institutional programmes at Jambudweep Hastinapur.',
        'image' => $baseUrl . '/assets/images/jambudweep-sumeru-parvat-sky.webp',
    ],
    '/news' => [
        'title' => 'News & Press Archive — Jambudweep Hastinapur',
        'description' => 'Read Ashram updates, Jain philosophy articles, and verified newspaper press coverage from Jambudweep Hastinapur.',
        'image' => $baseUrl . '/assets/images/press-500-granth-digitization.webp',
    ],
    '/gallery' => [
        'title' => 'Photo Gallery — Jambudweep Hastinapur',
        'description' => 'Browse photographs of Mount Sumeru, Kamal Mandir, Terahdweep Jinalaya, and spiritual events at Jambudweep Hastinapur.',
        'image' => $baseUrl . '/assets/images/terahdweep-jinalaya-interior.webp',
    ],
    '/contact' => [
        'title' => 'Contact Jambudweep Hastinapur — Office & Directions',
        'description' => 'Reach Jambudweep Ashram office at +91-9520554138 or jambudweeptirth@gmail.com for room booking and pilgrim enquiries.',
        'image' => $baseUrl . '/assets/images/jambudweep-courtyard-gate.webp',
    ],
    '/donations' => [
        'title' => 'Seva & Donations — Jambudweep Hastinapur',
        'description' => 'Official bank accounts and BHIM UPI QR details for Trilok Shodh Sansthan, Veer Gyanodaya Granth Mala, and Samyakgyan.',
        'image' => $baseUrl . '/assets/images/donations/trilok-shodh-sansthan-upi-qr.webp',
    ],
    '/sister-sites' => [
        'title' => 'Sister Tirth Sites — Jambudweep Hastinapur',
        'description' => 'Explore sister Digambar Jain Tirth Kshetras across India inspired by Ganini Pramukh Shri 105 Gyanmati Mataji.',
        'image' => $baseUrl . '/assets/images/terahdweep-jinalaya-facade.webp',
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

// Handle /temples/{slug}
if ($meta === null && preg_match('#^/temples/([a-z0-9-]+)$#', $path, $matches)) {
    $readable = ucwords(str_replace('-', ' ', $matches[1]));
    $meta = [
        'title' => "{$readable} — Jambudweep Hastinapur",
        'description' => "Explore {$readable} at Shri Digambar Jain Atishaya Kshetra, Jambudweep Hastinapur.",
        'image' => $baseUrl . '/assets/images/jambudweep-sumeru-parvat-sky.webp',
    ];
}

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
