<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class GatewayRoute extends Model
{
    protected $fillable = [
        'tenant_id',
        'device_id',
        'priority',
        'active',
    ];

    public function tenant()
    {
        return $this->belongsTo(Tenant::class);
    }

    public function device()
    {
        return $this->belongsTo(Device::class);
    }
}
