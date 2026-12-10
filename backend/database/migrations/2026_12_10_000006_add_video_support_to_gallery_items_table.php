<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('gallery_items', function (Blueprint $table) {
            if (! Schema::hasColumn('gallery_items', 'media_type')) {
                $table->string('media_type', 20)->default('image')->after('image_url');
            }
            if (! Schema::hasColumn('gallery_items', 'video_url')) {
                $table->string('video_url', 1000)->nullable()->after('media_type');
            }
        });
    }

    public function down(): void
    {
        Schema::table('gallery_items', function (Blueprint $table) {
            $table->dropColumn(['media_type', 'video_url']);
        });
    }
};
