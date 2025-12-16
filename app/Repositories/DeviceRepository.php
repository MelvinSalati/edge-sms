<?php

namespace App\Repositories;

use App\Models\Device;

class DeviceRepository
{
    /**
     * Create a new class instance.
     */
    
    public function create(array $deviceDetails){
        return Device::create($deviceDetails);
    }
}
