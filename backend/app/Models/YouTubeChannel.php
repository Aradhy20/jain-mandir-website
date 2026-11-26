<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class YouTubeChannel extends Model
{
    use HasFactory;

    protected $table = 'youtube_channels';

    protected $fillable = [
        'channel_key',
        'channel_url',
        'channel_id',
        'display_name',
        'description',
        'latest_uploads_enabled',
        'require_manual_approval',
        'default_category',
        'featured_video_ids',
        'cached_feed',
        'last_refreshed_at',
        'last_refresh_status',
    ];

    protected function casts(): array
    {
        return [
            'latest_uploads_enabled' => 'boolean',
            'require_manual_approval' => 'boolean',
            'featured_video_ids' => 'array',
            'cached_feed' => 'array',
            'last_refreshed_at' => 'datetime',
        ];
    }
}
