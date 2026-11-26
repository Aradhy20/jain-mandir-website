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
        Schema::create('jambudweep_landmarks', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('hindi_name')->nullable();
            $table->string('slug')->unique();
            $table->text('short_description');
            $table->longText('full_description')->nullable();
            $table->text('architectural_significance')->nullable();
            $table->text('cosmology_reference')->nullable();
            $table->string('image_url')->nullable();
            $table->boolean('is_featured')->default(true)->index();
            $table->integer('display_order')->default(0)->index();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('jambudweep_landmarks');
    }
};
