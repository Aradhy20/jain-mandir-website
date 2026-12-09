<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Event extends Model
{
    protected $fillable = [
        'title',
        'description',
        'event_date',
        'end_date',
        'location',
        'image_url',
        'live_url',
        'is_popup',
    ];

    protected $casts = [
        'is_popup' => 'boolean',
    ];
}
