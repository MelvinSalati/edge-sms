<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\MessageController;
use App\Http\Controllers\Api\ChannelController;
use App\Http\Controllers\Api\TenantController;
use App\Http\Controllers\Api\DeviceController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::prefix('v1')->middleware('auth:sanctum')->group(function () {
    
    // Message API
    Route::prefix('messages')->group(function () {
        Route::post('/send', [MessageController::class, 'send']);
        Route::get('/', [MessageController::class, 'index']);
        Route::get('/{message}', [MessageController::class, 'show']);
        Route::delete('/{message}', [MessageController::class, 'destroy']);
        Route::get('/status/{messageId}', [MessageController::class, 'status']);
        Route::post('/bulk', [MessageController::class, 'bulkSend']);
        Route::get('/analytics', [MessageController::class, 'analytics']);
    });
    
    // Channel API (Super Admin only)
    Route::prefix('channels')->middleware('superadmin')->group(function () {
        Route::post('/add', [ChannelController::class, 'addChannel']);
        Route::get('/', [ChannelController::class, 'index']);
        Route::get('/{channel}', [ChannelController::class, 'show']);
        Route::put('/{channel}', [ChannelController::class, 'update']);
        Route::delete('/{channel}', [ChannelController::class, 'destroy']);
        Route::post('/{channel}/toggle', [ChannelController::class, 'toggle']);
    });
    
    // Tenant API (Super Admin only)
    Route::prefix('tenants')->middleware('superadmin')->group(function () {
        Route::post('/add', [TenantController::class, 'addTenant']);
        Route::get('/', [TenantController::class, 'index']);
        Route::get('/{tenant}', [TenantController::class, 'show']);
        Route::put('/{tenant}', [TenantController::class, 'update']);
        Route::delete('/{tenant}', [TenantController::class, 'destroy']);
        Route::post('/{tenant}/suspend', [TenantController::class, 'suspend']);
        Route::post('/{tenant}/activate', [TenantController::class, 'activate']);
        Route::get('/{tenant}/usage', [TenantController::class, 'usage']);
        Route::get('/{tenant}/billing', [TenantController::class, 'billing']);
    });
    
    // Device API
    Route::prefix('devices')->group(function () {
        Route::post('/add', [DeviceController::class, 'newDevice']);
        Route::get('/', [DeviceController::class, 'index']);
        Route::get('/{device}', [DeviceController::class, 'show']);
        Route::put('/{device}', [DeviceController::class, 'update']);
        Route::delete('/{device}', [DeviceController::class, 'destroy']);
        Route::post('/{device}/test', [DeviceController::class, 'test']);
        Route::get('/{device}/status', [DeviceController::class, 'status']);
        Route::post('/{device}/assign', [DeviceController::class, 'assign']);
        Route::post('/{device}/unassign', [DeviceController::class, 'unassign']);
    });
    
    // Webhook API
    Route::prefix('webhooks')->group(function () {
        Route::get('/', [\App\Http\Controllers\Api\WebhookController::class, 'index']);
        Route::post('/', [\App\Http\Controllers\Api\WebhookController::class, 'store']);
        Route::get('/{webhook}', [\App\Http\Controllers\Api\WebhookController::class, 'show']);
        Route::put('/{webhook}', [\App\Http\Controllers\Api\WebhookController::class, 'update']);
        Route::delete('/{webhook}', [\App\Http\Controllers\Api\WebhookController::class, 'destroy']);
        Route::post('/{webhook}/test', [\App\Http\Controllers\Api\WebhookController::class, 'test']);
    });
    
    // Contacts API
    Route::prefix('contacts')->group(function () {
        Route::get('/', [\App\Http\Controllers\Api\ContactController::class, 'index']);
        Route::post('/', [\App\Http\Controllers\Api\ContactController::class, 'store']);
        Route::get('/{contact}', [\App\Http\Controllers\Api\ContactController::class, 'show']);
        Route::put('/{contact}', [\App\Http\Controllers\Api\ContactController::class, 'update']);
        Route::delete('/{contact}', [\App\Http\Controllers\Api\ContactController::class, 'destroy']);
        Route::post('/import', [\App\Http\Controllers\Api\ContactController::class, 'import']);
        Route::post('/groups', [\App\Http\Controllers\Api\ContactController::class, 'createGroup']);
    });
    
    // Templates API
    Route::prefix('templates')->group(function () {
        Route::get('/', [\App\Http\Controllers\Api\TemplateController::class, 'index']);
        Route::post('/', [\App\Http\Controllers\Api\TemplateController::class, 'store']);
        Route::get('/{template}', [\App\Http\Controllers\Api\TemplateController::class, 'show']);
        Route::put('/{template}', [\App\Http\Controllers\Api\TemplateController::class, 'update']);
        Route::delete('/{template}', [\App\Http\Controllers\Api\TemplateController::class, 'destroy']);
    });
    
    // Billing API
    Route::prefix('billing')->group(function () {
        Route::get('/usage', [\App\Http\Controllers\Api\BillingController::class, 'usage']);
        Route::get('/invoices', [\App\Http\Controllers\Api\BillingController::class, 'invoices']);
        Route::get('/invoices/{invoice}', [\App\Http\Controllers\Api\BillingController::class, 'showInvoice']);
        Route::post('/credits/add', [\App\Http\Controllers\Api\BillingController::class, 'addCredits']);
        Route::get('/plans', [\App\Http\Controllers\Api\BillingController::class, 'plans']);
        Route::post('/subscribe', [\App\Http\Controllers\Api\BillingController::class, 'subscribe']);
    });
    
    // Analytics API
    Route::prefix('analytics')->group(function () {
        Route::get('/messages', [\App\Http\Controllers\Api\AnalyticsController::class, 'messages']);
        Route::get('/usage', [\App\Http\Controllers\Api\AnalyticsController::class, 'usage']);
        Route::get('/revenue', [\App\Http\Controllers\Api\AnalyticsController::class, 'revenue']);
    });
});

// Public API routes (no authentication required)
Route::prefix('v1/public')->group(function () {
    // Public webhook endpoints
    Route::post('/webhook/inbound/{tenantSlug}', [\App\Http\Controllers\Api\WebhookController::class, 'inbound']);
    Route::post('/webhook/delivery/{tenantSlug}', [\App\Http\Controllers\Api\WebhookController::class, 'delivery']);
    
    // Device status updates
    Route::post('/device/{deviceId}/status', [\App\Http\Controllers\Api\DeviceController::class, 'updateStatus']);
    
    // Public status endpoint
    Route::get('/status', function () {
        return response()->json(['status' => 'ok', 'timestamp' => now()]);
    });
});