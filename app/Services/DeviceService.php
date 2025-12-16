<?php

namespace App\Services;

use App\Repositories\DeviceRepository;

class DeviceService
{
    /**
     * Create a new class instance.
     */
    protected $deviceRepository;

    public function __construct(DeviceRepository $deviceRepository){
        return $this->deviceRepository = $deviceRepository;
    } 
    public function create(array $deviceDetails){
        return $this->deviceRepository->create($deviceDetails);
    }
}
