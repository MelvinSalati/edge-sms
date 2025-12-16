<?php

namespace App\Channels;

use App\DTOs\MessageDTO;

interface ChannelInterface
{
    /**
     * Send a message.
     *
     * @param MessageDTO $message
     * @return array ['success' => true/false, 'provider_id' => string|null, 'error' => string|null]
     */
    public function send(MessageDTO $message): array;
}
