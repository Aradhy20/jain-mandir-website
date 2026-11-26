<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('library_categories', function (Blueprint $table) {
            $table->id();
            $table->string('name')->unique();
            $table->string('hindi_name')->nullable();
            $table->string('slug')->unique();
            $table->text('description')->nullable();
            $table->integer('display_order')->default(0);
            $table->timestamps();
        });

        Schema::create('library_books', function (Blueprint $table) {
            $table->id();
            $table->foreignId('category_id')
                ->nullable()
                ->constrained('library_categories')
                ->nullOnDelete();
            $table->string('slug')->unique();
            $table->integer('bibliography_number')->nullable()->index();
            $table->string('hindi_title')->index();
            $table->string('english_title')->index();
            $table->string('transliteration')->nullable()->index();
            $table->string('alternative_title')->nullable();
            $table->string('author')->default('Pujya Ganini Pramukh Shri Gyanmati Mataji');
            $table->string('category')->index();
            $table->string('language')->default('Hindi')->index();
            $table->string('volume_part')->nullable();
            $table->integer('pages_count')->nullable();
            $table->string('publisher')->nullable();
            $table->integer('publication_year')->nullable();
            $table->string('isbn_or_code')->nullable();
            $table->text('description')->nullable();
            $table->string('bibliography_source_url')->nullable();
            $table->string('digital_catalogue_url')->nullable();
            $table->string('cover_image_url')->nullable();
            $table->boolean('is_cover_placeholder')->default(true);
            $table->string('access_mode')->default('metadata_only')->index();
            $table->string('permission_status')->default('unverified')->index();
            $table->string('rights_holder')->nullable();
            $table->string('license_type')->nullable();
            $table->string('attribution')->nullable();
            $table->string('verification_status')->default('metadata_verified');
            $table->foreignId('verified_by_admin_id')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();
            $table->timestamp('permission_verified_at')->nullable();
            $table->string('protected_pdf_path')->nullable();
            $table->unsignedBigInteger('pdf_file_size')->nullable();
            $table->string('pdf_original_filename')->nullable();
            $table->string('edition_group')->nullable()->index();
            $table->json('related_book_ids')->nullable();
            $table->string('status')->default('published')->index();
            $table->boolean('is_featured')->default(false)->index();
            $table->integer('display_order')->default(0);
            $table->unsignedInteger('view_count')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('library_books');
        Schema::dropIfExists('library_categories');
    }
};
