<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class Device extends Model
{
    use HasUuids;

    protected $fillable = [
        'tenant_id',
        'device_name',
        'imei',
        'phone_number',
        'status',
        'last_seen_at',
        'capabilities',
    ];

    protected $casts = [
        'capabilities' => 'array',
        'last_seen_at' => 'datetime',
    ];

    public function tenant()
    {
        return $this->belongsTo(Tenant::class);
    }

    public function gatewayRoutes()
    {
        return $this->hasMany(GatewayRoute::class);
    }
}
