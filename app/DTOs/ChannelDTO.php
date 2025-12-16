<?php

namespace App\DTOs;

class ChannelDTO
{
    /**
     * Create a new class instance.
     */

    public function __construct(
        public string $key,
        public string $name,
        public string $active
    ){}
}
