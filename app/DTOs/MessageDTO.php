<?php

namespace App\DTOs;

class MessageDTO
{
    public function __construct(
        public string $from,
        public string $to,
        public string $body,
        public string $channel, // sms, whatsapp, telegram
        public array $metadata = []
    ) {}
}
