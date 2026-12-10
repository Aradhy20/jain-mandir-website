<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class JambudweepLandmark extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'hindi_name',
        'slug',
        'short_description',
        'short_description_hi',
        'full_description',
        'full_description_hi',
        'architectural_significance',
        'cosmology_reference',
        'image_url',
        'is_featured',
        'tour_enabled',
        'tour_zone',
        'map_x',
        'map_y',
        'panorama_url',
        'is_360_verified',
        'gallery_images',
        'video_id',
        'source_attribution',
        'verified_notes',
        'display_order',
        'temple_number',
    ];

    protected function casts(): array
    {
        return [
            'is_featured' => 'boolean',
            'tour_enabled' => 'boolean',
            'is_360_verified' => 'boolean',
            'map_x' => 'float',
            'map_y' => 'float',
            'gallery_images' => 'array',
            'display_order' => 'integer',
            'temple_number' => 'integer',
        ];
    }
}
