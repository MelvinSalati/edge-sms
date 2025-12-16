<?php

namespace App\Http\Controllers\SuperAdmin;

use App\Http\Controllers\Controller;
use App\Models\Tenant;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Inertia\Inertia;

class TenantController extends Controller
{
    public function index(Request $request)
    {
        $query = Tenant::query();

        // Search functionality
        if ($request->has('search')) {
            $search = $request->get('search');
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('slug', 'like', "%{$search}%")
                  ->orWhere('plan', 'like', "%{$search}%");
            });
        }

        // Filter by status
        if ($request->has('status') && $request->get('status') !== 'all') {
            $query->where('status', $request->get('status'));
        }

        // Filter by plan
        if ($request->has('plan') && $request->get('plan') !== 'all') {
            $query->where('plan', $request->get('plan'));
        }

        // Paginate with sorting
        $tenants = $query->withCount(['messages', 'devices'])
            ->orderBy($request->get('sort', 'created_at'), $request->get('direction', 'desc'))
            ->paginate($request->get('perPage', 15))
            ->withQueryString();

        // Get stats for filters
        $stats = [
            'total' => Tenant::count(),
            'active' => Tenant::where('status', 'active')->count(),
            'suspended' => Tenant::where('status', 'suspended')->count(),
            'plans' => Tenant::select('plan')
                ->whereNotNull('plan')
                ->distinct()
                ->pluck('plan')
                ->toArray(),
        ];

        return Inertia::render('SuperAdmin/Tenants/Index', [
            'tenants' => $tenants,
            'filters' => $request->only(['search', 'status', 'plan', 'perPage', 'sort', 'direction']),
            'stats' => $stats,
        ]);
    }

    public function create()
    {
        $plans = ['Starter', 'Growth', 'Enterprise', 'Custom'];
        
        return Inertia::render('SuperAdmin/Tenants/Create', [
            'plans' => $plans,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:tenants,slug',
            'plan' => 'nullable|string|in:Starter,Growth,Enterprise,Custom',
            'status' => 'required|in:active,suspended',
            'admin_name' => 'required|string|max:255',
            'admin_email' => 'required|email|unique:users,email',
            'admin_password' => 'required|string|min:8',
        ]);

        // Create tenant
        $tenant = Tenant::create([
            'name' => $validated['name'],
            'slug' => $validated['slug'],
            'plan' => $validated['plan'],
            'status' => $validated['status'],
        ]);

        // Create admin user for tenant
        $user = User::create([
            'tenant_id' => $tenant->id,
            'name' => $validated['admin_name'],
            'email' => $validated['admin_email'],
            'password' => Hash::make($validated['admin_password']),
        ]);

        // Log the creation
        activity()
            ->performedOn($tenant)
            ->causedBy(auth()->user())
            ->log('created tenant');

        return redirect()
            ->route('superadmin.tenants.show', $tenant)
            ->with('success', 'Tenant created successfully!');
    }

    public function show(Tenant $tenant)
    {
        $tenant->loadCount(['messages', 'devices', 'webhooks', 'apiKeys']);
        
        // Get recent messages
        $recentMessages = $tenant->messages()
            ->with('channel')
            ->latest()
            ->take(10)
            ->get();
        
        // Get devices
        $devices = $tenant->devices()
            ->with('gatewayRoutes')
            ->get();
        
        // Get usage metrics for last 30 days
        $usage = $tenant->usageMetrics()
            ->where('period', '>=', now()->subDays(30))
            ->orderBy('period')
            ->get()
            ->groupBy('metric');

        return Inertia::render('SuperAdmin/Tenants/Show', [
            'tenant' => $tenant,
            'recentMessages' => $recentMessages,
            'devices' => $devices,
            'usage' => $usage,
        ]);
    }

    public function edit(Tenant $tenant)
    {
        $plans = ['Starter', 'Growth', 'Enterprise', 'Custom'];
        
        return Inertia::render('SuperAdmin/Tenants/Edit', [
            'tenant' => $tenant,
            'plans' => $plans,
        ]);
    }

    public function update(Request $request, Tenant $tenant)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:tenants,slug,' . $tenant->id,
            'plan' => 'nullable|string|in:Starter,Growth,Enterprise,Custom',
            'status' => 'required|in:active,suspended',
            'notes' => 'nullable|string',
        ]);

        $tenant->update($validated);

        // Log the update
        activity()
            ->performedOn($tenant)
            ->causedBy(auth()->user())
            ->log('updated tenant');

        return redirect()
            ->route('superadmin.tenants.show', $tenant)
            ->with('success', 'Tenant updated successfully!');
    }

    public function destroy(Tenant $tenant)
    {
        // Soft delete or archive instead of permanent delete
        $tenant->update(['status' => 'archived']);
        
        activity()
            ->performedOn($tenant)
            ->causedBy(auth()->user())
            ->log('archived tenant');

        return redirect()
            ->route('superadmin.tenants.index')
            ->with('success', 'Tenant archived successfully!');
    }

    public function suspend(Tenant $tenant)
    {
        $tenant->update(['status' => 'suspended']);
        
        activity()
            ->performedOn($tenant)
            ->causedBy(auth()->user())
            ->log('suspended tenant');

        return back()->with('success', 'Tenant suspended successfully!');
    }

    public function activate(Tenant $tenant)
    {
        $tenant->update(['status' => 'active']);
        
        activity()
            ->performedOn($tenant)
            ->causedBy(auth()->user())
            ->log('activated tenant');

        return back()->with('success', 'Tenant activated successfully!');
    }

    public function usage(Tenant $tenant)
    {
        // Get detailed usage statistics
        $usage = $tenant->usageMetrics()
            ->select('metric', DB::raw('SUM(count) as total'), 'period')
            ->groupBy('metric', 'period')
            ->orderBy('period', 'desc')
            ->get()
            ->groupBy('metric');

        // Get channel-wise message counts
        $channelUsage = $tenant->messages()
            ->join('channels', 'messages.channel_id', '=', 'channels.id')
            ->select('channels.key as channel', DB::raw('COUNT(*) as count'))
            ->groupBy('channels.key')
            ->get();

        // Get daily usage for the last 30 days
        $dailyUsage = $tenant->messages()
            ->select(
                DB::raw('DATE(created_at) as date'),
                DB::raw('COUNT(*) as message_count'),
                DB::raw('SUM(cost) as total_cost')
            )
            ->where('created_at', '>=', now()->subDays(30))
            ->groupBy(DB::raw('DATE(created_at)'))
            ->orderBy('date')
            ->get();

        return Inertia::render('SuperAdmin/Tenants/Usage', [
            'tenant' => $tenant,
            'usage' => $usage,
            'channelUsage' => $channelUsage,
            'dailyUsage' => $dailyUsage,
        ]);
    }
}