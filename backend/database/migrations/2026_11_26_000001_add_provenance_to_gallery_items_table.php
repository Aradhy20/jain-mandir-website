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
        Schema::table('gallery_items', function (Blueprint $table) {
            $table->boolean('is_verified')->default(true)->after('description');
            $table->boolean('is_published')->default(true)->after('is_verified');
            $table->boolean('is_homepage')->default(false)->after('is_published');
            $table->string('source_url', 2048)->nullable()->after('is_homepage');
            $table->string('attribution', 255)->nullable()->after('source_url');
            $table->string('license_status', 100)->nullable()->after('attribution');
            $table->string('alt_text', 255)->nullable()->after('license_status');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('gallery_items', function (Blueprint $table) {
            $table->dropColumn([
                'is_verified',
                'is_published',
                'is_homepage',
                'source_url',
                'attribution',
                'license_status',
                'alt_text',
            ]);
        });
    }
};
