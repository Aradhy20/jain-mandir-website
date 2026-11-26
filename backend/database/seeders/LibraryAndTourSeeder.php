<?php

namespace Database\Seeders;

use App\Models\HomepageSection;
use App\Models\JambudweepLandmark;
use App\Models\LibraryBook;
use App\Models\LibraryCategory;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;

class LibraryAndTourSeeder extends Seeder
{
    public function run(): void
    {
        $categoriesData = [
            [
                'name' => 'Jain Agam and Commentaries',
                'hindi_name' => 'जैन आगम एवं टीकाएं',
                'description' => 'Sacred Digambar Jain Agam texts, Shatkhandagama / Dhavala–Mahadhavala–Jayadhavala Hindi commentaries, and foundational scripture expositions by Pujya Gyanmati Mataji.',
                'display_order' => 1,
            ],
            [
                'name' => 'Jain Cosmology and Geography',
                'hindi_name' => 'जैन भूगोल एवं करणानुयोग',
                'description' => 'Trilok Bhaskar, Jambudweep Pannatti studies, Meru Mahan, Adhaidweep, and Karnanuyoga works inspiring the physical Jambudweep Rachna at Hastinapur.',
                'display_order' => 2,
            ],
            [
                'name' => 'Jain Philosophy and Spirituality',
                'hindi_name' => 'जैन दर्शन एवं अध्यात्म',
                'description' => 'Philosophical treatises including Ashtasahasri commentary, Tattvartha Sutra expositions, Nyayasara, Pravachanasara, and Samayasara studies.',
                'display_order' => 3,
            ],
            [
                'name' => 'Vidhans and Ritual Literature',
                'hindi_name' => 'विधान एवं पूजा साहित्य',
                'description' => 'Consecrated Mandals, Indradhwaj Vidhan, Kalpadrum Vidhan, Tees Chaubisi Vidhan, Shanti Vidhan, Siddhachakra, and Ashtanhika liturgical texts.',
                'display_order' => 4,
            ],
            [
                'name' => 'Jain Bhakti and Stotra',
                'hindi_name' => 'भक्ति एवं स्तोत्र साहित्य',
                'description' => 'Devotional hymns, Tirthankara Stotras, Namokar Mahamantra stutis, Bhaktamar translations, and Chalisa collections.',
                'display_order' => 5,
            ],
            [
                'name' => 'Jain History and Tirthankaras',
                'hindi_name' => 'जैन इतिहास एवं तीर्थंकर चरित्र',
                'description' => 'Puranas, Tirthankara biographies, Hastinapur–Ayodhya–Sammed Shikhar–Mangi Tungi heritage texts, and Shasan Prabhavak chronicles.',
                'display_order' => 6,
            ],
            [
                'name' => 'Jain Biography and Autobiography',
                'hindi_name' => 'जीवन चरित्र एवं आत्मकथा',
                'description' => 'Autobiographical accounts (Meri Jeevan Gatha / Jivan Kahani) and biographical works on Aryika Shri Gyanmati Mataji and Acharya lineage.',
                'display_order' => 7,
            ],
            [
                'name' => 'Jain Grammar and Sanskrit',
                'hindi_name' => 'संस्कृत एवं व्याकरण साहित्य',
                'description' => 'Katantra Vyakarana, Gyanmati Chhanda Manjari, and Sanskrit–Prakrit linguistic commentaries.',
                'display_order' => 8,
            ],
            [
                'name' => 'Jain Drama and Poetry',
                'hindi_name' => 'नाटक एवं काव्य साहित्य',
                'description' => 'Cultural Jain plays (Natak), Padya Champu, and poetic compositions prepared for ethical education and religious festivals.',
                'display_order' => 9,
            ],
            [
                'name' => 'Children\'s Literature',
                'hindi_name' => 'बाल साहित्य',
                'description' => 'Moral stories, illustrated Jain teachings, Bal Vikas primers, and youth spiritual values series.',
                'display_order' => 10,
            ],
            [
                'name' => 'Jain Educational Literature',
                'hindi_name' => 'जैन शिक्षण एवं पाठमाला',
                'description' => 'Graded Digambar Jain Pathmala curriculum texts, question banks, and study guides for institutions and devotees.',
                'display_order' => 11,
            ],
            [
                'name' => 'Other Publications',
                'hindi_name' => 'अन्य प्रकाशन एवं विविध ग्रंथ',
                'description' => 'Compendiums, Vrata–Niyama guides, Ahimsa messages, Chaturmas souvenirs, and English-language introductions.',
                'display_order' => 12,
            ],
        ];

        $categoryMap = [];
        foreach ($categoriesData as $cat) {
            $slug = Str::slug($cat['name']);
            $record = LibraryCategory::updateOrCreate(
                ['name' => $cat['name']],
                [
                    'hindi_name' => $cat['hindi_name'],
                    'slug' => $slug,
                    'description' => $cat['description'],
                    'display_order' => $cat['display_order'],
                ]
            );
            $categoryMap[$record->name] = $record->id;
        }

        // Load verified catalog dataset generated from Encyclopedia of Jainism & Jainebooks
        $jsonPath = database_path('seeders/data/library_catalog.json');
        if (File::exists($jsonPath)) {
            $records = json_decode(File::get($jsonPath), true) ?? [];
            $fallbackCatId = $categoryMap['Other Publications'] ?? null;

            foreach ($records as $index => $item) {
                $catName = $item['category'] ?? 'Other Publications';
                $catId = $categoryMap[$catName] ?? $fallbackCatId;
                if (! isset($categoryMap[$catName])) {
                    $catName = 'Other Publications';
                }

                // Never grant local PDF download/streaming automatically via seeder
                $accessMode = in_array($item['access_mode'] ?? '', ['external_link_only', 'metadata_only'], true)
                    ? $item['access_mode']
                    : 'metadata_only';

                $permissionStatus = $accessMode === 'external_link_only'
                    ? 'external_repository'
                    : 'metadata_only';

                LibraryBook::updateOrCreate(
                    ['slug' => $item['slug']],
                    [
                        'category_id' => $catId,
                        'bibliography_number' => $item['bibliography_number'] ?? null,
                        'hindi_title' => $item['hindi_title'],
                        'english_title' => $item['english_title'],
                        'transliteration' => $item['transliteration'] ?? null,
                        'alternative_title' => $item['alternative_title'] ?? null,
                        'author' => $item['author'] ?? 'Pujya Ganini Pramukh Shri Gyanmati Mataji',
                        'category' => $catName,
                        'language' => $item['language'] ?? 'Hindi',
                        'volume_part' => $item['volume_part'] ?? null,
                        'pages_count' => $item['pages_count'] ?? null,
                        'publisher' => $item['publisher'] ?? 'Veer Gyanoday Granthmala / DJICR Hastinapur',
                        'description' => $item['description'] ?? null,
                        'bibliography_source_url' => $item['bibliography_source_url'] ?? 'https://encyclopediaofjainism.com/pujya-gyanmati-mataji-granth-suchi/',
                        'digital_catalogue_url' => $item['digital_catalogue_url'] ?? null,
                        'cover_image_url' => $item['cover_image_url'] ?? null,
                        'is_cover_placeholder' => (bool) ($item['is_cover_placeholder'] ?? empty($item['cover_image_url'])),
                        'access_mode' => $accessMode,
                        'permission_status' => $permissionStatus,
                        'rights_holder' => $item['rights_holder'] ?? 'Digambar Jain Institute of Cosmographic Research (Hastinapur)',
                        'license_type' => $item['license_type'] ?? 'Bibliographic Metadata Record',
                        'attribution' => $item['attribution'] ?? 'Encyclopedia of Jainism Official Granth Suchi',
                        'verification_status' => $item['verification_status'] ?? 'metadata_verified',
                        'edition_group' => $item['edition_group'] ?? null,
                        'status' => 'published',
                        'is_featured' => (bool) ($item['is_featured'] ?? false),
                        'display_order' => $index + 1,
                    ]
                );
            }
        }

        // Seed/update verified Jambudweep Virtual Tour landmarks with EXIF-grounded assets
        $tourLandmarks = [
            [
                'slug' => 'sumeru-parvat',
                'name' => 'Mount Sumeru & Jambudweep Rachna',
                'hindi_name' => 'सुमेरु पर्वत एवं जम्बूद्वीप रचना',
                'short_description' => 'The 101-foot central Mount Sumeru standing at the heart of the circular Jambudweep cosmological island replica in Hastinapur.',
                'full_description' => 'Conceived by Pujya Ganini Pramukh Shri Gyanmati Mataji in 1974 and inaugurated in 1985, this physical architectural model translates Jain Karananuyoga scripture descriptions (Tiloyapannatti and Jambudweep Pannatti) into an accessible three-dimensional complex. Devotees ascend Mount Sumeru through tiered walkways depicting sacred forests and Jinalayas.',
                'architectural_significance' => '101-foot central tower surrounded by concentric mountain ranges, rivers, islands, and stepped galleries inside the circular mandala.',
                'cosmology_reference' => 'Represents Mount Sumeru at the center of Jambudweep Island in the Middle Universe (Madhyalok) of Jain cosmology.',
                'image_url' => '/use-assets/23.jpg',
                'is_featured' => true,
                'tour_enabled' => true,
                'tour_zone' => 'Core Mandala',
                'map_x' => 50.0,
                'map_y' => 56.0,
                'is_360_verified' => false,
                'gallery_images' => ['/use-assets/23.jpg', '/use-assets/22.jpg', '/use-assets/16.jpg'],
                'video_id' => 'qIw-zXD312M',
                'source_attribution' => 'Institutional Aerial Drone Archive (EXIF FC3411, Oct 2022) & Paras TV Documentary',
                'verified_notes' => 'Direct front-aerial photograph showing painted signboard "सुमेरु पर्वत", circular Lavana Ocean bridge, and surrounding shrines.',
                'display_order' => 1,
            ],
            [
                'slug' => 'kamal-mandir',
                'name' => 'Kamal Mandir (Lotus Temple)',
                'hindi_name' => 'कमल मंदिर',
                'short_description' => 'Iconic white marble temple shaped like a blooming lotus flower resting inside a serene circular water moat.',
                'full_description' => 'Completed inside the Hastinapur Jambudweep complex, Kamal Mandir rises gracefully atop layered white marble lotus petals encircled by clear water. Devotees cross the narrow entrance bridge for peaceful darshan, reflecting the spiritual ideal of inner purity untouched by worldly attachment.',
                'architectural_significance' => 'Carved white marble layered petal geometry encircled by a circular water reservoir and marble balustrade.',
                'cosmology_reference' => 'Symbolizes detachment, equanimity, and the blossoming of pure soul-consciousness above samsara.',
                'image_url' => '/use-assets/lotus_temple_wiki.jpeg',
                'is_featured' => true,
                'tour_enabled' => true,
                'tour_zone' => 'Sacred Temples',
                'map_x' => 77.0,
                'map_y' => 56.0,
                'is_360_verified' => false,
                'gallery_images' => ['/use-assets/lotus_temple_wiki.jpeg', '/use-assets/22.jpg'],
                'video_id' => 'qIw-zXD312M',
                'source_attribution' => 'High-Resolution Campus Archive Photograph (1920x1440)',
                'verified_notes' => 'Verified exterior view showing the white petal sanctuary and moat bridge.',
                'display_order' => 2,
            ],
            [
                'slug' => 'dhyan-mandir',
                'name' => 'Dhyan Mandir (Meditation Center)',
                'hindi_name' => 'ध्यान मन्दिर',
                'short_description' => 'Grass-clad conical meditation dome designed for silent contemplation, japa, and spiritual retreat.',
                'full_description' => 'Prominently displaying the signboard "ध्यान मन्दिर – Meditation Temple", this peaceful earth-sheltered sanctuary features a verdant turf exterior rising up to a white shikhara and saffron Jain flag. Inside, cool marble interiors provide quiet shelter for mantra sadhana and deep meditation.',
                'architectural_significance' => 'Earth-sheltered pyramidal/conical dome covered with landscaped grass lawns for passive thermal tranquility and acoustic calm.',
                'cosmology_reference' => 'Dedicated to inner samayika, Namokar Mantra absorption, and Dharmadhyana.',
                'image_url' => '/use-assets/dhyan_mandir.jpg',
                'is_featured' => true,
                'tour_enabled' => true,
                'tour_zone' => 'Sacred Temples',
                'map_x' => 20.0,
                'map_y' => 62.0,
                'is_360_verified' => false,
                'gallery_images' => ['/use-assets/dhyan_mandir.jpg', '/use-assets/23.jpg'],
                'video_id' => null,
                'source_attribution' => 'High-Resolution On-Site Sanctuary Photograph (1440x1080)',
                'verified_notes' => 'Verified entrance photograph showing "ध्यान मन्दिर" signboard and landscaped grass mound.',
                'display_order' => 3,
            ],
            [
                'slug' => 'nauka-vihar',
                'name' => 'Lavana Samudra Channel & Nauka Vihar',
                'hindi_name' => 'लवण समुद्र एवं नौका विहार',
                'short_description' => 'The turquoise circular water channel encircling the Jambudweep mandala, offering family boat parikrama.',
                'full_description' => 'Surrounding the Jambudweep Island replica flows a clear circular canal representing the vast Lavana Samudra (Salt Ocean). Pilgrims embark on paddle boats along this tranquil moat, enjoying views of Mount Sumeru, the eastern/western Vijayardha gates, and surrounding gardens from the water.',
                'architectural_significance' => 'Engineered circular canal lined with stone walkways, safety railings, and ornamental gardens enveloping the central island.',
                'cosmology_reference' => 'Depicts Lavana Samudra encircling Jambudweep according to Digambar Jain geographical scriptures.',
                'image_url' => '/use-assets/16.jpg',
                'is_featured' => true,
                'tour_enabled' => true,
                'tour_zone' => 'Water Channels',
                'map_x' => 42.0,
                'map_y' => 66.0,
                'is_360_verified' => false,
                'gallery_images' => ['/use-assets/16.jpg', '/use-assets/23.jpg'],
                'video_id' => null,
                'source_attribution' => 'Wide Aerial Campus Archive Photograph (1160x536)',
                'verified_notes' => 'Wide panoramic overview clearly depicting boats and circular turquoise Lavana Samudra channel around Jambudweep.',
                'display_order' => 4,
            ],
            [
                'slug' => 'bhagwan-rishabhdev-aahar-mahal',
                'name' => 'Bhagwan Rishabhdev Aahar Mahal',
                'hindi_name' => 'भगवान ऋषभदेव आहार महल',
                'short_description' => 'Carved pink-sandstone pavilion commemorating King Shreyansa’s historic Akshaya Tritiya Aahar-Daan to Lord Adinath in Hastinapur.',
                'full_description' => 'Inscribed "भगवान ऋषभदेव आहार महल" above its intricately sculpted sandstone torana gateway, this pavilion honors Hastinapur’s sacred distinction as the site where first Tirthankara Lord Rishabhdev (Adinath) broke his year-long fast by accepting sugarcane juice (Ikshu-rasa) from King Shreyansa on Akshaya Tritiya.',
                'architectural_significance' => 'Red-pink carved sandstone torana arch, latticed jharokha screens, and traditional courtyard balustrade adjacent to Kamal Mandir.',
                'cosmology_reference' => 'Commemorates the origin of Charya Vidhi and Danatirtha (Charitable Alms Tradition) in Hastinapur.',
                'image_url' => '/use-assets/15.jpg',
                'is_featured' => false,
                'tour_enabled' => true,
                'tour_zone' => 'Research & Memorials',
                'map_x' => 81.0,
                'map_y' => 48.0,
                'is_360_verified' => false,
                'gallery_images' => ['/use-assets/15.jpg', '/use-assets/22.jpg'],
                'video_id' => null,
                'source_attribution' => 'High-Resolution Architectural Archive Photograph (1494x726)',
                'verified_notes' => 'Sandstone facade clearly reads "भगवान ऋषभदेव आहार महल"; visible directly north of Kamal Mandir in campus aerial view 22.jpg.',
                'display_order' => 5,
            ],
            [
                'slug' => 'ashtapad-complex',
                'name' => 'Ashtapad & Golden Peak Complex',
                'hindi_name' => 'अष्टापद तीर्थ परिसर',
                'short_description' => 'Grand marble sanctuary in the western campus wing crowned by stepped golden pyramidal terraces and triple shikharas.',
                'full_description' => 'Positioned on the left-hand side of the Jambudweep campus axis, this monumental white marble complex recreates spiritual veneration of Ashtapad Mahatirth, where Bhagwan Rishabhdev attained Nirvana. Its elevated roof terrace supports a stepped golden Meru spire alongside three gleaming white temple shikharas.',
                'architectural_significance' => 'Multi-story pillared marble portico with elevated roof-terrace golden stepped pyramid and triple Nagara-style shikharas.',
                'cosmology_reference' => 'Commemorates Mount Ashtapad, sacred site of liberation of the first Tirthankara Lord Adinath.',
                'image_url' => '/use-assets/24.jpg',
                'is_featured' => false,
                'tour_enabled' => true,
                'tour_zone' => 'Sacred Temples',
                'map_x' => 20.0,
                'map_y' => 41.0,
                'is_360_verified' => false,
                'gallery_images' => ['/use-assets/24.jpg', '/use-assets/22.jpg'],
                'video_id' => null,
                'source_attribution' => 'Institutional Aerial Drone Archive (EXIF FC3411, Oct 2022)',
                'verified_notes' => 'Direct elevated aerial capture of the Ashtapad roof terrace with campus landmarks visible behind.',
                'display_order' => 6,
            ],
            [
                'slug' => 'cosmology-exhibition-hall',
                'name' => 'Indoor Cosmological Exhibition & Chaubisi Hall',
                'hindi_name' => 'तीन लोक एवं चौबीसी प्रदर्शनी कक्ष',
                'short_description' => 'Circular indoor marble hall displaying detailed scale models of Adhaidweep (Two-and-a-Half Continents) and Jinayalayas.',
                'full_description' => 'Inside the sunlit octangular-windowed gallery hall, visitors can study closely crafted color-coded scale models depicting continents, oceans, mountain ranges, and eternal Jinalayas from Jain Karnanuyoga scriptures—complementing the outdoor Mount Sumeru monument.',
                'architectural_significance' => 'Indoor octagonal-windowed marble exhibition rotunda housing fine miniature cosmological structures.',
                'cosmology_reference' => 'Illustrates Jambudweep, Lavana Samudra, Dhatakikhand, Kalodadhi, and Pushkaravara up to Manushottara Mountain.',
                'image_url' => '/use-assets/14.jpg',
                'is_featured' => false,
                'tour_enabled' => true,
                'tour_zone' => 'Research & Memorials',
                'map_x' => 70.0,
                'map_y' => 41.0,
                'is_360_verified' => false,
                'gallery_images' => ['/use-assets/14.jpg', '/use-assets/11.jpg'],
                'video_id' => null,
                'source_attribution' => 'High-Resolution Indoor Model Photograph (300 DPI)',
                'verified_notes' => 'Authentic indoor cosmological miniature gallery photograph.',
                'display_order' => 7,
            ],
            [
                'slug' => 'raksha-bandhan-mandir',
                'name' => 'Raksha Bandhan Mandir',
                'hindi_name' => 'रक्षाबंधन मन्दिर',
                'short_description' => 'White-spired Hastinapur sanctuary commemorating Acharya Vishnukumara’s historic rescue of 700 Jain Munis.',
                'full_description' => 'Bearing the entrance title "रक्षाबंधन मन्दिर", this serene Hastinapur shrine preserves the cherished narrative of Acharya Shri Akampanacharya and 700 saints in Hastinapur protected on Shravan Shukla Purnima—honored as the spiritual origin of Raksha Bandhan in Jain history.',
                'architectural_significance' => 'Traditional white plastered multi-gable courtyard facade with carved wooden doors and geometric grillwork.',
                'cosmology_reference' => 'Commemorates protection of the Sadhu Parameshthi Sangha at Hastinapur Tirtha.',
                'image_url' => '/use-assets/21.jpg',
                'is_featured' => false,
                'tour_enabled' => true,
                'tour_zone' => 'Hastinapur Sacred Heritage',
                'map_x' => 35.0,
                'map_y' => 32.0,
                'is_360_verified' => false,
                'gallery_images' => ['/use-assets/21.jpg', '/use-assets/22.jpg'],
                'video_id' => null,
                'source_attribution' => 'Institutional Photography Archive (EXIF FC3411, Oct 2022)',
                'verified_notes' => 'Facade clearly reads "रक्षाबंधन मन्दिर".',
                'display_order' => 8,
            ],
            [
                'slug' => 'jambudweep-campus-overview',
                'name' => 'Complete Campus Aerial Panorama',
                'hindi_name' => 'जम्बूद्वीप सम्पूर्ण परिसर दृश्य',
                'short_description' => 'Full aerial bird’s-eye perspective showing the geometric harmony of the Hastinapur Jambudweep Kshetra.',
                'full_description' => 'Captured looking across the entire Jambudweep campus, this orientation frame shows how Mount Sumeru anchors the central circular island while Kamal Mandir, Bhagwan Rishabhdev Aahar Mahal, Teenlok Rachna pavilions, Dharamshalas, and Ashtapad align symmetrically amidst lush Hastinapur greenery.',
                'architectural_significance' => 'Cohesive 1974–present master plan uniting devotional temples, cosmological monuments, research library, and pilgrim facilities.',
                'cosmology_reference' => 'Holistic overview of Shri Digambar Jain Trilok Shodh Sansthan campus at Hastinapur.',
                'image_url' => '/use-assets/22.jpg',
                'is_featured' => true,
                'tour_enabled' => true,
                'tour_zone' => 'Core Mandala',
                'map_x' => 50.0,
                'map_y' => 24.0,
                'is_360_verified' => false,
                'gallery_images' => ['/use-assets/22.jpg', '/use-assets/16.jpg', '/use-assets/23.jpg'],
                'video_id' => 'qIw-zXD312M',
                'source_attribution' => 'Institutional Aerial Drone Archive (EXIF FC3411, Oct 2022)',
                'verified_notes' => 'Full aerial wide-angle campus overview.',
                'display_order' => 9,
            ],
        ];

        foreach ($tourLandmarks as $landmarkData) {
            JambudweepLandmark::updateOrCreate(['slug' => $landmarkData['slug']], $landmarkData);
        }

        // Add Explore & Learn, Virtual Tour, and Library entries in HomepageSection
        $extraSections = [
            [
                'section_key' => 'explore_and_learn',
                'title' => 'Explore & Learn',
                'subtitle' => 'Step inside the Jambudweep Complex virtually and browse the literary archive of Pujya Ganini Pramukh Shri Gyanmati Mataji.',
                'display_order' => 8,
                'is_visible' => true,
            ],
            [
                'section_key' => 'virtual_tour',
                'title' => 'Virtual Jambudweep Tour',
                'subtitle' => 'Interactive campus map and guided photographic darshan of sacred Hastinapur landmarks.',
                'display_order' => 9,
                'is_visible' => true,
            ],
            [
                'section_key' => 'jain_library',
                'title' => 'Jain Digital Knowledge Library',
                'subtitle' => 'Over 350 literary works, Vidhans, Agam commentaries, and digitized catalog links authored by Pujya Gyanmati Mataji.',
                'display_order' => 10,
                'is_visible' => true,
            ],
        ];

        foreach ($extraSections as $sec) {
            HomepageSection::updateOrCreate(['section_key' => $sec['section_key']], $sec);
        }
    }
}
