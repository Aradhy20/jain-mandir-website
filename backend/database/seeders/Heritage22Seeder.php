<?php

namespace Database\Seeders;

use App\Models\JambudweepLandmark;
use Illuminate\Database\Seeder;

class Heritage22Seeder extends Seeder
{
    public function run(): void
    {
        $jsonPath = base_path('../src/data/heritage22Data.json');
        if (! is_file($jsonPath)) {
            $jsonPath = base_path('../public_html/heritage22Data.json');
        }
        if (! is_file($jsonPath)) {
            return;
        }

        $items = json_decode(file_get_contents($jsonPath), true);
        if (! is_array($items)) {
            return;
        }

        foreach ($items as $item) {
            JambudweepLandmark::updateOrCreate(
                ['slug' => $item['slug']],
                [
                    'name' => $item['name_en'],
                    'hindi_name' => $item['name_hi'] ?? null,
                    'category' => $item['category'] ?? 'campus',
                    'short_description' => $item['description_en'],
                    'short_description_hi' => $item['description_hi'] ?? null,
                    'image_url' => $item['image'] ?? null,
                    'image_alt_en' => $item['image_alt_en'] ?? null,
                    'image_alt_hi' => $item['image_alt_hi'] ?? null,
                    'image_credit' => $item['image_credit'] ?? null,
                    'location' => $item['location'] ?? 'Hastinapur, Uttar Pradesh',
                    'display_order' => $item['display_order'] ?? 0,
                    'temple_number' => $item['display_order'] ?? null,
                    'status' => $item['status'] ?? 'pending',
                    'is_featured' => true,
                    'tour_enabled' => ($item['category'] ?? 'campus') === 'campus',
                ]
            );
        }
    }
}
