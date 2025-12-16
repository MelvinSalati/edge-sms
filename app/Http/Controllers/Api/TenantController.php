<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use App\Services\TenantService;

class TenantController extends Controller
{
    protected $tenantService;
    public function __construct(TenantService $tenantService)
    {
        $this->tenantService = $tenantService;
    }
    public function addTenant(Request $request){
      
        $validation = Validator::make($request->all(),
        [
            'slug'   => 'required|string',
            'name'   => 'required|string',
            'plan'   => 'required|string',
            'status' => 'required|string'
        ]); 

        if($validation->fails()){
            return response()->json(['errors' => $validation->errors()], 422);
        }

        // Create Tenant

        $this->tenantService->create($request->all());
    }
}
