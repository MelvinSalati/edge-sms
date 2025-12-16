<?php

namespace App\Repositories;

use App\Models\Channel;

class ChannelRepository
{
    /**
     * Create a new class instance.
     */
    
    public function __construct()
    {
        
    }

    public function newChannel(array $channelDetails){
        return Channel::create($channelDetails);
    }
}
