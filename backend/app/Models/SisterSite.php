<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SisterSite extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'name_hi',
        'slug',
        'location',
        'description',
        'description_hi',
        'image_url',
        'contact_phone',
        'map_url',
        'website_url',
        'sort_order',
        'is_published',
    ];

    protected function casts(): array
    {
        return [
            'sort_order' => 'integer',
            'is_published' => 'boolean',
        ];
    }

    public function scopePublished($query)
    {
        return $query->where('is_published', true);
    }
}
