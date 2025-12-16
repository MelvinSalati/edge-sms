<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class TenantMiddleware
{
    public function handle(Request $request, Closure $next): Response
    {
        if (!Auth::check() || !Auth::user()->tenant_id) {
            // If not a tenant (i.e., super admin), redirect to super admin dashboard
            return redirect()->route('superadmin.dashboard');
        }

        return $next($request);
    }
}