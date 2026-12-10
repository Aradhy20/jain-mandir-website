<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class BhajanAudio extends Model
{
    use HasFactory;

    protected $table = 'bhajan_audios';

    protected $fillable = [
        'title',
        'title_hi',
        'artist',
        'category',
        'audio_url',
        'cover_image_url',
        'duration',
        'lyrics',
        'lyrics_hi',
        'is_published',
        'sort_order',
    ];

    protected function casts(): array
    {
        return [
            'is_published' => 'boolean',
            'sort_order' => 'integer',
        ];
    }

    public function scopePublished($query)
    {
        return $query->where('is_published', true);
    }
}
