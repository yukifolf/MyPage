<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Projects extends Model
{
    protected $fillable = [
        'title',
        'subtitle',
        'description',
        'highlights',
        'tech',
        'github',
        'color',
    ];

    protected $casts = [
        'highlights' => 'array',
        'tech' => 'array',
    ];
}
