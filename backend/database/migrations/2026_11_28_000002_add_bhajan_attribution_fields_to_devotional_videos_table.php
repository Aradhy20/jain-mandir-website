<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('devotional_videos', function (Blueprint $table) {
            if (! Schema::hasColumn('devotional_videos', 'title_hi')) {
                $table->string('title_hi')->nullable()->after('title');
            }
            if (! Schema::hasColumn('devotional_videos', 'singer')) {
                $table->string('singer', 150)->nullable()->after('performer');
            }
            if (! Schema::hasColumn('devotional_videos', 'lyricist')) {
                $table->string('lyricist', 150)->nullable()->after('singer');
            }
            if (! Schema::hasColumn('devotional_videos', 'composer')) {
                $table->string('composer', 150)->nullable()->after('lyricist');
            }
            if (! Schema::hasColumn('devotional_videos', 'dedicated_to')) {
                $table->string('dedicated_to', 150)->nullable()->after('composer');
            }
            if (! Schema::hasColumn('devotional_videos', 'language')) {
                $table->string('language', 40)->default('Hindi')->after('dedicated_to');
            }
            if (! Schema::hasColumn('devotional_videos', 'attribution_status')) {
                $table->string('attribution_status', 40)->default('verified')->after('attribution');
            }
            if (! Schema::hasColumn('devotional_videos', 'rights_status')) {
                $table->string('rights_status', 50)->default('youtube_embed_permitted')->after('attribution_status');
            }
            if (! Schema::hasColumn('devotional_videos', 'classification')) {
                $table->string('classification', 10)->nullable()->after('rights_status');
            }
        });
    }

    public function down(): void
    {
        Schema::table('devotional_videos', function (Blueprint $table) {
            foreach (['title_hi', 'singer', 'lyricist', 'composer', 'dedicated_to', 'language', 'attribution_status', 'rights_status', 'classification'] as $col) {
                if (Schema::hasColumn('devotional_videos', $col)) {
                    $table->dropColumn($col);
                }
            }
        });
    }
};
