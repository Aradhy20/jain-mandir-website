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

// Bilingual /en/ and /hi/ route pair map for reciprocal hreflang & Hindi SSR
$bilingualPairs = [
    '/' => ['/en/', '/hi/'],
    '/en' => ['/en/', '/hi/'],
    '/hi' => ['/en/', '/hi/'],
    '/about' => ['/en/about-jambudweep', '/hi/jambudweep-parichay'],
    '/en/about-jambudweep' => ['/en/about-jambudweep', '/hi/jambudweep-parichay'],
    '/hi/jambudweep-parichay' => ['/en/about-jambudweep', '/hi/jambudweep-parichay'],
    '/history' => ['/en/history-of-hastinapur', '/hi/hastinapur-ka-itihas'],
    '/en/history-of-hastinapur' => ['/en/history-of-hastinapur', '/hi/hastinapur-ka-itihas'],
    '/hi/hastinapur-ka-itihas' => ['/en/history-of-hastinapur', '/hi/hastinapur-ka-itihas'],
    '/gyanmati-mataji' => ['/en/gyanmati-mataji', '/hi/gyanmati-mataji'],
    '/en/gyanmati-mataji' => ['/en/gyanmati-mataji', '/hi/gyanmati-mataji'],
    '/hi/gyanmati-mataji' => ['/en/gyanmati-mataji', '/hi/gyanmati-mataji'],
    '/leaders' => ['/en/leaders', '/hi/adhyatmik-margdarshak'],
    '/en/leaders' => ['/en/leaders', '/hi/adhyatmik-margdarshak'],
    '/hi/adhyatmik-margdarshak' => ['/en/leaders', '/hi/adhyatmik-margdarshak'],
    '/jambudweep' => ['/en/jambudweep', '/hi/jambudweep'],
    '/en/jambudweep' => ['/en/jambudweep', '/hi/jambudweep'],
    '/hi/jambudweep' => ['/en/jambudweep', '/hi/jambudweep'],
    '/pilgrim-guide' => ['/en/plan-your-visit', '/hi/hastinapur-yatra'],
    '/en/plan-your-visit' => ['/en/plan-your-visit', '/hi/hastinapur-yatra'],
    '/hi/hastinapur-yatra' => ['/en/plan-your-visit', '/hi/hastinapur-yatra'],
    '/virtual-tour' => ['/en/virtual-tour', '/hi/virtual-darshan'],
    '/en/virtual-tour' => ['/en/virtual-tour', '/hi/virtual-darshan'],
    '/hi/virtual-darshan' => ['/en/virtual-tour', '/hi/virtual-darshan'],
    '/learn' => ['/en/learn-jainism', '/hi/jain-dharma-seekhen'],
    '/en/learn-jainism' => ['/en/learn-jainism', '/hi/jain-dharma-seekhen'],
    '/hi/jain-dharma-seekhen' => ['/en/learn-jainism', '/hi/jain-dharma-seekhen'],
    '/jain-library' => ['/en/jain-library', '/hi/jain-granth-sangrah'],
    '/en/jain-library' => ['/en/jain-library', '/hi/jain-granth-sangrah'],
    '/hi/jain-granth-sangrah' => ['/en/jain-library', '/hi/jain-granth-sangrah'],
    '/bhajans' => ['/en/bhajans', '/hi/bhajans'],
    '/en/bhajans' => ['/en/bhajans', '/hi/bhajans'],
    '/hi/bhajans' => ['/en/bhajans', '/hi/bhajans'],
    '/events' => ['/en/events', '/hi/dharmik-karyakram'],
    '/en/events' => ['/en/events', '/hi/dharmik-karyakram'],
    '/hi/dharmik-karyakram' => ['/en/events', '/hi/dharmik-karyakram'],
    '/gallery' => ['/en/gallery', '/hi/gallery'],
    '/en/gallery' => ['/en/gallery', '/hi/gallery'],
    '/hi/gallery' => ['/en/gallery', '/hi/gallery'],
    '/sister-sites' => ['/en/sister-sites', '/hi/sahayogi-tirth'],
    '/en/sister-sites' => ['/en/sister-sites', '/hi/sahayogi-tirth'],
    '/hi/sahayogi-tirth' => ['/en/sister-sites', '/hi/sahayogi-tirth'],
    '/contact' => ['/en/contact', '/hi/sampark'],
    '/en/contact' => ['/en/contact', '/hi/sampark'],
    '/hi/sampark' => ['/en/contact', '/hi/sampark'],
];

$isHindiRoute = ($path === '/hi' || str_starts_with($path, '/hi/'));
$hindiRoutes = [
    '/hi' => [
        'title' => 'जम्बूद्वीप हस्तिनापुर — जैन ब्रह्मांड विज्ञान एवं पावन विरासत',
        'description' => 'जम्बूद्वीप हस्तिनापुर जैन धर्म की आध्यात्मिक विरासत, १०१ फुट सुमेरु पर्वत, कमल मंदिर और गणिनी प्रमुख श्री ज्ञानमती माताजी की पावन प्रेरणा का केंद्र है।',
        'image' => $baseUrl . '/assets/images/jambudweep-sumeru-parvat-wide.webp',
        'h1' => 'जम्बूद्वीप हस्तिनापुर की पवित्र आध्यात्मिक विरासत का अनुभव करें',
        'body' => '<section><h2>जम्बूद्वीप हस्तिनापुर परिचय</h2><p>जम्बूद्वीप हस्तिनापुर जैन धर्म की आध्यात्मिक विरासत, धार्मिक ज्ञान और अद्भुत वास्तुकला का एक महत्वपूर्ण केंद्र है। यहाँ जम्बूद्वीप की भव्य रचना का दर्शन करें, जैन ब्रह्मांड विज्ञान को समझें, पूज्य आध्यात्मिक मार्गदर्शकों के योगदान को जानें तथा हस्तिनापुर की पवित्र तीर्थ परंपरा का अनुभव करें।</p></section>',
    ],
    '/hi/jambudweep-parichay' => [
        'title' => 'जम्बूद्वीप परिचय — इतिहास एवं दिगम्बर जैन त्रिलोक शोध संस्थान',
        'description' => 'श्री दिगम्बर जैन अतिशय क्षेत्र जम्बूद्वीप हस्तिनापुर और पूज्य गणिनी प्रमुख श्री १०५ ज्ञानमती माताजी की प्रेरणा से स्थापित संस्थान का परिचय।',
        'image' => $baseUrl . '/use-assets/18.jpg',
    ],
    '/hi/hastinapur-ka-itihas' => [
        'title' => 'हस्तिनापुर का इतिहास एवं जैन धर्म में आध्यात्मिक महत्व',
        'description' => 'सोलहवें तीर्थंकर भगवान शांतिनाथ, सत्रहवें कुंथुनाथ एवं अठारहवें अरनाथ की जन्मभूमि तथा भगवान ऋषभदेव के प्रथम आहार की पावन भूमि हस्तिनापुर।',
        'image' => $baseUrl . '/assets/images/jambudweep-sumeru-parvat-sky.webp',
        'body' => '<section><h2>हस्तिनापुर की पावन परंपरा</h2><p>हस्तिनापुर जैन धर्म की धार्मिक एवं आध्यात्मिक परंपरा में विशेष स्थान रखता है। इसे भगवान शांतिनाथ, भगवान कुंथुनाथ तथा भगवान अरनाथ की जन्मभूमि के रूप में श्रद्धापूर्वक माना जाता है। अक्षय तृतीया के पावन अवसर पर राजा श्रेयांस द्वारा भगवान ऋषभदेव को इक्षुरस आहार दान की परंपरा भी इसी भूमि से जुड़ी है।</p></section>',
    ],
    '/hi/gyanmati-mataji' => [
        'title' => 'परम पूज्य गणिनी प्रमुख आर्यिका श्री १०५ ज्ञानमती माताजी',
        'description' => 'दिगम्बर जैन परंपरा की पूजनीय आध्यात्मिक विभूति, ३५०+ जैन ग्रंथों की रचयिता एवं जम्बूद्वीप की प्रेरणास्रोत गणिनी ज्ञानमती माताजी का जीवन परिचय।',
        'image' => $baseUrl . '/assets/images/gyanmati-mataji-campus-walk.webp',
    ],
    '/hi/hastinapur-yatra' => [
        'title' => 'हस्तिनापुर यात्रा मार्गदर्शिका — दर्शन समय, आवास एवं मार्ग',
        'description' => 'जम्बूद्वीप हस्तिनापुर दर्शन समय (प्रातः ५:३०–१२:००, सायं २:००–६:००), दिल्ली/मेरठ से मार्ग, धर्मशाला आवास एवं सात्विक भोजनालय की जानकारी।',
        'image' => $baseUrl . '/assets/images/jambudweep-courtyard-gate.webp',
    ],
    '/hi/jain-dharma-seekhen' => [
        'title' => 'जैन ज्ञान केंद्र — ब्रह्मांड विज्ञान, २४ तीर्थंकर एवं अहिंसा',
        'description' => 'जम्बूद्वीप, सुमेरु पर्वत, २४ तीर्थंकर, अहिंसा, सम्यक् दर्शन-ज्ञान-चारित्र और जैन दर्शन पर सरल हिंदी व अंग्रेजी मार्गदर्शिकाएँ।',
        'image' => $baseUrl . '/assets/images/jambudweep-sumeru-parvat-sky.webp',
    ],
    '/hi/adhyatmik-margdarshak' => [
        'title' => 'जम्बूद्वीप के आध्यात्मिक मार्गदर्शक एवं संस्थान नेतृत्व',
        'description' => 'परम पूज्य गणिनी प्रमुख आर्यिका श्री १०५ ज्ञानमती माताजी, आर्यिका चन्दनामती माताजी, पीठाधीश स्वस्तिश्री रवीन्द्रकीर्ति स्वामीजी एवं संस्थान परिचय।',
        'image' => $baseUrl . '/assets/images/gyanmati-mataji-scripture-wide.webp',
    ],
    '/hi/jambudweep' => [
        'title' => 'जम्बूद्वीप परिसर एवं पावन जैन रचनाएँ — हस्तिनापुर',
        'description' => 'जम्बूद्वीप जैन ब्रह्मांड विज्ञान की २५० फुट रचना, १०१ फुट सुमेरु पर्वत, कमल मंदिर, तेरहद्वीप जिनालय एवं पावन हस्तिनापुर दर्शन।',
        'image' => $baseUrl . '/assets/images/jambudweep-sumeru-parvat-wide.webp',
    ],
    '/hi/virtual-darshan' => [
        'title' => 'वर्चुअल दर्शन — जम्बूद्वीप हस्तिनापुर ऑनलाइन भ्रमण',
        'description' => 'सुमेरु पर्वत, कमल मंदिर, ध्यान मंदिर, नौका विहार और जम्बूद्वीप परिसर का ऑनलाइन ३६०° वर्चुअल दर्शन करें।',
        'image' => $baseUrl . '/assets/images/terahdweep-jinalaya-facade.webp',
    ],
    '/hi/jain-granth-sangrah' => [
        'title' => 'जैन डिजिटल ज्ञान पुस्तकालय — गणिनी ज्ञानमती माताजी साहित्य',
        'description' => 'परम पूज्य गणिनी प्रमुख श्री १०५ ज्ञानमती माताजी द्वारा रचित ३५०+ ग्रंथों, आगम टीका और जैन विधान साहित्य की खोज करें।',
        'image' => $baseUrl . '/assets/images/press-500-granth-digitization.webp',
    ],
    '/hi/bhajans' => [
        'title' => 'जैन भजन एवं प्रवचन — जम्बूद्वीप हस्तिनापुर',
        'description' => 'जैन भजन ऑडियो (डाउनलोड सहित), आरती, णमोकार महामंत्र और पूज्य गणिनी ज्ञानमती माताजी के पावन प्रवचन सुनें।',
        'image' => $baseUrl . '/assets/images/terahdweep-jinalaya-interior.webp',
    ],
    '/hi/dharmik-karyakram' => [
        'title' => 'धार्मिक कार्यक्रम एवं महोत्सव — जम्बूद्वीप हस्तिनापुर',
        'description' => 'पंचकल्याणक प्रतिष्ठा, कल्पद्रुम महामंडल विधान, जैन पर्व एवं जम्बूद्वीप हस्तिनापुर के आगामी धार्मिक कार्यक्रम देखें।',
        'image' => $baseUrl . '/assets/images/jambudweep-sumeru-parvat-sky.webp',
    ],
    '/hi/gallery' => [
        'title' => 'पावन चित्र एवं वीडियो दीर्घा — जम्बूद्वीप हस्तिनापुर',
        'description' => 'जम्बूद्वीप हस्तिनापुर के सुमेरु पर्वत, कमल मंदिर, तेरहद्वीप जिनालय और धार्मिक आयोजनों के पावन चित्र देखें।',
        'image' => $baseUrl . '/assets/images/terahdweep-jinalaya-interior.webp',
    ],
    '/hi/sahayogi-tirth' => [
        'title' => 'सहयोगी पावन तीर्थ क्षेत्र — जम्बूद्वीप हस्तिनापुर',
        'description' => 'गणिनी प्रमुख श्री १०५ ज्ञानमती माताजी की मंगल प्रेरणा से देशभर में विकसित अयोध्या, काकंदी, मांगी-तुंगी आदि पावन जैन तीर्थ।',
        'image' => $baseUrl . '/assets/images/terahdweep-jinalaya-facade.webp',
    ],
    '/hi/sampark' => [
        'title' => 'संपर्क करें — श्री दिगम्बर जैन अतिशय क्षेत्र जम्बूद्वीप, हस्तिनापुर',
        'description' => 'जम्बूद्वीप आश्रम कार्यालय (+91-9520554138, jambudweeptirth@gmail.com) से संपर्क करें एवं गूगल मैप्स मार्ग देखें।',
        'image' => $baseUrl . '/assets/images/jambudweep-courtyard-gate.webp',
    ],
    '/hi/samachar' => [
        'title' => 'समाचार एवं प्रेस अभिलेखागार — जम्बूद्वीप हस्तिनापुर',
        'description' => 'जम्बूद्वीप हस्तिनापुर से जुड़े नवीनतम समाचार, आश्रम सूचनाएं एवं ऐतिहासिक प्रेस अभिलेख पढ़ें।',
        'image' => $baseUrl . '/assets/images/press-500-granth-digitization.webp',
    ],
    '/hi/seva-daan' => [
        'title' => 'दान एवं सेवा — जम्बूद्वीप हस्तिनापुर',
        'description' => 'दिगम्बर जैन त्रिलोक शोध संस्थान, वीर ज्ञानोदय ग्रंथमाला एवं सम्यक्ज्ञान के अधिकृत बैंक खाते व भीम यूपीआई विवरण।',
        'image' => $baseUrl . '/assets/images/donations/trilok-shodh-sansthan-upi-qr.webp',
    ],
];

if ($meta === null && isset($hindiRoutes[$path])) {
    $meta = $hindiRoutes[$path];
}

// Resolve English /en and /en/... aliases cleanly to base route metadata
if ($meta === null && $path === '/en') {
    $meta = $routes['/'];
}
if ($meta === null && str_starts_with($path, '/en/')) {
    foreach ($bilingualPairs as $baseKey => $pair) {
        if ($pair[0] === $path && isset($routes[$baseKey])) {
            $meta = $routes[$baseKey];
            break;
        }
    }
}

// Handle /en/heritage/{slug}, /hi/jain-virasat/{slug}, /heritage/{slug}, /temples/{slug}
if ($meta === null && preg_match('#^/(?:en/heritage|hi/jain-virasat|heritage|temples)/([a-z0-9-]+)$#', $path, $matches)) {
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
            'title' => $isHindiRoute && $nameHi ? "{$nameHi} — जम्बूद्वीप हस्तिनापुर" : "{$nameEn} — Jambudweep Hastinapur",
            'description' => $isHindiRoute && $descHi ? $descHi : $descEn,
            'image' => $baseUrl . $imgPath,
            'h1' => $isHindiRoute && $nameHi ? $nameHi : ($nameEn . ($nameHi ? " ({$nameHi})" : '')),
            'hreflang_en' => $baseUrl . '/en/heritage/' . $slug,
            'hreflang_hi' => $baseUrl . '/hi/jain-virasat/' . $slug,
            'body' => '<section><h2>' . htmlspecialchars($isHindiRoute && $nameHi ? $nameHi : $nameEn, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8') . '</h2><p>' . htmlspecialchars($descEn, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8') . '</p><p>' . htmlspecialchars($descHi, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8') . '</p></section>',
            'jsonld' => json_encode([
                '@context' => 'https://schema.org',
                '@graph' => [
                    [
                        '@type' => 'BreadcrumbList',
                        'itemListElement' => [
                            ['@type' => 'ListItem', 'position' => 1, 'name' => 'Home', 'item' => $baseUrl . ($isHindiRoute ? '/hi/' : '/en/')],
                            ['@type' => 'ListItem', 'position' => 2, 'name' => 'Hastinapur Heritage', 'item' => $baseUrl . ($isHindiRoute ? '/hi/jambudweep' : '/en/jambudweep')],
                            ['@type' => 'ListItem', 'position' => 3, 'name' => $isHindiRoute && $nameHi ? $nameHi : $nameEn, 'item' => $baseUrl . $path],
                        ],
                    ],
                    [
                        '@type' => 'Place',
                        'name' => $isHindiRoute && $nameHi ? $nameHi : $nameEn,
                        'alternateName' => $isHindiRoute ? $nameEn : $nameHi,
                        'description' => $isHindiRoute && $descHi ? $descHi : $descEn,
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
    }
}

$isNotFound = false;
if ($meta === null) {
    $isNotFound = true;
    $meta = [
        'title' => $isHindiRoute ? '४०४ — पृष्ठ उपलब्ध नहीं है | जम्बूद्वीप हस्तिनापुर' : '404 — Page Not Found | Jambudweep Hastinapur',
        'description' => $isHindiRoute ? 'यह पृष्ठ उपलब्ध नहीं है।' : 'The requested page could not be found on Jambudweep Hastinapur.',
        'image' => $baseUrl . '/assets/images/jambudweep-sumeru-parvat-wide.webp',
    ];
    $canonical = $baseUrl . ($path === '/' ? '/' : $path);
} else {
    $canonical = $baseUrl . ($path === '/' ? '/' : ($path === '/en' || $path === '/hi' ? $path . '/' : $path));
}

$pairEn = $meta['hreflang_en'] ?? ($issetPair = $bilingualPairs[$path][0] ?? null ? $baseUrl . $bilingualPairs[$path][0] : $canonical);
$pairHi = $meta['hreflang_hi'] ?? (isset($bilingualPairs[$path][1]) ? $baseUrl . $bilingualPairs[$path][1] : $canonical);

$indexFile = __DIR__ . '/index.html';
if (!is_file($indexFile)) {
    http_response_code(404);
    exit('Application index not found.');
}

$html = file_get_contents($indexFile);
$e = static fn (string $v): string => htmlspecialchars($v, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');

if ($isHindiRoute) {
    $html = preg_replace('/<html\s+lang="[^"]*"/i', '<html lang="hi"', $html, 1);
}

$title = $e($meta['title']);
$desc = $e($meta['description']);
$canon = $e($canonical);
$img = $e($meta['image']);
$hrefEn = $e($pairEn);
$hrefHi = $e($pairHi);

$html = preg_replace('/<title>.*?<\/title>/s', '<title>' . $title . '</title>', $html, 1);
$html = preg_replace('/<meta\s+name="title"\s+content="[^"]*"\s*\/?>/i', '<meta name="title" content="' . $title . '" />', $html, 1);
$html = preg_replace('/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i', '<meta name="description" content="' . $desc . '" />', $html, 1);
$html = preg_replace('/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i', '<link rel="canonical" href="' . $canon . '" />' . "\n    " . '<link rel="alternate" hreflang="en-IN" href="' . $hrefEn . '" />' . "\n    " . '<link rel="alternate" hreflang="hi-IN" href="' . $hrefHi . '" />' . "\n    " . '<link rel="alternate" hreflang="x-default" href="' . $hrefEn . '" />', $html, 1);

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

if ($isNotFound) {
    http_response_code(404);
}
header('Content-Type: text/html; charset=UTF-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('Pragma: no-cache');
header('Expires: 0');
echo $html;
