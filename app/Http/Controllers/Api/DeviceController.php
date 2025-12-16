<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\DeviceService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class DeviceController extends Controller
{
  protected $deviceService;

  public function __construct(DeviceService $deviceService)
  {
    $this->deviceService = $deviceService;
  }
    public function newDevice(Request $request){
        $validation = Validator::make($request->all(),[
          'tenant_id' => "required|string",
          'device_name' => "required|string",
          'imei'=>"required|string",
          'phone_number' => "required|string",
          'status' => "required|string",
        ]); 


      if($validation->fails()) {
            return response()->json(['errors' => $validation->errors()], 422);
      }


     return  $this->deviceService->create($request->all());

    }
}
