<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\ChannelService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ChannelController extends Controller
{
    protected $channelService;

    public function __construct(ChannelService $channelService)
    {
        $this->channelService = $channelService;
    }

    public function addChannel(Request $request){

        $validation  = Validator::make($request->all(),
        [
            'name'   => 'required|string',
            'key'    => 'required|string',
            'active' => 'required|string'
        ]); 

        if($validation->fails()){
            return response()->json(['errors' => $validation->errors()], 422);
        }

        // Create Channel
        $this->channelService->create($request->all());

    }
}
