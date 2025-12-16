<?php

namespace App\Repositories;

use App\Models\Tenant;
class TenantRepository
{
   public function create(array $tenantDetails){
        return Tenant::create($tenantDetails);
   }
}
