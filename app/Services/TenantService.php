<?php

namespace App\Services;

use App\Repositories\TenantRepository;

class TenantService
{
    protected $tenantRepository;
    public function __construct(TenantRepository $tenantRepository)
    {
        $this->tenantRepository = $tenantRepository;
    }
   
    public function create(array $tenantDetails){
        return $this->tenantRepository->create($tenantDetails);
    }
    
}
