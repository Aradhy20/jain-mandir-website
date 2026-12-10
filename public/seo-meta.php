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
        'body' => '<section><h2>Sacred Cosmological Structures at Jambudweep</h2><p>Jambudweep Hastinapur features the 250-ft circular Jambudvipa model, 101-ft Mount Sumeru, Kamal Mandir, Terahdweep Jinalaya, Teen Lok Rachna, Dhyan Mandir, Ashtapad Complex, and Nauka Vihar (Lavana Samudra).</p><p>Hastinapur is revered in Jainism as the Janmabhoomi of three Tirthankaras — Bhagwan Shantinath, Bhagwan Kunthunath, and Bhagwan Aranath — and where Bhagwan Rishabhdev accepted his first Aahar from Raja Shreyans on Akshaya Tritiya.</p></section>',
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
        'title' => 'Ganini Gyanmati Mataji — Biography & Works',
        'description' => 'Life story of Param Pujya Ganini Pramukh Shri 105 Gyanmati Mataji, her Aryika Deeksha, Agam scholarship, and Jambudweep vision.',
        'image' => $baseUrl . '/assets/images/gyanmati-mataji-campus-walk.webp',
        'body' => '<section><h2>Ganini Pramukh Aryika Shri 105 Gyanmati Mataji</h2><p>Param Pujya Ganini Pramukh Aryika Shiromani Shri 105 Gyanmati Mataji is a revered Digambar Jain sadhvi, scholar, and the spiritual inspiration behind Jambudweep Hastinapur, Digambar Jain Trilok Shodh Sansthan, and numerous pilgrimage developments across India.</p><p>She has authored over 350 sacred works spanning Jain Agam commentaries, Karananuyoga (cosmology), Vidhan texts, and devotional literature, and received an honorary D.Litt. degree for her contributions to Jain philosophy.</p></section>',
    ],
    '/pilgrim-guide' => [
        'title' => 'Visit Jambudweep Hastinapur — Timings, Stay & Route',
        'description' => 'Plan your visit to Jambudweep: Darshan (5:30 AM–12 PM, 2–6 PM), Delhi/Meerut route, Dharamshala & Satvik Bhojanalaya.',
        'image' => $baseUrl . '/assets/images/jambudweep-courtyard-gate.webp',
        'body' => '<section><h2>Darshan Timings &amp; Visitor Essentials</h2><p>Morning Darshan: 05:30 AM – 12:00 PM | Evening Darshan: 02:00 PM – 06:00 PM. Located on Jain Temple Road, Hastinapur (Meerut, UP 250404), approx. 110 km from Delhi and 37 km from Meerut City Railway Station. Pilgrim Dharamshala and Satvik Bhojanalaya are available on campus.</p><h3>Quick Pilgrim FAQ</h3><ul><li><strong>Is there an entry fee?</strong> Darshan in the main temple complex is open to devotees; confirm special attraction timings at the office.</li><li><strong>How to reach?</strong> Reach Meerut via Delhi-Meerut Expressway or rail, then take local road transport to Hastinapur.</li></ul></section>',
    ],
    '/virtual-tour' => [
        'title' => 'Virtual Tour — Jambudweep Hastinapur Darshan',
        'description' => 'Explore Jambudweep Hastinapur online with an interactive aerial map, Mount Sumeru views, Kamal Mandir, and audio guide.',
        'image' => $baseUrl . '/assets/images/terahdweep-jinalaya-facade.webp',
        'body' => '<section><h2>Interactive Campus Stops</h2><p>Explore 9 verified landmarks across the Jambudweep Hastinapur complex including the 101-ft Mount Sumeru, Kamal Mandir, Dhyan Mandir, Lavana Samudra Nauka Vihar, Terahdweep Jinalaya, and Ashtapad Complex with interactive map pins and zoom inspection.</p></section>',
    ],
    '/learn' => [
        'title' => 'Jain Learning Centre — Cosmology & Heritage Guides',
        'description' => 'Beginner-friendly bilingual guides on Jambudweep, Mount Sumeru, 24 Tirthankaras, Ahimsa, and Hastinapur’s Jain history.',
        'image' => $baseUrl . '/assets/images/jambudweep-sumeru-parvat-sky.webp',
        'body' => '<section><h2>Bilingual Jain Heritage &amp; Cosmology Guides</h2><p>Read introductory guides in English and Hindi covering What is Jambudweep, Who is Ganini Gyanmati Mataji, Mount Sumeru, Why Hastinapur is sacred to Jains (birthplace of Shantinath, Kunthunath, and Aranath), the 24 Tirthankaras, Ahimsa, and Jain Philosophy.</p></section>',
    ],
    '/jain-library' => [
        'title' => 'Jain Digital Library — 352 Works of Gyanmati Mataji',
        'description' => 'Search 352 Granth Suchi entries and 26 digitized Jainebooks editions by Ganini Pramukh Shri 105 Gyanmati Mataji.',
        'image' => $baseUrl . '/assets/images/press-500-granth-digitization.webp',
        'body' => '<section><h2>Digital Catalogue &amp; Scriptural Works</h2><p>Browse and search over 350 literary works, Agam commentaries (including Shatkhandagam), Karananuyoga treatises, and Vidhan texts authored by Pujya Ganini Pramukh Shri 105 Gyanmati Mataji, with filterable subjects and PDF reading links.</p></section>',
    ],
    '/bhajans' => [
        'title' => 'Jain Bhajans & Pravachans — Jambudweep Hastinapur',
        'description' => 'Listen to devotional Jain bhajans, aartis, MP3 audio tracks, and spiritual pravachans from Jambudweep Hastinapur.',
        'image' => $baseUrl . '/assets/images/terahdweep-jinalaya-interior.webp',
        'body' => '<section><h2>Devotional Audio, Video Bhajans &amp; Pravachans</h2><p>Stream and download devotional Jain bhajans, Namokar Mahamantra, Shantinath Aarti, and spiritual discourses by Pujya Ganini Pramukh Shri 105 Gyanmati Mataji and Sangh.</p></section>',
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

$heritageJsonFile = __DIR__ . '/heritage22Data.json';
$heritageItems = is_file($heritageJsonFile) ? json_decode(file_get_contents($heritageJsonFile), true) : [];
if (!is_array($heritageItems)) {
    $heritageItems = [];
}

// On homepage, expose all 22 heritage sites in crawlable HTML
if ($path === '/' && !empty($heritageItems)) {
    $listHtml = '<section aria-label="Sacred Heritage of Hastinapur"><h2>Explore the Sacred Heritage of Hastinapur (22 Locations)</h2><ul>';
    foreach ($heritageItems as $hItem) {
        $hUrl = '/heritage/' . ($hItem['slug'] ?? '');
        $hTitle = htmlspecialchars(($hItem['name_en'] ?? '') . ' (' . ($hItem['name_hi'] ?? '') . ')', ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
        $hDesc = htmlspecialchars($hItem['description_en'] ?? '', ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
        $listHtml .= '<li><a href="' . $hUrl . '">' . $hTitle . '</a> — ' . $hDesc . '</li>';
    }
    $listHtml .= '</ul></section>';
    $meta['body'] = ($meta['body'] ?? '') . $listHtml;
}

// Handle /heritage/{slug} and /temples/{slug}
if ($meta === null && preg_match('#^/(?:heritage|temples)/([a-z0-9-]+)$#', $path, $matches)) {
    $slug = $matches[1];
    $matched = null;
    foreach ($heritageItems as $hItem) {
        if (($hItem['slug'] ?? '') === $slug) {
            $matched = $hItem;
            break;
        }
    }
    if ($matched !== null) {
        $nameEn = $matched['name_en'];
        $nameHi = $matched['name_hi'] ?? '';
        $descEn = $matched['description_en'];
        $descHi = $matched['description_hi'] ?? '';
        $imgPath = $matched['image'] ?? '/assets/images/heritage/heritage-photo-pending.webp';
        $meta = [
            'title' => "{$nameEn} — Jambudweep Hastinapur",
            'description' => $descEn,
            'image' => $baseUrl . $imgPath,
            'h1' => $nameEn . ($nameHi ? " ({$nameHi})" : ''),
            'body' => '<section><h2>About ' . htmlspecialchars($nameEn, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8') . '</h2><p>' . htmlspecialchars($descEn, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8') . '</p><p>' . htmlspecialchars($descHi, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8') . '</p><p>Location: ' . htmlspecialchars($matched['location'] ?? 'Hastinapur, Uttar Pradesh', ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8') . '</p></section>',
            'jsonld' => json_encode([
                '@context' => 'https://schema.org',
                '@graph' => [
                    [
                        '@type' => 'BreadcrumbList',
                        'itemListElement' => [
                            ['@type' => 'ListItem', 'position' => 1, 'name' => 'Home', 'item' => $baseUrl . '/'],
                            ['@type' => 'ListItem', 'position' => 2, 'name' => 'Hastinapur Heritage', 'item' => $baseUrl . '/jambudweep'],
                            ['@type' => 'ListItem', 'position' => 3, 'name' => $nameEn, 'item' => $baseUrl . '/heritage/' . $slug],
                        ],
                    ],
                    [
                        '@type' => 'Place',
                        'name' => $nameEn,
                        'alternateName' => $nameHi,
                        'description' => $descEn,
                        'image' => $baseUrl . $imgPath,
                        'address' => [
                            '@type' => 'PostalAddress',
                            'addressLocality' => 'Hastinapur',
                            'addressRegion' => 'Uttar Pradesh',
                            'addressCountry' => 'IN',
                        ],
                    ],
                ],
            ], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE),
        ];
    } else {
        $readable = ucwords(str_replace('-', ' ', $slug));
        $meta = [
            'title' => "{$readable} — Jambudweep Hastinapur",
            'description' => "Explore {$readable} at Shri Digambar Jain Atishaya Kshetra, Jambudweep Hastinapur.",
            'image' => $baseUrl . '/assets/images/heritage/heritage-photo-pending.webp',
        ];
    }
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
$html = preg_replace('/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i', '<link rel="canonical" href="' . $canon . '" />' . "\n    " . '<link rel="alternate" hreflang="en-IN" href="' . $canon . '" />' . "\n    " . '<link rel="alternate" hreflang="hi-IN" href="' . $canon . '" />' . "\n    " . '<link rel="alternate" hreflang="x-default" href="' . $canon . '" />', $html, 1);

if (!empty($meta['jsonld'])) {
    $html = str_replace('</head>', '<script type="application/ld+json">' . $meta['jsonld'] . '</script>' . "\n  </head>", $html);
}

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
$routeBody = $meta['body'] ?? ('<section><h2>' . $ssrHeading . '</h2><p>Shri Digambar Jain Atishaya Kshetra, Jambudweep is located on Jain Temple Road, Hastinapur, Meerut, Uttar Pradesh - 250404. Office &amp; Pilgrim Enquiry: +91-9520554138, +91-9520554164, +91-9520554171, +91-9520554172 | jambudweeptirth@gmail.com.</p></section>');
$ssrFallback = '<div id="root"><main style="max-width:960px;margin:0 auto;padding:2rem 1rem;font-family:sans-serif;color:#1C1917;">'
    . '<h1>' . $ssrHeading . '</h1>'
    . '<p>' . $desc . '</p>'
    . '<img src="' . $img . '" alt="' . $ssrHeading . '" style="max-width:100%;height:auto;border-radius:12px;margin:1rem 0;" />'
    . $routeBody
    . '<nav aria-label="Key Sections"><ul>'
    . '<li><a href="/jambudweep">Jambudweep Complex &amp; Mount Sumeru</a></li>'
    . '<li><a href="/gyanmati-mataji">Ganini Pramukh Shri 105 Gyanmati Mataji Biography</a></li>'
    . '<li><a href="/virtual-tour">Interactive Virtual Tour</a></li>'
    . '<li><a href="/pilgrim-guide">Pilgrim &amp; Visitor Guide</a></li>'
    . '<li><a href="/sister-sites">Sister Tirth Sites</a></li>'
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
