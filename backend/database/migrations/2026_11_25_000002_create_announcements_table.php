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
        Schema::create('announcements', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('description');
            $table->string('priority')->default('normal')->index(); // 'normal', 'high', 'urgent'
            $table->string('category')->default('Announcement')->index(); // 'Announcement', 'Notice', 'Event Update', 'News'
            $table->string('link_url')->nullable();
            $table->string('link_text')->nullable();
            $table->boolean('is_featured')->default(false)->index();
            $table->string('status')->default('published')->index(); // 'published', 'draft', 'archived'
            $table->date('start_date')->nullable();
            $table->date('end_date')->nullable();
            $table->integer('display_order')->default(0)->index();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('announcements');
    }
};
