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
        Schema::create('historical_timelines', function (Blueprint $table) {
            $table->id();
            $table->string('year', 16)->index();
            $table->string('title');
            $table->text('description');
            $table->string('category')->default('Milestone')->index();
            $table->string('image_url')->nullable();
            $table->boolean('is_published')->default(true)->index();
            $table->integer('display_order')->default(0)->index();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('historical_timelines');
    }
};
