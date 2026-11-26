<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('jambudweep_landmarks', function (Blueprint $table) {
            $table->boolean('tour_enabled')->default(true)->after('is_featured');
            $table->string('tour_zone')->nullable()->after('tour_enabled');
            $table->decimal('map_x', 5, 2)->nullable()->after('tour_zone');
            $table->decimal('map_y', 5, 2)->nullable()->after('map_x');
            $table->string('panorama_url')->nullable()->after('map_y');
            $table->boolean('is_360_verified')->default(false)->after('panorama_url');
            $table->json('gallery_images')->nullable()->after('is_360_verified');
            $table->string('video_id')->nullable()->after('gallery_images');
            $table->string('source_attribution')->nullable()->after('video_id');
            $table->text('verified_notes')->nullable()->after('source_attribution');
        });
    }

    public function down(): void
    {
        Schema::table('jambudweep_landmarks', function (Blueprint $table) {
            $table->dropColumn([
                'tour_enabled',
                'tour_zone',
                'map_x',
                'map_y',
                'panorama_url',
                'is_360_verified',
                'gallery_images',
                'video_id',
                'source_attribution',
                'verified_notes',
            ]);
        });
    }
};
