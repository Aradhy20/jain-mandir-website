<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('events', function (Blueprint $table) {
            if (!Schema::hasColumn('events', 'end_date')) {
                $table->date('end_date')->nullable()->after('event_date');
            }
            if (!Schema::hasColumn('events', 'live_url')) {
                $table->string('live_url', 2048)->nullable()->after('image_url');
            }
            if (!Schema::hasColumn('events', 'is_popup')) {
                $table->boolean('is_popup')->default(false)->after('live_url');
            }
        });
    }

    public function down(): void
    {
        Schema::table('events', function (Blueprint $table) {
            $table->dropColumn(['end_date', 'live_url', 'is_popup']);
        });
    }
};
