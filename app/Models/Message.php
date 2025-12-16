<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class Message extends Model
{
    use HasUuids;

    protected $fillable = [
        'tenant_id',
        'channel_id',
        'direction',
        'from',
        'to',
        'body',
        'status',
        'provider',
        'cost',
        'metadata',
    ];

    protected $casts = [
        'metadata' => 'array',
        'cost' => 'decimal:4',
    ];

    /* ===================== Relationships ===================== */

    public function tenant()
    {
        return $this->belongsTo(Tenant::class);
    }

    public function channel()
    {
        return $this->belongsTo(Channel::class);
    }

    public function statuses()
    {
        return $this->hasMany(MessageStatus::class);
    }

    /* ===================== Helpers ===================== */

    public function markStatus(string $status, array $payload = [])
    {
        $this->update(['status' => $status]);

        return $this->statuses()->create([
            'status' => $status,
            'payload' => $payload,
        ]);
    }
}
