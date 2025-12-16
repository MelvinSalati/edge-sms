<?php

namespace App\DTOs;

class DeviceDTO
{
    /**
     * Create a new class instance.
     */
    public function __construct(
        public string $tenant_id,
        public string $device_number,
        public string $imei,
        public string $phone_number,
        public string $status,
        public string $last_seen_at,
        public string $capabilities
    )
    {
        //
    }
}
