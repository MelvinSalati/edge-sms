<?php

namespace App\DTOs;

class TenantDTO
{
    /**
     * Create a new class instance.
     */
    public function __construct(
        public string $slug,
        public string $name,
        public string $plan,
        public string $status
    ){}
}
