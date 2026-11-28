<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class DevotionalVideo extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'title_hi',
        'youtube_url',
        'source_url',
        'source_type',
        'video_id',
        'description',
        'category',
        'performer',
        'singer',
        'lyricist',
        'composer',
        'dedicated_to',
        'language',
        'attribution',
        'attribution_status',
        'rights_status',
        'classification',
        'channel_id',
        'thumbnail_url',
        'duration',
        'is_featured',
        'is_bhajan_of_the_day',
        'is_homepage',
        'is_verified',
        'status',
        'display_order',
        'published_at',
    ];

    protected function casts(): array
    {
        return [
            'is_featured' => 'boolean',
            'is_bhajan_of_the_day' => 'boolean',
            'is_homepage' => 'boolean',
            'is_verified' => 'boolean',
            'display_order' => 'integer',
            'published_at' => 'datetime',
        ];
    }

    /**
     * Scope for verified videos.
     */
    public function scopeVerified($query)
    {
        return $query->where('is_verified', true);
    }

    /**
     * Scope for published videos.
     */
    public function scopePublished($query)
    {
        return $query->where('status', 'published')->where('is_verified', true);
    }

    /**
     * Scope for homepage videos.
     */
    public function scopeHomepage($query)
    {
        return $query->where('is_homepage', true)
                     ->where('status', 'published')
                     ->where('is_verified', true);
    }
}
