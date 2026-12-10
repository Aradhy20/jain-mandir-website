<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('announcements', function (Blueprint $table) {
            if (! Schema::hasColumn('announcements', 'image_url')) {
                $table->string('image_url', 1000)->nullable()->after('description');
            }
            if (! Schema::hasColumn('announcements', 'live_url')) {
                $table->string('live_url', 1000)->nullable()->after('link_url');
            }
            if (! Schema::hasColumn('announcements', 'is_live')) {
                $table->boolean('is_live')->default(false)->after('live_url');
            }
        });
    }

    public function down(): void
    {
        Schema::table('announcements', function (Blueprint $table) {
            $table->dropColumn(['image_url', 'live_url', 'is_live']);
        });
    }
};
