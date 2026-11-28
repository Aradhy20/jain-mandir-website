<?php

namespace Database\Seeders;

use App\Models\DevotionalVideo;
use App\Services\YouTubeUrlParser;
use Illuminate\Database\Seeder;

class BhajanCollectionSeeder extends Seeder
{
    public function run(): void
    {
        $sourcePage = 'https://encyclopediaofjainism.com/ज्ञानमती-माता-जी-भजन/';

        // Ensure single distinct homepage featured devotion
        DevotionalVideo::where('is_bhajan_of_the_day', true)->update(['is_bhajan_of_the_day' => false]);

        $bhajans = [
            [
                'video_id' => 'RU1OfN4S4tk',
                'title' => 'Ganini Gyanmati Mata Pe Abhimaan Karo Re',
                'title_hi' => 'गणिनी ज्ञानमती माता पे अभिमान करो रे (वन्दना करु में गणिनी ज्ञानमती की)',
                'category' => 'Bhajan',
                'singer' => 'Mukesh Bagda, Meenu Arora',
                'lyricist' => 'Not verified',
                'composer' => 'Not verified',
                'dedicated_to' => 'Pujya Ganini Pramukh Shri 105 Gyanmati Mataji',
                'attribution' => 'Yuki Jain Bhajan Katha',
                'classification' => 'E',
                'duration' => '08:58',
                'description' => 'Soul-stirring devotional bhajan in praise of Pujya Ganini Pramukh Shri 105 Gyanmati Mataji, celebrating her ascetic life and spiritual guidance at Jambudweep Hastinapur.',
                'is_featured' => true,
                'is_bhajan_of_the_day' => true,
                'is_homepage' => true,
            ],
            [
                'video_id' => '209Rt-Xh0Lo',
                'title' => 'Gyanmati Mata Ji Bhajan — Maha Sadhika Maha Aryika Maha Gyanmati Mata',
                'title_hi' => 'महासाधिका महाआर्यिका महाज्ञानमती माता',
                'category' => 'Bhajans Dedicated to Gyanmati Mataji',
                'singer' => 'JainbhajanbyChandanamatimataji (Channel)',
                'lyricist' => 'Traditional / Chandnamati Sangh Attribution (Channel)',
                'dedicated_to' => 'Pujya Ganini Pramukh Shri 105 Gyanmati Mataji',
                'attribution' => 'JainbhajanbyChandanamatimataji (via Encyclopedia of Jainism)',
                'classification' => 'E',
                'description' => 'Devotional bhajan dedicated to Pujya Ganini Pramukh Shri 105 Gyanmati Mataji, embedded on Encyclopedia of Jainism.',
            ],
            [
                'video_id' => '3HxNa1uygHw',
                'title' => 'Gyanmati Mata Ji Bhajan — Aaj Abhinandan',
                'title_hi' => 'आज अभिनन्दन',
                'category' => 'Bhajans Dedicated to Gyanmati Mataji',
                'singer' => 'JainbhajanbyChandanamatimataji (Channel)',
                'lyricist' => 'Traditional / Chandnamati Sangh Attribution (Channel)',
                'dedicated_to' => 'Pujya Ganini Pramukh Shri 105 Gyanmati Mataji',
                'attribution' => 'JainbhajanbyChandanamatimataji (via Encyclopedia of Jainism)',
                'classification' => 'E',
                'description' => 'Abhinandan devotional song honoring Pujya Ganini Pramukh Shri 105 Gyanmati Mataji.',
            ],
            [
                'video_id' => 'FFl8rw2pCcg',
                'title' => 'Gyanmati Mataji Bhajan — Aaja Re Chandni Hamaron Puno Chand Leke',
                'title_hi' => 'आजा रे चाँदनी हमारो पूनो चाँद लेके',
                'category' => 'Bhajans Dedicated to Gyanmati Mataji',
                'singer' => 'JainbhajanbyChandanamatimataji (Channel)',
                'lyricist' => 'Traditional / Chandnamati Sangh Attribution (Channel)',
                'dedicated_to' => 'Pujya Ganini Pramukh Shri 105 Gyanmati Mataji',
                'attribution' => 'JainbhajanbyChandanamatimataji (via Encyclopedia of Jainism)',
                'classification' => 'E',
                'description' => 'Devotional bhajan celebrating Sharad Poornima (birth anniversary of Pujya Gyanmati Mataji).',
            ],
            [
                'video_id' => 'Gq8eHpui9e0',
                'title' => 'Gyanmati Mata Ji Bhajan — Chu Lene Do Mata Ke Charnon Ko',
                'title_hi' => 'छू लेने दो माता के चरणों को',
                'category' => 'Bhajans Dedicated to Gyanmati Mataji',
                'singer' => 'JainbhajanbyChandanamatimataji (Channel)',
                'lyricist' => 'Traditional / Chandnamati Sangh Attribution (Channel)',
                'dedicated_to' => 'Pujya Ganini Pramukh Shri 105 Gyanmati Mataji',
                'attribution' => 'JainbhajanbyChandanamatimataji (via Encyclopedia of Jainism)',
                'classification' => 'E',
                'description' => 'Reverential bhajan dedicated to the lotus feet of Pujya Ganini Gyanmati Mataji.',
            ],
            [
                'video_id' => 'NAj6MIW-6BQ',
                'title' => 'Gyanmati Mata Ji Bhajan — Saryu Nadi Tat Pe Jab Tak Ye Pani Rahe',
                'title_hi' => 'सरयू नदी तट पे जब तक ये पानी रहे',
                'category' => 'Bhajans Dedicated to Gyanmati Mataji',
                'singer' => 'JainbhajanbyChandanamatimataji (Channel)',
                'lyricist' => 'Traditional / Chandnamati Sangh Attribution (Channel)',
                'dedicated_to' => 'Pujya Ganini Pramukh Shri 105 Gyanmati Mataji',
                'attribution' => 'JainbhajanbyChandanamatimataji (via Encyclopedia of Jainism)',
                'classification' => 'E',
                'description' => 'Devotional tribute to Pujya Gyanmati Mataji and Ayodhya/Saryu heritage.',
            ],
            [
                'video_id' => 'UISwU0UaxEc',
                'title' => 'Gyanmati Mata Ji Bhajan — Simple Simple Gyanmati Maa',
                'title_hi' => 'सिम्पल सिम्पल ज्ञानमती माँ',
                'category' => 'Bhajans Dedicated to Gyanmati Mataji',
                'singer' => 'JainbhajanbyChandanamatimataji (Channel)',
                'lyricist' => 'Traditional / Chandnamati Sangh Attribution (Channel)',
                'dedicated_to' => 'Pujya Ganini Pramukh Shri 105 Gyanmati Mataji',
                'attribution' => 'JainbhajanbyChandanamatimataji (via Encyclopedia of Jainism)',
                'classification' => 'E',
                'description' => 'Devotional bhajan praising the simplicity and grace of Pujya Ganini Gyanmati Mataji.',
            ],
            [
                'video_id' => 'UfTm2byGp2I',
                'title' => 'Gyanmati Mata Ji Bhajan — Chandna Sunati Gyanmati Mata Ki Katha',
                'title_hi' => 'चंदना सुनाती ज्ञानमती माता की कथा',
                'category' => 'Songs Written by Aryika Chandnamati Mataji',
                'singer' => 'JainbhajanbyChandanamatimataji (Channel)',
                'lyricist' => 'Aryika Chandnamati Mataji (attributed in title)',
                'dedicated_to' => 'Pujya Ganini Pramukh Shri 105 Gyanmati Mataji',
                'attribution' => 'JainbhajanbyChandanamatimataji (via Encyclopedia of Jainism)',
                'classification' => 'C',
                'description' => 'Biographical devotional song recounting the life of Pujya Gyanmati Mataji, attributed to Aryika Chandnamati Mataji.',
            ],
            [
                'video_id' => 'W_mwyPiGaLw',
                'title' => 'Gyanmati Mataji Bhajan — Picchi Re Picchi Jain Digambar Santon Ki Hai Nishani',
                'title_hi' => 'पिच्छी रे पिच्छी जैन दिगम्बर संतों की है निशानी',
                'category' => 'General Jain Bhajans',
                'singer' => 'JainbhajanbyChandanamatimataji (Channel)',
                'lyricist' => 'Traditional / Chandnamati Sangh Attribution (Channel)',
                'dedicated_to' => 'Digambar Jain Ascetics & Pujya Gyanmati Mataji',
                'attribution' => 'JainbhajanbyChandanamatimataji (via Encyclopedia of Jainism)',
                'classification' => 'F',
                'description' => 'Devotional song honoring the sacred Picchi of Digambar Jain ascetics.',
            ],
            [
                'video_id' => 'mTGIfWwmzoE',
                'title' => 'Gyanmati Mata Ji Bhajan — Mere Angna Me Aaya Chand',
                'title_hi' => 'मेरे अंगना में आया चाँद',
                'category' => 'Bhajans Dedicated to Gyanmati Mataji',
                'singer' => 'JainbhajanbyChandanamatimataji (Channel)',
                'lyricist' => 'Traditional / Chandnamati Sangh Attribution (Channel)',
                'dedicated_to' => 'Pujya Ganini Pramukh Shri 105 Gyanmati Mataji',
                'attribution' => 'JainbhajanbyChandanamatimataji (via Encyclopedia of Jainism)',
                'classification' => 'E',
                'description' => 'Devotional bhajan welcoming Pujya Ganini Gyanmati Mataji.',
            ],
            [
                'video_id' => 'rWfKZTDLrcE',
                'title' => 'Gyanmati Mata Ji Bhajan — Ik Avadh Ki Kanya Ne',
                'title_hi' => 'इक अवध की कन्या ने',
                'category' => 'Bhajans Dedicated to Gyanmati Mataji',
                'singer' => 'JainbhajanbyChandanamatimataji (Channel)',
                'lyricist' => 'Traditional / Chandnamati Sangh Attribution (Channel)',
                'dedicated_to' => 'Pujya Ganini Pramukh Shri 105 Gyanmati Mataji',
                'attribution' => 'JainbhajanbyChandanamatimataji (via Encyclopedia of Jainism)',
                'classification' => 'E',
                'description' => 'Biographical bhajan celebrating Gyanmati Mataji’s early life in Avadh (Tikaitnagar, Barabanki) and renunciation.',
            ],
        ];

        foreach ($bhajans as $idx => $item) {
            DevotionalVideo::updateOrCreate(
                ['video_id' => $item['video_id']],
                [
                    'title' => $item['title'],
                    'title_hi' => $item['title_hi'],
                    'youtube_url' => 'https://www.youtube.com/watch?v=' . $item['video_id'],
                    'source_url' => $sourcePage,
                    'source_type' => 'oembed',
                    'category' => $item['category'],
                    'performer' => $item['singer'],
                    'singer' => $item['singer'],
                    'lyricist' => $item['lyricist'],
                    'dedicated_to' => $item['dedicated_to'],
                    'language' => 'Hindi',
                    'attribution' => $item['attribution'],
                    'attribution_status' => 'verified',
                    'rights_status' => 'youtube_embed_permitted',
                    'classification' => $item['classification'],
                    'duration' => $item['duration'] ?? null,
                    'thumbnail_url' => YouTubeUrlParser::generateThumbnailUrl($item['video_id']),
                    'description' => $item['description'],
                    'is_featured' => ! empty($item['is_featured']) || $idx < 3,
                    'is_bhajan_of_the_day' => ! empty($item['is_bhajan_of_the_day']),
                    'is_homepage' => ! empty($item['is_homepage']),
                    'is_verified' => true,
                    'status' => 'published',
                    'display_order' => ! empty($item['is_bhajan_of_the_day']) ? 1 : 20 + $idx,
                    'published_at' => now(),
                ]
            );
        }
    }
}
