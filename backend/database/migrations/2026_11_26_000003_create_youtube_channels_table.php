<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('youtube_channels', function (Blueprint $table) {
            $table->id();
            $table->string('channel_key', 64)->unique();
            $table->string('channel_url', 500);
            $table->string('channel_id', 64)->nullable()->index();
            $table->string('display_name');
            $table->text('description')->nullable();
            $table->boolean('latest_uploads_enabled')->default(true);
            $table->boolean('require_manual_approval')->default(true);
            $table->string('default_category', 100)->default('Gyanmati Mataji Pravachan');
            $table->json('featured_video_ids')->nullable();
            $table->json('cached_feed')->nullable();
            $table->timestamp('last_refreshed_at')->nullable();
            $table->string('last_refresh_status')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('youtube_channels');
    }
};
