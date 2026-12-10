<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('sister_sites', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('name_hi')->nullable();
            $table->string('slug')->unique();
            $table->string('location')->nullable();
            $table->text('description');
            $table->text('description_hi')->nullable();
            $table->string('image_url', 1000)->nullable();
            $table->string('contact_phone', 100)->nullable();
            $table->string('map_url', 1000)->nullable();
            $table->string('website_url', 1000)->nullable();
            $table->integer('sort_order')->default(0);
            $table->boolean('is_published')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('sister_sites');
    }
};
