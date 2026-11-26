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
        Schema::create('devotional_videos', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('youtube_url');
            $table->string('video_id', 32)->index();
            $table->text('description')->nullable();
            $table->string('category')->default('Jain Bhajan')->index();
            $table->string('performer')->nullable();
            $table->string('attribution')->nullable();
            $table->string('thumbnail_url')->nullable();
            $table->string('duration', 32)->nullable();
            $table->boolean('is_featured')->default(false)->index();
            $table->boolean('is_bhajan_of_the_day')->default(false)->index();
            $table->boolean('is_homepage')->default(false)->index();
            $table->string('status')->default('published')->index();
            $table->integer('display_order')->default(0)->index();
            $table->timestamp('published_at')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('devotional_videos');
    }
};
