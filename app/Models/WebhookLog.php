<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class WebhookLog extends Model
{
    protected $fillable = [
        'tenant_id',
        'event',
        'url',
        'response_code',
        'response_body',
    ];

    public function tenant()
    {
        return $this->belongsTo(Tenant::class);
    }
}
