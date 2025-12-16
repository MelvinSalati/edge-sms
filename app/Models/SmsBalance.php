<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SmsBalance extends Model
{
    protected $fillable = [
        'tenant_id',
        'balance',
        'total_used',
        'last_topup_at',
        'last_updated_at',
    ];

    protected $casts = [
        'last_topup_at' => 'datetime',
        'last_updated_at' => 'datetime',
    ];

    /**
     * Get the tenant that owns the SMS balance.
     */
    public function tenant(): BelongsTo
    {
        return $this->belongsTo(Tenant::class);
    }
}