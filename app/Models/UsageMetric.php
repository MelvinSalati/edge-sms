<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class UsageMetric extends Model
{
    protected $fillable = [
        'tenant_id',
        'metric',
        'count',
        'period',
    ];

    protected $casts = [
        'period' => 'date',
    ];

    public function tenant()
    {
        return $this->belongsTo(Tenant::class);
    }
}
