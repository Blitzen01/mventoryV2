<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class UserDetail extends Model
{
    use SoftDeletes; // ✅ IMPORTANT

    protected $fillable = [
        'user_id',
        'role_id',
        'username',
        'first_name',
        'last_name',
        'phone',
        'address',
        'role',
        'status',
        'profile_image',
        'is_active',
        'is_login',
        'last_login',
        'last_activity',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}