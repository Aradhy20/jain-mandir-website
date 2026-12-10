<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('announcements', function (Blueprint $table) {
            if (! Schema::hasColumn('announcements', 'title_hi')) {
                $table->string('title_hi')->nullable()->after('title');
            }
            if (! Schema::hasColumn('announcements', 'message_hi')) {
                $table->text('message_hi')->nullable()->after('description');
            }
            if (! Schema::hasColumn('announcements', 'programme_name')) {
                $table->string('programme_name')->nullable()->after('message_hi');
            }
            if (! Schema::hasColumn('announcements', 'location')) {
                $table->string('location')->nullable()->after('programme_name');
            }
            if (! Schema::hasColumn('announcements', 'display_ticker')) {
                $table->boolean('display_ticker')->default(false)->after('is_live');
            }
            if (! Schema::hasColumn('announcements', 'display_card')) {
                $table->boolean('display_card')->default(true)->after('display_ticker');
            }
            if (! Schema::hasColumn('announcements', 'display_popup')) {
                $table->boolean('display_popup')->default(false)->after('display_card');
            }
            if (! Schema::hasColumn('announcements', 'popup_frequency_hours')) {
                $table->unsignedInteger('popup_frequency_hours')->default(24)->after('display_popup');
            }
            if (! Schema::hasColumn('announcements', 'target_pages')) {
                $table->json('target_pages')->nullable()->after('popup_frequency_hours');
            }
            if (! Schema::hasColumn('announcements', 'campaign_key')) {
                $table->string('campaign_key', 120)->nullable()->after('target_pages');
            }

            $table->index(['status', 'start_date', 'end_date'], 'idx_announcements_active_window');
        });
    }

    public function down(): void
    {
        Schema::table('announcements', function (Blueprint $table) {
            $table->dropIndex('idx_announcements_active_window');
            $table->dropColumn([
                'title_hi',
                'message_hi',
                'programme_name',
                'location',
                'display_ticker',
                'display_card',
                'display_popup',
                'popup_frequency_hours',
                'target_pages',
                'campaign_key',
            ]);
        });
    }
};
