<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ApiKey extends Model
{
    protected $fillable = [
        'tenant_id',
        'name',
        'key',
        'active',
    ];

    protected $hidden = ['key'];

    public function tenant()
    {
        return $this->belongsTo(Tenant::class);
    }
}
