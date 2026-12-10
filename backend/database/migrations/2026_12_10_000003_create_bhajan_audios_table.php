<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('bhajan_audios', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('title_hi')->nullable();
            $table->string('artist')->nullable();
            $table->string('category', 100)->default('Bhajan');
            $table->string('audio_url', 1000);
            $table->string('cover_image_url', 1000)->nullable();
            $table->string('duration', 30)->nullable();
            $table->text('lyrics')->nullable();
            $table->text('lyrics_hi')->nullable();
            $table->boolean('is_published')->default(true);
            $table->integer('sort_order')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('bhajan_audios');
    }
};
