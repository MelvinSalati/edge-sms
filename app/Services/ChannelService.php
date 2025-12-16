<?php

namespace App\Services;

use App\Repositories\ChannelRepository;

class ChannelService
{
    protected $channelRepository;
    /**
     * Create a new class instance.
     */
    public function __construct(ChannelRepository $channelRepository)
    {
        $this->channelRepository  =  $channelRepository;
    }

    public function create(array $channelDetails){
       return $this->channelRepository->newChannel($channelDetails);
    }
}
