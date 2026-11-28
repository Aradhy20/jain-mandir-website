<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\DevotionalVideo;
use App\Models\YouTubeChannel;
use App\Models\Announcement;
use App\Models\HistoricalTimeline;
use App\Models\JambudweepLandmark;
use App\Models\Faq;
use App\Models\HomepageSection;

class JambudweepContentSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Devotional Videos & Bhajans (Verified Authentic Records)
        $videos = [
            [
                'title' => 'Namokar Mahamantra | णमोकार महामंत्र',
                'youtube_url' => 'https://www.youtube.com/watch?v=0dFqp79ILWY',
                'video_id' => '0dFqp79ILWY',
                'description' => 'The eternal Namokar Mahamantra chanted with divine melody, invoking the five supreme beings (Pancha Parameshthi) for universal peace, inner purity, and spiritual liberation.',
                'category' => 'Jain Bhajan',
                'performer' => 'Ravindra Jain, Sadhana Sargam and Deepti Gupta',
                'attribution' => 'Ravindra Jain',
                'thumbnail_url' => 'https://img.youtube.com/vi/0dFqp79ILWY/hqdefault.jpg',
                'duration' => '03:28',
                'is_featured' => true,
                'is_bhajan_of_the_day' => true,
                'is_homepage' => true,
                'status' => 'published',
                'display_order' => 1,
                'published_at' => now(),
            ],
            [
                'title' => 'Mangalik Pravachan by Ganini Pramukh Shri Gyanmati Mataji',
                'youtube_url' => 'https://youtu.be/0Moe_swtpek',
                'video_id' => '0Moe_swtpek',
                'description' => 'Discourse on Acharya Shantisagarji Maharaj by revered Pujya Ganini Pramukh Aryika Shri Gyanmati Mataji (May 2019).',
                'category' => 'Gyanmati Mataji Pravachan',
                'performer' => 'Pujya Ganini Pramukh Shri Gyanmati Mataji',
                'attribution' => 'Ganini Gyanmati Mataji',
                'thumbnail_url' => 'https://img.youtube.com/vi/0Moe_swtpek/hqdefault.jpg',
                'duration' => '06:50',
                'is_featured' => true,
                'is_bhajan_of_the_day' => false,
                'is_homepage' => true,
                'status' => 'published',
                'display_order' => 2,
                'published_at' => now(),
            ],
            [
                'title' => 'Shree Shantinath Bhagwan Ki Aarti',
                'youtube_url' => 'https://www.youtube.com/watch?v=9DRWQB8HX4k',
                'video_id' => '9DRWQB8HX4k',
                'description' => 'Sacred devotional Aarti dedicated to the 16th Tirthankara Bhagwan Shantinath, celebrating spiritual victory, non-violence, and supreme detachment.',
                'category' => 'Jain Aarti',
                'performer' => 'Ketan Patwardhan, Arohi Anil Agarkar and Rageshree Anil Agarkar',
                'attribution' => 'Rajshri Soul',
                'thumbnail_url' => 'https://img.youtube.com/vi/9DRWQB8HX4k/hqdefault.jpg',
                'duration' => '05:10',
                'is_featured' => true,
                'is_bhajan_of_the_day' => false,
                'is_homepage' => true,
                'status' => 'published',
                'display_order' => 3,
                'published_at' => now(),
            ],
            [
                'title' => 'The Real History of Jambudweep',
                'youtube_url' => 'https://www.youtube.com/watch?v=cEH4Bn6mNI4',
                'video_id' => 'cEH4Bn6mNI4',
                'description' => 'An insightful visual exploration and documentary examining the cosmological architecture, history, and spiritual legacy of Jambudweep Hastinapur.',
                'category' => 'Jambudweep History',
                'performer' => 'Arya Lok',
                'attribution' => 'Arya Lok',
                'thumbnail_url' => 'https://img.youtube.com/vi/cEH4Bn6mNI4/hqdefault.jpg',
                'duration' => '10:54',
                'is_featured' => true,
                'is_bhajan_of_the_day' => false,
                'is_homepage' => true,
                'status' => 'published',
                'display_order' => 4,
                'published_at' => now(),
            ],
            [
                'title' => 'Ganini Gyanmati Mataji About Sammed Shikharji',
                'youtube_url' => 'https://www.youtube.com/watch?v=jziPxfsPp-I',
                'video_id' => 'jziPxfsPp-I',
                'description' => 'Revered Pujya Ganini Pramukh Aryika Shri Gyanmati Mataji delivers a stirring spiritual discourse on the eternal sanctity of Shri Sammed Shikharji.',
                'category' => 'Gyanmati Mataji Pravachan',
                'performer' => 'Pujya Ganini Pramukh Shri Gyanmati Mataji',
                'attribution' => 'Jambudweep Bhakti / DJICR',
                'thumbnail_url' => 'https://img.youtube.com/vi/jziPxfsPp-I/hqdefault.jpg',
                'duration' => '03:57',
                'is_featured' => true,
                'is_bhajan_of_the_day' => false,
                'is_homepage' => true,
                'status' => 'published',
                'display_order' => 5,
                'published_at' => now(),
            ],
            [
                'title' => 'शाशन देव-देवी, पद्मावती माता की मान्यता एवं पूज्यता आगमोक्त है',
                'youtube_url' => 'https://www.youtube.com/watch?v=kW7B48gpXls',
                'video_id' => 'kW7B48gpXls',
                'description' => 'Canonical philosophical exposition by Ganini Pramukh Shri Gyanmati Mataji detailing scriptural Agam principles regarding Shasan deities.',
                'category' => 'Jain Dharm and Jain Philosophy',
                'performer' => 'Pujya Ganini Pramukh Shri Gyanmati Mataji',
                'attribution' => 'Ganini Gyanmati Mataji',
                'thumbnail_url' => 'https://img.youtube.com/vi/kW7B48gpXls/hqdefault.jpg',
                'duration' => '21:31',
                'is_featured' => true,
                'is_bhajan_of_the_day' => false,
                'is_homepage' => true,
                'status' => 'published',
                'display_order' => 6,
                'published_at' => now(),
            ],
            [
                'title' => 'जिनशासन देवी देवता पूजन पर गणिनी आर्यिका ज्ञानमति माताजी का प्रवचन',
                'youtube_url' => 'https://www.youtube.com/watch?v=JeyXMgeBdYQ',
                'video_id' => 'JeyXMgeBdYQ',
                'description' => 'Discourse by Pujya Ganini Pramukh Shri Gyanmati Mataji on right belief (Samyak Darshan) and the correct veneration of Jinshasan deities.',
                'category' => 'Gyanmati Mataji Pravachan',
                'performer' => 'Pujya Ganini Pramukh Shri Gyanmati Mataji',
                'attribution' => 'Namostu TV / Jain TV News',
                'thumbnail_url' => 'https://img.youtube.com/vi/JeyXMgeBdYQ/hqdefault.jpg',
                'duration' => '34:59',
                'is_featured' => true,
                'is_bhajan_of_the_day' => false,
                'is_homepage' => false,
                'status' => 'published',
                'display_order' => 7,
                'published_at' => now(),
            ],
            [
                'title' => '12 July 2022 Chaturmas Varshayog in Jambudweep Hastinapur',
                'youtube_url' => 'https://www.youtube.com/watch?v=us8IZ_o9OHA',
                'video_id' => 'us8IZ_o9OHA',
                'description' => 'Complete official broadcast of the grand Chaturmas Varshayog establishment ceremony of Pujya Ganini Pramukh Shri Gyanmati Mataji at Jambudweep Hastinapur.',
                'category' => 'Jambudweep Hastinapur Events',
                'performer' => 'Pujya Ganini Pramukh Shri Gyanmati Mataji & Sangh',
                'attribution' => 'Namokar Jain Channel',
                'thumbnail_url' => 'https://img.youtube.com/vi/us8IZ_o9OHA/hqdefault.jpg',
                'duration' => '135:04',
                'is_featured' => true,
                'is_bhajan_of_the_day' => false,
                'is_homepage' => true,
                'status' => 'published',
                'display_order' => 8,
                'published_at' => now(),
            ],
            [
                'title' => 'Documentary Jambudweep Hastinapur | Gyanmati Mataji Janam & Swarnim Mahotsav',
                'youtube_url' => 'https://www.youtube.com/watch?v=qIw-zXD312M',
                'video_id' => 'qIw-zXD312M',
                'description' => 'Special television documentary exploring the genesis, cosmological model, and golden jubilee celebrations of Jambudweep Hastinapur and Gyanmati Mataji.',
                'category' => 'Jambudweep History',
                'performer' => 'Paras TV Special Broadcast',
                'attribution' => 'Paras TV',
                'thumbnail_url' => 'https://img.youtube.com/vi/qIw-zXD312M/hqdefault.jpg',
                'duration' => '47:31',
                'is_featured' => true,
                'is_bhajan_of_the_day' => false,
                'is_homepage' => true,
                'status' => 'published',
                'display_order' => 9,
                'published_at' => now(),
            ],
            [
                'title' => 'णमोकार मंत्र इतना पावरफुल कैसे है? 😱 | ज्ञानमती माताजी ने बताया मंत्र का अद्भुत चमत्कार |Jain Dharma',
                'youtube_url' => 'https://youtu.be/iKkcjN7Lass?si=jp0GQjXKuzat9U7q',
                'source_url' => 'https://youtu.be/iKkcjN7Lass?si=jp0GQjXKuzat9U7q',
                'source_type' => 'oembed',
                'video_id' => 'iKkcjN7Lass',
                'description' => 'णमोकार मंत्र जैन धर्म का सबसे पवित्र और शक्तिशाली महामंत्र माना जाता है। इस विशेष वीडियो में सुनिए पूज्य गणिनी प्रमुख ज्ञानमती माताजी के श्रीमुख से णमोकार मंत्र की महिमा और आध्यात्मिक महत्व। (Attribution: Apne vichar YouTube Channel)',
                'category' => 'Gyanmati Mataji Pravachan',
                'performer' => 'Pujya Ganini Pramukh Shri Gyanmati Mataji',
                'attribution' => 'Apne vichar (@VicharApne-l2g8n)',
                'channel_id' => 'UCw3Ht_XQ5Sc3g0iVP3TA1zg',
                'thumbnail_url' => 'https://i.ytimg.com/vi/iKkcjN7Lass/hqdefault.jpg',
                'duration' => '11:45',
                'is_featured' => true,
                'is_bhajan_of_the_day' => false,
                'is_homepage' => true,
                'is_verified' => true,
                'status' => 'published',
                'display_order' => 10,
                'published_at' => now(),
            ],
        ];

        // Retain any existing admin-created records; update or create the core verified seeds
        foreach ($videos as $videoData) {
            DevotionalVideo::updateOrCreate(['video_id' => $videoData['video_id']], $videoData);
        }

        // 1b. Verified Official YouTube Channel Configuration (@ganinigyanmatimataji)
        YouTubeChannel::updateOrCreate(
            ['channel_key' => 'gyanmati_mataji'],
            [
                'channel_url' => 'https://youtube.com/@ganinigyanmatimataji?si=i0nWj1o3ZJ2vtIr9',
                'channel_id' => 'UCIx1EruNGcALWLtX2ILWAtQ',
                'display_name' => 'Ganini Gyanmati Mataji',
                'description' => 'Official video archive of Pujya Ganini Pramukh Aryika Shri Gyanmati Mataji presenting authentic Jain pravachans, Agam philosophy, and sacred discourses.',
                'latest_uploads_enabled' => true,
                'require_manual_approval' => true,
                'default_category' => 'Gyanmati Mataji Pravachan',
                'featured_video_ids' => ['0Moe_swtpek', 'kW7B48gpXls', 'us8IZ_o9OHA', 'jziPxfsPp-I', 'iKkcjN7Lass'],
                'cached_feed' => [
                    [
                        'video_id' => '3QQyJ21ciNo',
                        'title' => '25-9-2026',
                        'youtube_url' => 'https://www.youtube.com/watch?v=3QQyJ21ciNo',
                        'embed_url' => 'https://www.youtube-nocookie.com/embed/3QQyJ21ciNo?rel=0&modestbranding=1',
                        'thumbnail_url' => 'https://img.youtube.com/vi/3QQyJ21ciNo/hqdefault.jpg',
                        'description' => '',
                        'channel_title' => 'Ganini Gyanmati Mataji',
                        'channel_id' => 'UCIx1EruNGcALWLtX2ILWAtQ',
                        'published_at' => '2026-10-14T08:52:30+00:00',
                        'suggested_category' => 'Other Channel Videos',
                        'is_hastinapur_confirmed' => false,
                        'source_type' => 'channel_rss',
                    ],
                    [
                        'video_id' => '3i4ILC_U5BY',
                        'title' => 'महावीराचार्य पुरस्कार -2026 (Full Episode)',
                        'youtube_url' => 'https://www.youtube.com/watch?v=3i4ILC_U5BY',
                        'embed_url' => 'https://www.youtube-nocookie.com/embed/3i4ILC_U5BY?rel=0&modestbranding=1',
                        'thumbnail_url' => 'https://img.youtube.com/vi/3i4ILC_U5BY/hqdefault.jpg',
                        'description' => 'Official broadcast of Mahaviracharya Puraskar 2026 ceremony.',
                        'channel_title' => 'Ganini Gyanmati Mataji',
                        'channel_id' => 'UCIx1EruNGcALWLtX2ILWAtQ',
                        'published_at' => '2026-04-13T00:37:31+00:00',
                        'suggested_category' => 'Special Religious Programmes',
                        'is_hastinapur_confirmed' => false,
                        'source_type' => 'channel_rss',
                    ],
                    [
                        'video_id' => 'xx80P5_Mluw',
                        'title' => 'जैन एकता सम्मेलन (दिगबंर जैन महासमिति)में पू. गणिनी श्री ज्ञानमती माताजी का उद्बोधन 22-3-2026अयोध्या',
                        'youtube_url' => 'https://www.youtube.com/watch?v=xx80P5_Mluw',
                        'embed_url' => 'https://www.youtube-nocookie.com/embed/xx80P5_Mluw?rel=0&modestbranding=1',
                        'thumbnail_url' => 'https://img.youtube.com/vi/xx80P5_Mluw/hqdefault.jpg',
                        'description' => 'Address by Pujya Ganini Pramukh Shri Gyanmati Mataji at Jain Ekta Sammelan in Ayodhya (22 March 2026).',
                        'channel_title' => 'Ganini Gyanmati Mataji',
                        'channel_id' => 'UCIx1EruNGcALWLtX2ILWAtQ',
                        'published_at' => '2026-04-10T18:22:09+00:00',
                        'suggested_category' => 'Special Religious Programmes',
                        'is_hastinapur_confirmed' => false,
                        'source_type' => 'channel_rss',
                    ],
                    [
                        'video_id' => 'EJ5WmbfpCVg',
                        'title' => 'भगवान ऋषभदेव के १०१ पुत्रोंका मोक्ष प्राप्ति का सही क्रम -Ganini Gyanmati Mataji (11-12-2025)',
                        'youtube_url' => 'https://www.youtube.com/watch?v=EJ5WmbfpCVg',
                        'embed_url' => 'https://www.youtube-nocookie.com/embed/EJ5WmbfpCVg?rel=0&modestbranding=1',
                        'thumbnail_url' => 'https://img.youtube.com/vi/EJ5WmbfpCVg/hqdefault.jpg',
                        'description' => 'Jain philosophy discourse on Bhagwan Rishabhdev and liberation.',
                        'channel_title' => 'Ganini Gyanmati Mataji',
                        'channel_id' => 'UCIx1EruNGcALWLtX2ILWAtQ',
                        'published_at' => '2025-12-12T14:45:38+00:00',
                        'suggested_category' => 'Jain Philosophy',
                        'is_hastinapur_confirmed' => false,
                        'source_type' => 'channel_rss',
                    ],
                    [
                        'video_id' => '3UvUSZLZfU0',
                        'title' => 'प्राणायाम: अनादि परंपरा - Ganini Gyanmati Mataji (12-9-2025)',
                        'youtube_url' => 'https://www.youtube.com/watch?v=3UvUSZLZfU0',
                        'embed_url' => 'https://www.youtube-nocookie.com/embed/3UvUSZLZfU0?rel=0&modestbranding=1',
                        'thumbnail_url' => 'https://img.youtube.com/vi/3UvUSZLZfU0/hqdefault.jpg',
                        'description' => 'Discourse on ancient spiritual tradition of Pranayama.',
                        'channel_title' => 'Ganini Gyanmati Mataji',
                        'channel_id' => 'UCIx1EruNGcALWLtX2ILWAtQ',
                        'published_at' => '2025-12-09T16:30:20+00:00',
                        'suggested_category' => 'Jain Philosophy',
                        'is_hastinapur_confirmed' => false,
                        'source_type' => 'channel_rss',
                    ],
                    [
                        'video_id' => 'ZjbdYtTU2qU',
                        'title' => 'गृहत्याग की मार्मिक कहानी, गणिनी ज्ञानमती माताजी की जुबानी -Ganini Gyanmati Mataji 12-8-2025',
                        'youtube_url' => 'https://www.youtube.com/watch?v=ZjbdYtTU2qU',
                        'embed_url' => 'https://www.youtube-nocookie.com/embed/ZjbdYtTU2qU?rel=0&modestbranding=1',
                        'thumbnail_url' => 'https://img.youtube.com/vi/ZjbdYtTU2qU/hqdefault.jpg',
                        'description' => 'Spiritual reflections shared by Pujya Ganini Pramukh Shri Gyanmati Mataji.',
                        'channel_title' => 'Ganini Gyanmati Mataji',
                        'channel_id' => 'UCIx1EruNGcALWLtX2ILWAtQ',
                        'published_at' => '2025-08-12T14:40:45+00:00',
                        'suggested_category' => 'Gyanmati Mataji Pravachan',
                        'is_hastinapur_confirmed' => false,
                        'source_type' => 'channel_rss',
                    ],
                ],
                'last_refreshed_at' => now(),
                'last_refresh_status' => 'Verified seed feed synced',
            ]
        );

        // 2. Divine Announcements & Updates
        $announcements = [
            [
                'title' => 'Panchkalyanak Pratishtha Mahotsav & Annual Mahamastakabhisheka',
                'description' => 'Grand annual celebrations and sacred abhishek of Bhagwan Shantinath, Kunthunath, and Aranath will commence with grand religious rituals under the auspicious blessings of revered Sangha.',
                'priority' => 'urgent',
                'category' => 'Event Update',
                'link_url' => '/events',
                'link_text' => 'View Schedule',
                'is_featured' => true,
                'status' => 'published',
                'start_date' => now()->toDateString(),
                'end_date' => now()->addDays(60)->toDateString(),
                'display_order' => 1,
            ],
            [
                'title' => 'Updated Evening Mandir Timings: 02:00 PM to 06:00 PM',
                'description' => 'Pilgrims are notified that the official evening Darshan timings across all temple complexes in Jambudweep are now 02:00 PM to 06:00 PM.',
                'priority' => 'high',
                'category' => 'Notice',
                'link_url' => '#darshan',
                'link_text' => 'Darshan Timings',
                'is_featured' => true,
                'status' => 'published',
                'start_date' => now()->toDateString(),
                'end_date' => now()->addMonths(6)->toDateString(),
                'display_order' => 2,
            ],
            [
                'title' => 'International Cosmographic Research Seminar at DJICR',
                'description' => 'Scholars and researchers from across India gather for the annual seminar on Karananuyoga (Jain Mathematics and Geography) hosted at the Digambar Jain Institute of Cosmographic Research.',
                'priority' => 'normal',
                'category' => 'Announcement',
                'link_url' => '/about',
                'link_text' => 'Learn More',
                'is_featured' => false,
                'status' => 'published',
                'start_date' => now()->toDateString(),
                'end_date' => now()->addDays(90)->toDateString(),
                'display_order' => 3,
            ],
        ];

        foreach ($announcements as $announcementData) {
            Announcement::firstOrCreate(['title' => $announcementData['title']], $announcementData);
        }

        // 3. Historical Timeline Milestones
        $milestones = [
            [
                'year' => '1974',
                'title' => 'Sacred Vow of Ganinipramukh Gyanmati Mataji',
                'description' => 'While meditating at Mount Sammed Shikhar, Pujya Aryika Shri Gyanmati Mataji took a holy vow to construct an authentic, mathematically precise three-dimensional model of Jambudweep as described in ancient scriptures.',
                'category' => 'Inception',
                'image_url' => '/jambudweep/gyanmati_mataji.png',
                'is_published' => true,
                'display_order' => 1,
            ],
            [
                'year' => '1982',
                'title' => 'Foundation Stone Laid at Hastinapur Tirth',
                'description' => 'The foundation stone of the monumental Jambudweep complex was formally consecrated on the sacred land of Hastinapur, birthplace of three Tirthankaras.',
                'category' => 'Construction',
                'image_url' => '/use-assets/14.jpg',
                'is_published' => true,
                'display_order' => 2,
            ],
            [
                'year' => '1985',
                'title' => 'Historic Panchkalyanak & Inauguration of Sumeru Parvat',
                'description' => 'The world-famous 101-foot tall Mount Sumeru and the circular Jambudweep island model were formally consecrated during a majestic Panchkalyanak Pratishtha Mahotsav attended by lakhs of devotees.',
                'category' => 'Milestone',
                'image_url' => '/use-assets/16.jpg',
                'is_published' => true,
                'display_order' => 3,
            ],
            [
                'year' => '1998',
                'title' => 'Consecration of Kamal Mandir (Lotus Temple)',
                'description' => 'The unique architectural marvel of Kamal Mandir, shaped like a blooming white lotus surrounded by tranquil waters, was dedicated to spiritual meditation and philosophical research.',
                'category' => 'Architecture',
                'image_url' => '/use-assets/11.jpg',
                'is_published' => true,
                'display_order' => 4,
            ],
            [
                'year' => '2016',
                'title' => 'Statue of Ahimsa & Global Recognition',
                'description' => 'The mission expanded globally with the consecration of the world’s tallest Jain monolithic idol (108 ft) at Mangi Tungi, blessed and guided by Ganinipramukh Gyanmati Mataji.',
                'category' => 'Global Milestone',
                'image_url' => '/jambudweep/statue_of_ahimsa_premium.png',
                'is_published' => true,
                'display_order' => 5,
            ],
        ];

        foreach ($milestones as $m) {
            HistoricalTimeline::firstOrCreate(['year' => $m['year'], 'title' => $m['title']], $m);
        }

        // 4. Jambudweep Landmarks
        $landmarks = [
            [
                'name' => 'Mount Sumeru (Sumeru Parvat)',
                'hindi_name' => 'सुमेरु पर्वत',
                'slug' => 'sumeru-parvat',
                'short_description' => 'The 101-foot central cosmic axis of Jambudweep, replicating the 100,000 yojana golden mountain at the heart of the universe.',
                'full_description' => 'According to Jain Karananuyoga cosmology, Mount Sumeru stands at the exact center of Jambudweep. This physical recreation in Hastinapur rises 101 feet above the ground, allowing devotees to climb through multiple spiritual tiers, viewing sacred shrines and celestial pavilions representing Bhadrashal, Nandan, Saumanas, and Panduk forests.',
                'architectural_significance' => '101 feet RCC and marble architecture engineered with millimeter mathematical precision according to Tiloyapannatti.',
                'cosmology_reference' => 'Sumeru Mountain represents the central axis of Madhyalok (the middle universe).',
                'image_url' => '/use-assets/14.jpg',
                'is_featured' => true,
                'display_order' => 1,
            ],
            [
                'name' => 'Kamal Mandir (Lotus Temple)',
                'hindi_name' => 'कमल मंदिर',
                'slug' => 'kamal-mandir',
                'short_description' => 'A serene temple built in the form of a blooming white lotus rising gracefully above clear waters.',
                'full_description' => 'Kamal Mandir is an ethereal white marble sanctuary located within the complex. Resting in the midst of a scenic water body, its petals open towards the sky, symbolizing detachment from worldly desires just as a lotus flower remains untouched by the mud below.',
                'architectural_significance' => 'Pure white stone carved in octagonal petal formation with glass-adorned sanctum sanctorum.',
                'cosmology_reference' => 'Represents the pure soul rising above material transmigration.',
                'image_url' => '/use-assets/11.jpg',
                'is_featured' => true,
                'display_order' => 2,
            ],
            [
                'name' => 'Dhyan Mandir (Meditation Center)',
                'hindi_name' => 'ध्यान मंदिर',
                'slug' => 'dhyan-mandir',
                'short_description' => 'A tranquil sanctuary dedicated to deep self-reflection, contemplation, and scriptural study.',
                'full_description' => 'Dhyan Mandir provides a quiet, peaceful atmosphere for sadhakas and visitors seeking inner tranquility. The sanctum features divine idols of Tirthankaras in Padmasana posture, radiating calmness and auspicious vibrations.',
                'architectural_significance' => 'Acoustically insulated hall engineered for silence and group meditation sessions.',
                'cosmology_reference' => 'Aids in overcoming Karmic bondage through meditative absorption (Shukla Dhyana).',
                'image_url' => '/use-assets/dhyan_mandir.jpg',
                'is_featured' => true,
                'display_order' => 3,
            ],
            [
                'name' => 'Nauka Vihar & Lavana Ocean Channel',
                'hindi_name' => 'नौका विहार एवं लवण समुद्र',
                'slug' => 'nauka-vihar',
                'short_description' => 'A circular canal representing the Lavana Samudra enclosing Jambudweep, offering peaceful boat rides.',
                'full_description' => 'Surrounding the circular island of Jambudweep is a circular moat of water representing Lavana Samudra (the Salt Ocean). Pilgrims can embark on safe, serene paddle boat rides around the entire replica, admiring Sumeru Parvat and the surrounding mountain ranges from the water.',
                'architectural_significance' => 'Over 800 meters of circular water channel with water filtration and landscaped green embankments.',
                'cosmology_reference' => 'Recreates the 200,000 yojana wide Lavana Ocean encircling the continent.',
                'image_url' => '/use-assets/nauka_vihar_clean.png',
                'is_featured' => true,
                'display_order' => 4,
            ],
        ];

        foreach ($landmarks as $landmarkData) {
            JambudweepLandmark::firstOrCreate(['slug' => $landmarkData['slug']], $landmarkData);
        }

        // 5. Pilgrim FAQs
        $faqs = [
            [
                'question' => 'What are the temple opening and Darshan hours?',
                'answer' => 'Morning Darshan is from 05:30 AM to 12:00 PM. Evening Darshan is from 02:00 PM to 06:00 PM.',
                'category' => 'Darshan',
                'display_order' => 1,
                'is_published' => true,
            ],
            [
                'question' => 'How can I reach Jambudweep Hastinapur from Delhi or Meerut?',
                'answer' => 'Hastinapur is approximately 110 km northeast of Delhi and 37 km from Meerut City. From Delhi, one can drive via Delhi-Meerut Expressway to Meerut, then take the Mawana-Hastinapur road. Frequent state buses and private taxis operate directly between Meerut and Hastinapur.',
                'category' => 'Travel',
                'display_order' => 2,
                'is_published' => true,
            ],
            [
                'question' => 'Are accommodation and Dharamshala facilities available for pilgrims?',
                'answer' => 'Yes, the Kshetra manages clean, well-maintained Dharamshalas and guest rooms (both AC and Non-AC) equipped with modern sanitation for visiting families, yatris, and spiritual seekers.',
                'category' => 'Accommodation',
                'display_order' => 3,
                'is_published' => true,
            ],
            [
                'question' => 'Is pure Jain Bhojanalaya (dining facility) available on site?',
                'answer' => 'Yes, a consecrated, hygienic Jain Bhojanalaya operates within the premises serving pure, freshly prepared Satvik meals according to strict Jain dietary guidelines during morning and afternoon hours before sunset.',
                'category' => 'Facilities',
                'display_order' => 4,
                'is_published' => true,
            ],
            [
                'question' => 'What attire and guidelines are expected from visitors?',
                'answer' => 'Visitors are requested to maintain traditional decorum and modesty. Leather items, smoking, tobacco, non-vegetarian articles, and footwear are strictly prohibited inside temple precincts. Devotees are encouraged to wear clean, modest clothing suitable for a holy tirth.',
                'category' => 'Guidelines',
                'display_order' => 5,
                'is_published' => true,
            ],
        ];

        foreach ($faqs as $faqData) {
            Faq::firstOrCreate(['question' => $faqData['question']], $faqData);
        }

        // 6. Homepage Sections Management
        $sections = [
            ['section_key' => 'hero_slider', 'title' => 'Hero Cinematic Background', 'display_order' => 1, 'is_visible' => true],
            ['section_key' => 'divine_updates', 'title' => 'Divine Updates from Jambudweep', 'display_order' => 2, 'is_visible' => true],
            ['section_key' => 'blessing', 'title' => 'Spiritual Blessing from Pujya Mataji', 'display_order' => 3, 'is_visible' => true],
            ['section_key' => 'about', 'title' => 'About Jambudweep & Research Hub', 'display_order' => 4, 'is_visible' => true],
            ['section_key' => 'bhajan_of_the_day', 'title' => 'Bhajan of the Day', 'display_order' => 5, 'is_visible' => true],
            ['section_key' => 'cosmic_wonders', 'title' => 'Cosmic Wonders of Jambudweep', 'display_order' => 6, 'is_visible' => true],
            ['section_key' => 'pravachan_teachings', 'title' => 'Divine Pravachan & Teachings', 'display_order' => 7, 'is_visible' => true],
            ['section_key' => 'explore_jambudweep', 'title' => 'Explore Jambudweep Complex', 'display_order' => 8, 'is_visible' => true],
            ['section_key' => 'historical_timeline', 'title' => 'Historical Milestones Timeline', 'display_order' => 9, 'is_visible' => true],
            ['section_key' => 'services_grid', 'title' => 'Spiritual Services & Sansthan', 'display_order' => 10, 'is_visible' => true],
            ['section_key' => 'upcoming_events', 'title' => 'Upcoming Sacred Events', 'display_order' => 11, 'is_visible' => true],
            ['section_key' => 'pilgrim_info', 'title' => 'Pilgrim & Visitor Guide', 'display_order' => 12, 'is_visible' => true],
            ['section_key' => 'spiritual_knowledge', 'title' => 'Spiritual Knowledge & Publications', 'display_order' => 13, 'is_visible' => true],
            ['section_key' => 'trust_members', 'title' => 'Trust Leadership & Guidance', 'display_order' => 14, 'is_visible' => true],
            ['section_key' => 'gallery', 'title' => 'Visual Chronicles & Gallery', 'display_order' => 15, 'is_visible' => true],
            ['section_key' => 'news_blogs', 'title' => 'Articles & Institutional News', 'display_order' => 16, 'is_visible' => true],
        ];

        foreach ($sections as $s) {
            HomepageSection::firstOrCreate(['section_key' => $s['section_key']], $s);
        }

        $this->call(LibraryAndTourSeeder::class);
    }
}
