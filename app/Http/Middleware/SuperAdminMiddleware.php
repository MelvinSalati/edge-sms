<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class SuperAdminMiddleware
{
    public function handle(Request $request, Closure $next): Response
    {
        if (!Auth::check() || Auth::user()->tenant_id) {
            // If not a super admin, redirect to tenant dashboard or home
            return redirect()->route('tenant.dashboard');
        }

        return $next($request);
    }
}