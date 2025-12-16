<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\SuperAdmin\TenantController as SuperAdminTenantController;
use App\Http\Controllers\SuperAdmin\DeviceController as SuperAdminDeviceController;
use App\Http\Controllers\SuperAdmin\MessageController as SuperAdminMessageController;
use App\Http\Controllers\SuperAdmin\AnalyticsController;
use App\Http\Controllers\SuperAdmin\BillingController as SuperAdminBillingController;
use App\Http\Controllers\SuperAdmin\SettingsController;

use App\Http\Controllers\Tenant\MessageController as TenantMessageController;
use App\Http\Controllers\Tenant\ContactController;
use App\Http\Controllers\Tenant\TemplateController;
use App\Http\Controllers\Tenant\DeviceController as TenantDeviceController;
use App\Http\Controllers\Tenant\WebhookController;
use App\Http\Controllers\Tenant\ApiKeyController;
use App\Http\Controllers\Tenant\BillingController as TenantBillingController;
use App\Http\Controllers\Tenant\SettingsController as TenantSettingsController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
*/

Route::get('/', function () {
    return redirect('/login');
});

// Authentication routes (already included by Laravel Breeze)
require __DIR__.'/auth.php';

// Default dashboard redirect based on user role
Route::get('/dashboard', function () {
    $user = auth()->user();
    
    if (!$user->tenant_id) {
        return redirect()->route('superadmin.dashboard');
    }
    
    return redirect()->route('tenant.dashboard');
})->middleware('auth')->name('dashboard');

/*
|--------------------------------------------------------------------------
| SUPER ADMIN ROUTES
|--------------------------------------------------------------------------
*/
Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});
Route::middleware(['auth', 'superadmin'])->prefix('superadmin')->name('superadmin.')->group(function () {
    
    // Dashboard
    Route::get('/dashboard', [DashboardController::class, 'superadmin'])->name('dashboard');
    
    // Tenant Management
    Route::prefix('tenants')->name('tenants.')->group(function () {
        Route::get('/', [SuperAdminTenantController::class, 'index'])->name('index');
        Route::get('/create', [SuperAdminTenantController::class, 'create'])->name('create'); // FIXED: Changed 'csreate' to 'create'
        Route::post('/', [SuperAdminTenantController::class, 'store'])->name('store');
        Route::get('/{tenant}', [SuperAdminTenantController::class, 'show'])->name('show');
        Route::get('/{tenant}/edit', [SuperAdminTenantController::class, 'edit'])->name('edit');
        Route::put('/{tenant}', [SuperAdminTenantController::class, 'update'])->name('update');
        Route::delete('/{tenant}', [SuperAdminTenantController::class, 'destroy'])->name('destroy');
        Route::post('/{tenant}/suspend', [SuperAdminTenantController::class, 'suspend'])->name('suspend');
        Route::post('/{tenant}/activate', [SuperAdminTenantController::class, 'activate'])->name('activate');
        Route::get('/{tenant}/usage', [SuperAdminTenantController::class, 'usage'])->name('usage');
    });
    
    // Device Management (Global devices)
    Route::prefix('devices')->name('devices.')->group(function () {
        Route::get('/', [SuperAdminDeviceController::class, 'index'])->name('index');
        Route::get('/create', [SuperAdminDeviceController::class, 'create'])->name('create');
        Route::post('/', [SuperAdminDeviceController::class, 'store'])->name('store');
        Route::get('/{device}', [SuperAdminDeviceController::class, 'show'])->name('show');
        Route::get('/{device}/edit', [SuperAdminDeviceController::class, 'edit'])->name('edit');
        Route::put('/{device}', [SuperAdminDeviceController::class, 'update'])->name('update');
        Route::delete('/{device}', [SuperAdminDeviceController::class, 'destroy'])->name('destroy');
        Route::post('/{device}/assign', [SuperAdminDeviceController::class, 'assign'])->name('assign');
        Route::post('/{device}/unassign', [SuperAdminDeviceController::class, 'unassign'])->name('unassign');
        Route::get('/{device}/logs', [SuperAdminDeviceController::class, 'logs'])->name('logs');
    });
    
    // Message Management (View all messages)
    Route::prefix('messages')->name('messages.')->group(function () {
        Route::get('/', [SuperAdminMessageController::class, 'index'])->name('index');
        Route::get('/create', [SuperAdminMessageController::class, 'create'])->name('create');
        Route::post('/', [SuperAdminMessageController::class, 'store'])->name('store');
        Route::get('/{message}', [SuperAdminMessageController::class, 'show'])->name('show');
        Route::delete('/{message}', [SuperAdminMessageController::class, 'destroy'])->name('destroy');
        Route::get('/export', [SuperAdminMessageController::class, 'export'])->name('export');
        Route::get('/analytics', [SuperAdminMessageController::class, 'analytics'])->name('analytics');
    });
    
    // Analytics
    Route::prefix('analytics')->name('analytics.')->group(function () {
        Route::get('/', [AnalyticsController::class, 'index'])->name('index');
        Route::get('/usage', [AnalyticsController::class, 'usage'])->name('usage');
        Route::get('/revenue', [AnalyticsController::class, 'revenue'])->name('revenue');
        Route::get('/system', [AnalyticsController::class, 'system'])->name('system');
        Route::get('/export', [AnalyticsController::class, 'export'])->name('export');
    });
    
    // Billing & Payments
    Route::prefix('billing')->name('billing.')->group(function () {
        Route::get('/', [SuperAdminBillingController::class, 'index'])->name('index');
        Route::get('/invoices', [SuperAdminBillingController::class, 'invoices'])->name('invoices');
        Route::get('/invoices/{invoice}', [SuperAdminBillingController::class, 'showInvoice'])->name('invoices.show');
        Route::get('/transactions', [SuperAdminBillingController::class, 'transactions'])->name('transactions');
        Route::get('/plans', [SuperAdminBillingController::class, 'plans'])->name('plans');
        Route::post('/plans/{plan}/update', [SuperAdminBillingController::class, 'updatePlan'])->name('plans.update');
        Route::get('/credits', [SuperAdminBillingController::class, 'credits'])->name('credits');
        Route::post('/credits/add', [SuperAdminBillingController::class, 'addCredits'])->name('credits.add');
    });
    
    // System Settings
    Route::prefix('settings')->name('settings.')->group(function () {
        Route::get('/', [SettingsController::class, 'index'])->name('index');
        Route::put('/', [SettingsController::class, 'update'])->name('update');
        Route::get('/channels', [SettingsController::class, 'channels'])->name('channels');
        Route::post('/channels', [SettingsController::class, 'updateChannels'])->name('channels.update');
        Route::get('/gateways', [SettingsController::class, 'gateways'])->name('gateways');
        Route::get('/api', [SettingsController::class, 'api'])->name('api');
        Route::get('/security', [SettingsController::class, 'security'])->name('security');
        Route::get('/logs', [SettingsController::class, 'logs'])->name('logs');
    });
    
    // Webhooks (Global)
    Route::prefix('webhooks')->name('webhooks.')->group(function () {
        Route::get('/', [\App\Http\Controllers\SuperAdmin\WebhookController::class, 'index'])->name('index');
        Route::get('/create', [\App\Http\Controllers\SuperAdmin\WebhookController::class, 'create'])->name('create');
        Route::post('/', [\App\Http\Controllers\SuperAdmin\WebhookController::class, 'store'])->name('store');
        Route::get('/{webhook}', [\App\Http\Controllers\SuperAdmin\WebhookController::class, 'show'])->name('show');
        Route::get('/{webhook}/edit', [\App\Http\Controllers\SuperAdmin\WebhookController::class, 'edit'])->name('edit');
        Route::put('/{webhook}', [\App\Http\Controllers\SuperAdmin\WebhookController::class, 'update'])->name('update');
        Route::delete('/{webhook}', [\App\Http\Controllers\SuperAdmin\WebhookController::class, 'destroy'])->name('destroy');
        Route::get('/logs', [\App\Http\Controllers\SuperAdmin\WebhookController::class, 'logs'])->name('logs');
    });
});

/*
|--------------------------------------------------------------------------
| TENANT ROUTES
|--------------------------------------------------------------------------
*/
Route::middleware(['auth', 'tenant'])->prefix('tenant')->name('tenant.')->group(function () {
    
    // Dashboard
    Route::get('/dashboard', [DashboardController::class, 'tenant'])->name('dashboard');
    
    // Message Management
    Route::prefix('messages')->name('messages.')->group(function () {
        Route::get('/', [TenantMessageController::class, 'index'])->name('index');
        Route::get('/create', [TenantMessageController::class, 'create'])->name('create');
        Route::post('/', [TenantMessageController::class, 'store'])->name('store');
        Route::get('/{message}', [TenantMessageController::class, 'show'])->name('show');
        Route::delete('/{message}', [TenantMessageController::class, 'destroy'])->name('destroy');
        Route::post('/{message}/resend', [TenantMessageController::class, 'resend'])->name('resend');
        Route::get('/export', [TenantMessageController::class, 'export'])->name('export');
        Route::get('/bulk', [TenantMessageController::class, 'bulk'])->name('bulk.create');
        Route::post('/bulk', [TenantMessageController::class, 'bulkStore'])->name('bulk.store');
        Route::get('/scheduled', [TenantMessageController::class, 'scheduled'])->name('scheduled');
        Route::post('/schedule', [TenantMessageController::class, 'schedule'])->name('schedule');
        Route::delete('/scheduled/{scheduledMessage}', [TenantMessageController::class, 'cancelSchedule'])->name('schedule.cancel');
    });
    
    // Contact Management
    Route::prefix('contacts')->name('contacts.')->group(function () {
        Route::get('/', [ContactController::class, 'index'])->name('index');
        Route::get('/create', [ContactController::class, 'create'])->name('create');
        Route::post('/', [ContactController::class, 'store'])->name('store');
        Route::get('/{contact}', [ContactController::class, 'show'])->name('show');
        Route::get('/{contact}/edit', [ContactController::class, 'edit'])->name('edit');
        Route::put('/{contact}', [ContactController::class, 'update'])->name('update');
        Route::delete('/{contact}', [ContactController::class, 'destroy'])->name('destroy');
        Route::post('/import', [ContactController::class, 'import'])->name('import');
        Route::get('/export', [ContactController::class, 'export'])->name('export');
        Route::post('/groups', [ContactController::class, 'createGroup'])->name('groups.store');
        Route::delete('/groups/{group}', [ContactController::class, 'destroyGroup'])->name('groups.destroy');
    });
    
    // Message Templates
    Route::prefix('templates')->name('templates.')->group(function () {
        Route::get('/', [TemplateController::class, 'index'])->name('index');
        Route::get('/create', [TemplateController::class, 'create'])->name('create');
        Route::post('/', [TemplateController::class, 'store'])->name('store');
        Route::get('/{template}', [TemplateController::class, 'show'])->name('show');
        Route::get('/{template}/edit', [TemplateController::class, 'edit'])->name('edit');
        Route::put('/{template}', [TemplateController::class, 'update'])->name('update');
        Route::delete('/{template}', [TemplateController::class, 'destroy'])->name('destroy');
    });
    
    // Device Management (Tenant's devices)
    Route::prefix('devices')->name('devices.')->group(function () {
        Route::get('/', [TenantDeviceController::class, 'index'])->name('index');
        Route::get('/create', [TenantDeviceController::class, 'create'])->name('create');
        Route::post('/', [TenantDeviceController::class, 'store'])->name('store');
        Route::get('/{device}', [TenantDeviceController::class, 'show'])->name('show');
        Route::get('/{device}/edit', [TenantDeviceController::class, 'edit'])->name('edit');
        Route::put('/{device}', [TenantDeviceController::class, 'update'])->name('update');
        Route::delete('/{device}', [TenantDeviceController::class, 'destroy'])->name('destroy');
        Route::post('/{device}/test', [TenantDeviceController::class, 'test'])->name('test');
        Route::get('/{device}/logs', [TenantDeviceController::class, 'logs'])->name('logs');
    });
    
    // Webhook Management
    Route::prefix('webhooks')->name('webhooks.')->group(function () {
        Route::get('/', [WebhookController::class, 'index'])->name('index');
        Route::get('/create', [WebhookController::class, 'create'])->name('create');
        Route::post('/', [WebhookController::class, 'store'])->name('store');
        Route::get('/{webhook}', [WebhookController::class, 'show'])->name('show');
        Route::get('/{webhook}/edit', [WebhookController::class, 'edit'])->name('edit');
        Route::put('/{webhook}', [WebhookController::class, 'update'])->name('update');
        Route::delete('/{webhook}', [WebhookController::class, 'destroy'])->name('destroy');
        Route::post('/{webhook}/test', [WebhookController::class, 'test'])->name('test');
        Route::get('/logs', [WebhookController::class, 'logs'])->name('logs');
    });
    
    // API Key Management
    Route::prefix('api-keys')->name('api-keys.')->group(function () {
        Route::get('/', [ApiKeyController::class, 'index'])->name('index');
        Route::get('/create', [ApiKeyController::class, 'create'])->name('create');
        Route::post('/', [ApiKeyController::class, 'store'])->name('store');
        Route::delete('/{apiKey}', [ApiKeyController::class, 'destroy'])->name('destroy');
        Route::post('/{apiKey}/regenerate', [ApiKeyController::class, 'regenerate'])->name('regenerate');
        Route::post('/{apiKey}/toggle', [ApiKeyController::class, 'toggle'])->name('toggle');
    });
    
    // Billing & Usage
    Route::prefix('billing')->name('billing.')->group(function () {
        Route::get('/', [TenantBillingController::class, 'index'])->name('index');
        Route::get('/usage', [TenantBillingController::class, 'usage'])->name('usage');
        Route::get('/invoices', [TenantBillingController::class, 'invoices'])->name('invoices');
        Route::get('/invoices/{invoice}', [TenantBillingController::class, 'showInvoice'])->name('invoices.show');
        Route::get('/plans', [TenantBillingController::class, 'plans'])->name('plans');
        Route::post('/plans/upgrade', [TenantBillingController::class, 'upgrade'])->name('plans.upgrade');
        Route::post('/plans/downgrade', [TenantBillingController::class, 'downgrade'])->name('plans.downgrade');
        Route::get('/credits', [TenantBillingController::class, 'credits'])->name('credits');
        Route::post('/credits/add', [TenantBillingController::class, 'addCredits'])->name('credits.add');
        Route::get('/payment-methods', [TenantBillingController::class, 'paymentMethods'])->name('payment-methods');
        Route::post('/payment-methods', [TenantBillingController::class, 'storePaymentMethod'])->name('payment-methods.store');
        Route::delete('/payment-methods/{paymentMethod}', [TenantBillingController::class, 'destroyPaymentMethod'])->name('payment-methods.destroy');
    });
    
    // Settings
    Route::prefix('settings')->name('settings.')->group(function () {
        Route::get('/', [TenantSettingsController::class, 'index'])->name('index');
        Route::put('/', [TenantSettingsController::class, 'update'])->name('update');
        Route::get('/profile', [TenantSettingsController::class, 'profile'])->name('profile');
        Route::put('/profile', [TenantSettingsController::class, 'updateProfile'])->name('profile.update');
        Route::get('/team', [TenantSettingsController::class, 'team'])->name('team');
        Route::post('/team', [TenantSettingsController::class, 'addTeamMember'])->name('team.add');
        Route::delete('/team/{user}', [TenantSettingsController::class, 'removeTeamMember'])->name('team.remove');
        Route::get('/notifications', [TenantSettingsController::class, 'notifications'])->name('notifications');
        Route::put('/notifications', [TenantSettingsController::class, 'updateNotifications'])->name('notifications.update');
        Route::get('/security', [TenantSettingsController::class, 'security'])->name('security');
        Route::put('/security', [TenantSettingsController::class, 'updateSecurity'])->name('security.update');
        Route::get('/integrations', [TenantSettingsController::class, 'integrations'])->name('integrations');
    });
});

/*
|--------------------------------------------------------------------------
| PUBLIC ROUTES (Webhook endpoints, status pages, etc.)
|--------------------------------------------------------------------------
*/
Route::prefix('webhook')->group(function () {
    // Public webhook endpoints for receiving messages
    Route::post('/inbound/{tenantSlug}', [\App\Http\Controllers\Webhook\InboundController::class, 'handle']);
    Route::post('/delivery/{tenantSlug}', [\App\Http\Controllers\Webhook\DeliveryController::class, 'handle']);
    
    // Device status updates (for Android gateway)
    Route::post('/device/{deviceId}/status', [\App\Http\Controllers\Webhook\DeviceStatusController::class, 'update']);
});

// Public status page
Route::get('/status', function () {
    return view('status');
});

// Public pricing page
Route::get('/pricing', function () {
    return view('pricing');
});

// Public documentation
Route::get('/docs', function () {
    return view('docs.index');
});

// Public API documentation
Route::get('/api-docs', function () {
    return view('docs.api');
});

// Public webhook documentation
Route::get('/webhook-docs', function () {
    return view('docs.webhook');
});