<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class Tenant extends Model
{
    use HasUuids;

    protected $fillable = [
        'name',
        'slug',
        'status',
        'plan',
    ];

    /* ===================== Relationships ===================== */

    public function users()
    {
        return $this->hasMany(User::class);
    }

    public function messages()
    {
        return $this->hasMany(Message::class);
    }

    public function devices()
    {
        return $this->hasMany(Device::class);
    }

    public function gatewayRoutes()
    {
        return $this->hasMany(GatewayRoute::class);
    }

    public function webhooks()
    {
        return $this->hasMany(Webhook::class);
    }

    public function apiKeys()
    {
        return $this->hasMany(ApiKey::class);
    }

    public function usageMetrics()
    {
        return $this->hasMany(UsageMetric::class);
    }

    public function auditLogs()
    {
        return $this->hasMany(AuditLog::class);
    }

    // Add this missing relationship
    public function senderIds()
    {
        return $this->hasMany(SenderId::class);
    }

    // Optionally, add a relationship for SMS balance
    public function smsBalance()
    {
        return $this->hasOne(SmsBalance::class);
    }
}