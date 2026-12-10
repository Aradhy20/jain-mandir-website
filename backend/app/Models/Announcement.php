<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Announcement extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'title_hi',
        'description',
        'message_hi',
        'programme_name',
        'location',
        'image_url',
        'priority',
        'category',
        'link_url',
        'live_url',
        'is_live',
        'display_ticker',
        'display_card',
        'display_popup',
        'popup_frequency_hours',
        'target_pages',
        'campaign_key',
        'link_text',
        'is_featured',
        'status',
        'start_date',
        'end_date',
        'display_order',
    ];

    protected function casts(): array
    {
        return [
            'is_featured' => 'boolean',
            'is_live' => 'boolean',
            'display_ticker' => 'boolean',
            'display_card' => 'boolean',
            'display_popup' => 'boolean',
            'popup_frequency_hours' => 'integer',
            'target_pages' => 'array',
            'start_date' => 'date',
            'end_date' => 'date',
            'display_order' => 'integer',
        ];
    }

    public function scopePublished($query)
    {
        return $query->where('status', 'published');
    }
}
