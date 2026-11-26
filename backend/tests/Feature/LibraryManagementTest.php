<?php

namespace Tests\Feature;

use App\Models\LibraryBook;
use App\Models\LibraryCategory;
use App\Models\User;
use Database\Seeders\LibraryAndTourSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class LibraryManagementTest extends TestCase
{
    use RefreshDatabase;

    protected User $admin;
    protected User $regularUser;

    protected function setUp(): void
    {
        parent::setUp();

        $this->admin = User::factory()->create([
            'is_admin' => true,
            'email' => 'admin@jambudweep.org',
        ]);

        $this->regularUser = User::factory()->create([
            'is_admin' => false,
            'email' => 'devotee@jambudweep.org',
        ]);
    }

    public function test_seeder_populates_12_categories_and_verified_catalog_records(): void
    {
        $this->seed(LibraryAndTourSeeder::class);

        $this->assertEquals(12, LibraryCategory::count());
        $this->assertEquals(378, LibraryBook::count());
        $this->assertEquals(26, LibraryBook::where('access_mode', 'external_link_only')->count());
        $this->assertEquals(352, LibraryBook::where('access_mode', 'metadata_only')->count());
        $this->assertEquals(0, LibraryBook::where('access_mode', 'authorized_pdf')->count());

        $response = $this->getJson('/api/library/categories');
        $response->assertStatus(200)
            ->assertJsonPath('summary.total_catalog_records', 378)
            ->assertJsonPath('summary.bibliography_entries_count', 352)
            ->assertJsonPath('summary.unique_bibliography_titles_count', 348)
            ->assertJsonPath('summary.external_digitized_count', 26)
            ->assertJsonPath('summary.authorized_pdf_count', 0);
    }

    public function test_public_unicode_hindi_and_english_search_and_category_filtering(): void
    {
        $this->seed(LibraryAndTourSeeder::class);

        // Search Unicode Hindi title
        $hindiRes = $this->getJson('/api/library/books?search=' . urlencode('इन्द्रध्वज'));
        $hindiRes->assertStatus(200);
        $this->assertGreaterThanOrEqual(1, $hindiRes->json('total'));

        // Search English transliteration + category filter
        $engRes = $this->getJson('/api/library/books?search=' . urlencode('Asht Sahastri') . '&category=' . urlencode('Jain Agam and Commentaries'));
        $engRes->assertStatus(200);
        $this->assertGreaterThanOrEqual(1, $engRes->json('total'));

        // Filter external_link_only source
        $extRes = $this->getJson('/api/library/books?access_mode=external_link_only');
        $extRes->assertStatus(200)
            ->assertJsonPath('total', 26);
    }

    public function test_public_cannot_see_draft_or_archived_books_and_never_sees_private_pdf_path(): void
    {
        $cat = LibraryCategory::create([
            'name' => 'Jain Philosophy and Spirituality',
            'hindi_name' => 'जैन दर्शन',
            'slug' => 'jain-philosophy-and-spirituality',
            'display_order' => 1,
        ]);

        LibraryBook::create([
            'category_id' => $cat->id,
            'slug' => 'published-work',
            'hindi_title' => 'प्रकाशित ग्रंथ',
            'english_title' => 'Published Work',
            'category' => $cat->name,
            'language' => 'Hindi',
            'access_mode' => 'metadata_only',
            'permission_status' => 'metadata_only',
            'protected_pdf_path' => 'library_pdfs/secret.pdf',
            'status' => 'published',
        ]);

        LibraryBook::create([
            'category_id' => $cat->id,
            'slug' => 'draft-work',
            'hindi_title' => 'अप्रकाशित ग्रंथ',
            'english_title' => 'Draft Work',
            'category' => $cat->name,
            'language' => 'Hindi',
            'access_mode' => 'metadata_only',
            'permission_status' => 'metadata_only',
            'status' => 'draft',
        ]);

        $list = $this->getJson('/api/library/books');
        $list->assertStatus(200)
            ->assertJsonPath('total', 1)
            ->assertJsonMissing(['slug' => 'draft-work'])
            ->assertJsonMissing(['protected_pdf_path' => 'library_pdfs/secret.pdf']);

        $detail = $this->getJson('/api/library/books/published-work');
        $detail->assertStatus(200)
            ->assertJsonPath('book.view_count', 1)
            ->assertJsonMissing(['protected_pdf_path' => 'library_pdfs/secret.pdf']);

        $this->getJson('/api/library/books/draft-work')->assertStatus(404);
    }

    public function test_unauthenticated_and_non_admin_cannot_manage_library_records(): void
    {
        $cat = LibraryCategory::create([
            'name' => 'Vidhans and Ritual Literature',
            'slug' => 'vidhans-and-ritual-literature',
            'display_order' => 1,
        ]);

        $book = LibraryBook::create([
            'category_id' => $cat->id,
            'slug' => 'sample-vidhan',
            'hindi_title' => 'नमूना विधान',
            'english_title' => 'Sample Vidhan',
            'category' => $cat->name,
            'language' => 'Hindi',
            'access_mode' => 'metadata_only',
            'permission_status' => 'metadata_only',
            'status' => 'published',
        ]);

        $payload = [
            'hindi_title' => 'नया ग्रंथ',
            'english_title' => 'New Grantha',
            'category' => $cat->name,
        ];

        $this->postJson('/api/library/books', $payload)->assertStatus(401);
        $this->putJson("/api/library/books/{$book->id}", $payload)->assertStatus(401);
        $this->deleteJson("/api/library/books/{$book->id}")->assertStatus(401);

        $this->actingAs($this->regularUser, 'sanctum')->postJson('/api/library/books', $payload)->assertStatus(403);
        $this->actingAs($this->regularUser, 'sanctum')->putJson("/api/library/books/{$book->id}", $payload)->assertStatus(403);
        $this->actingAs($this->regularUser, 'sanctum')->deleteJson("/api/library/books/{$book->id}")->assertStatus(403);
    }

    public function test_cannot_enable_authorized_pdf_without_rights_verification(): void
    {
        $cat = LibraryCategory::create([
            'name' => 'Jain Bhakti and Stotra',
            'slug' => 'jain-bhakti-and-stotra',
            'display_order' => 1,
        ]);

        $res = $this->actingAs($this->admin, 'sanctum')->postJson('/api/library/books', [
            'hindi_title' => 'भक्ति संग्रह',
            'english_title' => 'Bhakti Sangrah',
            'category' => $cat->name,
            'access_mode' => 'authorized_pdf',
            'permission_status' => 'unverified',
        ]);

        $res->assertStatus(422);
    }

    public function test_external_link_and_metadata_only_books_block_local_pdf_download(): void
    {
        $this->seed(LibraryAndTourSeeder::class);

        $externalBook = LibraryBook::where('access_mode', 'external_link_only')->firstOrFail();
        $metadataBook = LibraryBook::where('access_mode', 'metadata_only')->firstOrFail();

        $this->get("/api/library/books/{$externalBook->slug}/pdf")->assertStatus(403);
        $this->get("/api/library/books/{$externalBook->slug}/download")->assertStatus(403);
        $this->get("/api/library/books/{$metadataBook->slug}/pdf")->assertStatus(403);
        $this->get("/api/library/books/{$metadataBook->slug}/download")->assertStatus(403);
    }

    public function test_admin_can_upload_authorized_pdf_and_stream_and_download_safely(): void
    {
        Storage::fake('local');

        $cat = LibraryCategory::create([
            'name' => 'Jain Agam and Commentaries',
            'slug' => 'jain-agam-and-commentaries',
            'display_order' => 1,
        ]);

        $book = LibraryBook::create([
            'category_id' => $cat->id,
            'slug' => 'authorized-test-book',
            'hindi_title' => 'अधिकृत ग्रंथ',
            'english_title' => 'Authorized Test Book',
            'category' => $cat->name,
            'language' => 'Hindi',
            'access_mode' => 'metadata_only',
            'permission_status' => 'metadata_only',
            'status' => 'published',
        ]);

        // Reject invalid non-PDF file masquerading with .pdf extension
        $fakePdf = UploadedFile::fake()->createWithContent('bad.pdf', '<html><script>alert(1)</script></html>');
        $this->actingAs($this->admin, 'sanctum')
            ->postJson("/api/library/books/{$book->id}/upload-pdf", [
                'pdf' => $fakePdf,
                'authorize_now' => true,
            ])
            ->assertStatus(422);

        // Upload valid PDF with %PDF- magic bytes and explicit authorization
        $validPdf = UploadedFile::fake()->createWithContent('grantha.pdf', "%PDF-1.4\n1 0 obj\n<<>>\nendobj\n%%EOF\n");
        $uploadRes = $this->actingAs($this->admin, 'sanctum')
            ->postJson("/api/library/books/{$book->id}/upload-pdf", [
                'pdf' => $validPdf,
                'rights_holder' => 'Digambar Jain Institute of Cosmographic Research',
                'license_type' => 'Authorized Institutional Digital Release',
                'attribution' => 'DJICR Hastinapur Official Archive',
                'authorize_now' => true,
            ]);

        $uploadRes->assertStatus(200)
            ->assertJsonPath('access_mode', 'authorized_pdf')
            ->assertJsonPath('permission_status', 'authorized')
            ->assertJsonPath('can_read_online', true)
            ->assertJsonPath('can_download', true);

        // Public inline viewer and download should succeed
        $this->get("/api/library/books/{$book->slug}/pdf")->assertStatus(200);
        $this->get("/api/library/books/{$book->slug}/download")->assertStatus(200);
    }

    public function test_admin_upload_cover_rejects_svg_and_accepts_png(): void
    {
        Storage::fake('public');

        $cat = LibraryCategory::create([
            'name' => 'Children\'s Literature',
            'slug' => 'childrens-literature',
            'display_order' => 10,
        ]);

        $book = LibraryBook::create([
            'category_id' => $cat->id,
            'slug' => 'bal-book',
            'hindi_title' => 'बाल शिक्षा',
            'english_title' => 'Bal Shiksha',
            'category' => $cat->name,
            'language' => 'Hindi',
            'access_mode' => 'metadata_only',
            'permission_status' => 'metadata_only',
            'status' => 'published',
        ]);

        $svg = UploadedFile::fake()->createWithContent('xss.svg', '<svg><script>alert(1)</script></svg>');
        $this->actingAs($this->admin, 'sanctum')
            ->postJson("/api/library/books/{$book->id}/upload-cover", ['cover' => $svg])
            ->assertStatus(422);

        $png = UploadedFile::fake()->image('cover.png', 400, 600);
        $res = $this->actingAs($this->admin, 'sanctum')
            ->postJson("/api/library/books/{$book->id}/upload-cover", ['cover' => $png]);

        $res->assertStatus(200)
            ->assertJsonPath('is_cover_placeholder', false);
        $this->assertStringStartsWith('/api/library/covers/', $res->json('cover_image_url'));
    }

    public function test_admin_csv_bulk_import_forces_safe_access_defaults(): void
    {
        $this->seed(LibraryAndTourSeeder::class);

        $csvContent = implode("\n", [
            'hindi_title,english_title,category,language,digital_catalogue_url,access_mode',
            'परीक्षा ग्रंथ,Pariksha Granth,Jain Philosophy and Spirituality,Hindi,,authorized_pdf',
            'वेब ग्रंथ,Web Granth,Jain Bhakti and Stotra,Sanskrit,https://jainebooks.org/books/web-granth,authorized_pdf',
        ]);

        $csvFile = UploadedFile::fake()->createWithContent('import.csv', $csvContent);

        $res = $this->actingAs($this->admin, 'sanctum')
            ->postJson('/api/library/import-csv', ['csv' => $csvFile]);

        $res->assertStatus(200)
            ->assertJsonPath('created', 2);

        $pariksha = LibraryBook::where('english_title', 'Pariksha Granth')->firstOrFail();
        $this->assertEquals('metadata_only', $pariksha->access_mode);

        $web = LibraryBook::where('english_title', 'Web Granth')->firstOrFail();
        $this->assertEquals('external_link_only', $web->access_mode);
    }
}
