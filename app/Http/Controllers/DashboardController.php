<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\Tenant;
use App\Models\Message;
use App\Models\Device;
use App\Models\UsageMetric;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    public function superadmin()
    {
        // Get statistics
        $stats = [
            'total_tenants' => Tenant::count(),
            'active_tenants' => Tenant::where('status', 'active')->count(),
            'suspended_tenants' => Tenant::where('status', 'suspended')->count(),
            'total_devices' => Device::count(),
            'active_devices' => Device::where('status', 'online')->count(),
            'messages_today' => Message::whereDate('created_at', today())->count(),
            'messages_month' => Message::whereMonth('created_at', now()->month)->count(),
            'revenue_today' => Message::whereDate('created_at', today())->sum('cost') ?? 0,
            'revenue_month' => Message::whereMonth('created_at', now()->month)->sum('cost') ?? 0,
        ];

        // Get recent tenants
        $recentTenants = Tenant::withCount(['messages' => function ($query) {
            $query->whereDate('created_at', today());
        }])
        ->latest()
        ->take(5)
        ->get()
        ->map(function ($tenant) {
            return [
                'id' => $tenant->id,
                'name' => $tenant->name,
                'slug' => $tenant->slug,
                'status' => $tenant->status,
                'plan' => $tenant->plan,
                'messages_today' => $tenant->messages_count,
                'created_at' => $tenant->created_at->format('M d, Y'),
            ];
        });

        // Get recent messages
        $recentMessages = Message::with(['tenant:id,name', 'channel:id,key'])
            ->latest()
            ->take(10)
            ->get()
            ->map(function ($message) {
                return [
                    'id' => $message->id,
                    'body' => strlen($message->body) > 50 ? substr($message->body, 0, 50) . '...' : $message->body,
                    'from' => $message->from,
                    'to' => $message->to,
                    'status' => $message->status,
                    'channel' => $message->channel->key,
                    'cost' => $message->cost ? number_format($message->cost, 4) : '0.0000',
                    'tenant_name' => $message->tenant->name,
                    'created_at' => $message->created_at->format('H:i'),
                ];
            });

        // Get system health
        $systemHealth = [
            'api_status' => $this->checkApiStatus(),
            'database_status' => $this->checkDatabaseStatus(),
            'queue_status' => $this->checkQueueStatus(),
            'storage_status' => $this->checkStorageStatus(),
        ];

        return Inertia::render('SuperAdmin/Dashboard', [
            'stats' => $stats,
            'recentTenants' => $recentTenants,
            'recentMessages' => $recentMessages,
            'systemHealth' => $systemHealth,
        ]);
    }

    private function checkApiStatus()
    {
        // Simulate API status check
        return [
            'status' => 'operational',
            'response_time' => rand(50, 150),
            'last_check' => now()->subMinutes(rand(1, 5)),
        ];
    }

    private function checkDatabaseStatus()
    {
        try {
            DB::connection()->getPdo();
            return [
                'status' => 'connected',
                'connections' => rand(5, 20),
                'size' => '2.4 GB',
            ];
        } catch (\Exception $e) {
            return [
                'status' => 'disconnected',
                'error' => $e->getMessage(),
            ];
        }
    }

    private function checkQueueStatus()
    {
        // Simulate queue status
        return [
            'status' => 'running',
            'jobs_pending' => rand(0, 10),
            'jobs_failed' => rand(0, 2),
        ];
    }

    private function checkStorageStatus()
    {
        $total = disk_total_space('/');
        $free = disk_free_space('/');
        $used = $total - $free;
        
        return [
            'status' => $used / $total < 0.9 ? 'healthy' : 'warning',
            'used' => round($used / (1024 * 1024 * 1024), 2) . ' GB',
            'free' => round($free / (1024 * 1024 * 1024), 2) . ' GB',
            'percentage' => round(($used / $total) * 100, 1),
        ];
    }
}