<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        /**
         * TENANTS
         */
        Schema::create('tenants', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('name');
            $table->string('slug')->unique();
            $table->string('status')->default('active'); // active, suspended
            $table->string('plan')->nullable();
            $table->timestamps();
        });

        /**
         * USERS (Tenant-aware)
         */
        Schema::table('users', function (Blueprint $table) {
            $table->uuid('tenant_id')->nullable()->index()->after('id');
            $table->foreign('tenant_id')->references('id')->on('tenants')->nullOnDelete();
        });

        /**
         * CHANNELS
         */
        Schema::create('channels', function (Blueprint $table) {
            $table->id();
            $table->string('key')->unique(); // sms, whatsapp, telegram
            $table->string('name');
            $table->boolean('active')->default(true);
            $table->timestamps();
        });

        /**
         * MESSAGES (High-volume table)
         */
        Schema::create('messages', function (Blueprint $table) {
            $table->uuid('id')->primary();

            $table->uuid('tenant_id')->index();
            $table->unsignedBigInteger('channel_id')->index();

            $table->enum('direction', ['inbound', 'outbound']);
            $table->string('from')->index();
            $table->string('to')->index();

            $table->text('body');
            $table->string('status')->index(); // queued, sent, delivered, failed
            $table->string('provider')->nullable();

            $table->decimal('cost', 10, 4)->nullable();
            $table->json('metadata')->nullable();

            $table->timestamps();

            $table->foreign('tenant_id')->references('id')->on('tenants')->cascadeOnDelete();
            $table->foreign('channel_id')->references('id')->on('channels');
        });

        /**
         * MESSAGE STATUS HISTORY
         */
        Schema::create('message_statuses', function (Blueprint $table) {
            $table->id();
            $table->uuid('message_id')->index();
            $table->string('status');
            $table->json('payload')->nullable();
            $table->timestamps();

            $table->foreign('message_id')->references('id')->on('messages')->cascadeOnDelete();
        });

        /**
         * ANDROID SMS GATEWAY DEVICES
         */
        Schema::create('devices', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->uuid('tenant_id')->index();

            $table->string('device_name');
            $table->string('imei')->unique();
            $table->string('phone_number')->index();

            $table->string('status')->default('offline'); // online, offline
            $table->timestamp('last_seen_at')->nullable();

            $table->json('capabilities')->nullable();
            $table->timestamps();

            $table->foreign('tenant_id')->references('id')->on('tenants')->cascadeOnDelete();
        });

        /**
         * GATEWAY ROUTING (Load balancing / failover)
         */
        Schema::create('gateway_routes', function (Blueprint $table) {
            $table->id();
            $table->uuid('tenant_id')->index();
            $table->uuid('device_id')->index();

            $table->integer('priority')->default(1);
            $table->boolean('active')->default(true);

            $table->timestamps();

            $table->foreign('tenant_id')->references('id')->on('tenants')->cascadeOnDelete();
            $table->foreign('device_id')->references('id')->on('devices')->cascadeOnDelete();
        });

        /**
         * WEBHOOKS (n8n integration)
         */
        Schema::create('webhooks', function (Blueprint $table) {
            $table->id();
            $table->uuid('tenant_id')->index();

            $table->string('event'); // message.received, message.sent
            $table->string('url');
            $table->string('secret')->nullable();
            $table->boolean('active')->default(true);

            $table->timestamps();

            $table->foreign('tenant_id')->references('id')->on('tenants')->cascadeOnDelete();
        });

        /**
         * WEBHOOK LOGS
         */
        Schema::create('webhook_logs', function (Blueprint $table) {
            $table->id();
            $table->uuid('tenant_id')->index();
            $table->string('event');
            $table->string('url');
            $table->integer('response_code')->nullable();
            $table->text('response_body')->nullable();
            $table->timestamps();
        });

        /**
         * API KEYS
         */
        Schema::create('api_keys', function (Blueprint $table) {
            $table->id();
            $table->uuid('tenant_id')->index();
            $table->string('name');
            $table->string('key')->unique();
            $table->boolean('active')->default(true);
            $table->timestamps();

            $table->foreign('tenant_id')->references('id')->on('tenants')->cascadeOnDelete();
        });

        /**
         * USAGE METRICS (Billing ready)
         */
        Schema::create('usage_metrics', function (Blueprint $table) {
            $table->id();
            $table->uuid('tenant_id')->index();
            $table->string('metric'); // sms_sent, whatsapp_sent
            $table->integer('count')->default(0);
            $table->date('period');
            $table->timestamps();

            $table->unique(['tenant_id', 'metric', 'period']);
        });

        /**
         * AUDIT LOGS
         */
        Schema::create('audit_logs', function (Blueprint $table) {
            $table->id();
            $table->uuid('tenant_id')->nullable()->index();
            $table->uuid('user_id')->nullable();
            $table->string('action');
            $table->json('data')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('audit_logs');
        Schema::dropIfExists('usage_metrics');
        Schema::dropIfExists('api_keys');
        Schema::dropIfExists('webhook_logs');
        Schema::dropIfExists('webhooks');
        Schema::dropIfExists('gateway_routes');
        Schema::dropIfExists('devices');
        Schema::dropIfExists('message_statuses');
        Schema::dropIfExists('messages');
        Schema::dropIfExists('channels');

        Schema::table('users', function (Blueprint $table) {
            $table->dropForeign(['tenant_id']);
            $table->dropColumn('tenant_id');
        });

        Schema::dropIfExists('tenants');
    }
};
