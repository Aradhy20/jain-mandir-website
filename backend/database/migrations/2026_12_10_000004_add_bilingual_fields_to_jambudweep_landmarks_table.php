<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('jambudweep_landmarks', function (Blueprint $table) {
            if (! Schema::hasColumn('jambudweep_landmarks', 'short_description_hi')) {
                $table->text('short_description_hi')->nullable()->after('short_description');
            }
            if (! Schema::hasColumn('jambudweep_landmarks', 'full_description_hi')) {
                $table->text('full_description_hi')->nullable()->after('full_description');
            }
            if (! Schema::hasColumn('jambudweep_landmarks', 'temple_number')) {
                $table->unsignedSmallInteger('temple_number')->nullable()->after('display_order');
            }
        });
    }

    public function down(): void
    {
        Schema::table('jambudweep_landmarks', function (Blueprint $table) {
            $table->dropColumn(['short_description_hi', 'full_description_hi', 'temple_number']);
        });
    }
};
