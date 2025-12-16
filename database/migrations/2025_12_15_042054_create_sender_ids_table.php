<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('sender_ids', function (Blueprint $table) {
            $table->id();
            $table->foreignUuid('tenant_id')->constrained()->onDelete('cascade');
            $table->string('sender_id', 11); // Max 11 chars as per SMS standards
            $table->string('status')->default('pending'); // pending, approved, rejected
            $table->boolean('is_default')->default(false);
            $table->string('channel')->default('sms'); // sms, whatsapp, telegram
            $table->json('metadata')->nullable();
            $table->timestamps();
            
            $table->unique(['tenant_id', 'sender_id', 'channel']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('sender_ids');
    }
};