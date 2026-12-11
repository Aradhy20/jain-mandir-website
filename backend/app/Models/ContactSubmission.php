<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ContactSubmission extends Model
{
    protected $fillable = [
        'name',
        'email',
        'phone',
        'visitors_count',
        'visit_date',
        'visit_purpose',
        'message',
        'status',
        'admin_notes',
    ];
}
