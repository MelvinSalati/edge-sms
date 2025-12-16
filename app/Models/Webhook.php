<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Webhook extends Model
{
    protected $fillable = [
        'tenant_id',
        'event',
        'url',
        'secret',
        'active',
    ];

    public function tenant()
    {
        return $this->belongsTo(Tenant::class);
    }
}
