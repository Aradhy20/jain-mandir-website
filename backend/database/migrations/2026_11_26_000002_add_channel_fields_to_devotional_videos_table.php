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
        Schema::table('devotional_videos', function (Blueprint $table) {
            $table->boolean('is_verified')->default(true)->after('is_homepage')->index();
            $table->string('source_url', 500)->nullable()->after('youtube_url');
            $table->string('source_type', 32)->default('manual')->after('source_url');
            $table->string('channel_id', 64)->nullable()->after('attribution')->index();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('devotional_videos', function (Blueprint $table) {
            $table->dropColumn(['is_verified', 'source_url', 'source_type', 'channel_id']);
        });
    }
};
