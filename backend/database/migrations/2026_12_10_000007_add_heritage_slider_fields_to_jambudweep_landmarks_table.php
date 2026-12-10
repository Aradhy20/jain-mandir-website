<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('jambudweep_landmarks', function (Blueprint $table) {
            if (! Schema::hasColumn('jambudweep_landmarks', 'category')) {
                $table->string('category', 40)->default('campus')->after('slug');
            }
            if (! Schema::hasColumn('jambudweep_landmarks', 'image_alt_en')) {
                $table->string('image_alt_en', 255)->nullable()->after('image_url');
            }
            if (! Schema::hasColumn('jambudweep_landmarks', 'image_alt_hi')) {
                $table->string('image_alt_hi', 255)->nullable()->after('image_alt_en');
            }
            if (! Schema::hasColumn('jambudweep_landmarks', 'image_credit')) {
                $table->string('image_credit', 255)->nullable()->after('source_attribution');
            }
            if (! Schema::hasColumn('jambudweep_landmarks', 'location')) {
                $table->string('location', 255)->nullable()->after('tour_zone');
            }
            if (! Schema::hasColumn('jambudweep_landmarks', 'status')) {
                $table->string('status', 30)->default('published')->after('display_order');
            }
        });
    }

    public function down(): void
    {
        Schema::table('jambudweep_landmarks', function (Blueprint $table) {
            $table->dropColumn([
                'category',
                'image_alt_en',
                'image_alt_hi',
                'image_credit',
                'location',
                'status',
            ]);
        });
    }
};
