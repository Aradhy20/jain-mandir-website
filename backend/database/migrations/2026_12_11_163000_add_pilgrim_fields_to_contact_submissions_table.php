<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('contact_submissions', function (Blueprint $table) {
            if (! Schema::hasColumn('contact_submissions', 'phone')) {
                $table->string('phone', 25)->nullable()->after('email');
            }
            if (! Schema::hasColumn('contact_submissions', 'visitors_count')) {
                $table->unsignedInteger('visitors_count')->nullable()->after('phone');
            }
            if (! Schema::hasColumn('contact_submissions', 'visit_date')) {
                $table->date('visit_date')->nullable()->after('visitors_count');
            }
            if (! Schema::hasColumn('contact_submissions', 'visit_purpose')) {
                $table->string('visit_purpose', 120)->nullable()->after('visit_date');
            }
            if (! Schema::hasColumn('contact_submissions', 'status')) {
                $table->string('status', 30)->default('new')->after('message');
            }
            if (! Schema::hasColumn('contact_submissions', 'admin_notes')) {
                $table->text('admin_notes')->nullable()->after('status');
            }
        });
    }

    public function down(): void
    {
        Schema::table('contact_submissions', function (Blueprint $table) {
            $cols = array_filter(
                ['phone', 'visitors_count', 'visit_date', 'visit_purpose', 'status', 'admin_notes'],
                fn (string $col) => Schema::hasColumn('contact_submissions', $col)
            );
            if (! empty($cols)) {
                $table->dropColumn($cols);
            }
        });
    }
};
