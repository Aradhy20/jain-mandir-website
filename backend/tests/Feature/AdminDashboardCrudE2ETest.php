<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class AdminDashboardCrudE2ETest extends TestCase
{
    use RefreshDatabase;

    private function createAdmin(string $role = 'super_admin'): User
    {
        $u = new User([
            'name' => 'QA ' . $role,
            'email' => $role . '@qa.local',
            'password' => Hash::make('QaPass123!'),
        ]);
        $u->setAdmin(true)->setRole($role);
        $u->save();

        return $u;
    }

    public function test_events_full_crud_and_public_sync(): void
    {
        $admin = $this->createAdmin('admin');
        Sanctum::actingAs($admin, ['admin']);

        // Create
        $res = $this->postJson('/api/events', [
            'title' => 'QA Test Mahotsav',
            'description' => 'Controlled E2E test event',
            'event_date' => '2026-12-25',
            'location' => 'Hastinapur Campus',
        ])->assertStatus(201);
        $id = $res->json('id');
        $this->assertDatabaseHas('events', ['id' => $id, 'title' => 'QA Test Mahotsav']);

        // Public read
        $this->getJson('/api/events')->assertOk()->assertJsonFragment(['title' => 'QA Test Mahotsav']);

        // Edit
        $this->putJson("/api/events/{$id}", [
            'title' => 'QA Test Mahotsav Updated',
            'description' => 'Updated description',
            'event_date' => '2026-12-26',
            'location' => 'Sumeru Parvat',
        ])->assertOk();
        $this->getJson('/api/events')->assertOk()->assertJsonFragment(['title' => 'QA Test Mahotsav Updated']);

        // Delete
        $this->deleteJson("/api/events/{$id}")->assertStatus(204);
        $this->assertDatabaseMissing('events', ['id' => $id]);
        $this->getJson('/api/events')->assertOk()->assertJsonMissing(['title' => 'QA Test Mahotsav Updated']);
    }

    public function test_news_full_crud_and_public_sync(): void
    {
        $admin = $this->createAdmin('admin');
        Sanctum::actingAs($admin, ['admin']);

        $res = $this->postJson('/api/news', [
            'title' => 'QA Test News Release',
            'content' => 'Full news body content for E2E verification.',
            'published_at' => '2026-11-28',
        ])->assertStatus(201);
        $id = $res->json('id');
        $this->assertDatabaseHas('news_items', ['id' => $id, 'title' => 'QA Test News Release']);

        $this->getJson('/api/news')->assertOk()->assertJsonFragment(['title' => 'QA Test News Release']);

        $this->putJson("/api/news/{$id}", [
            'title' => 'QA Test News Updated',
            'content' => 'Updated news body.',
            'published_at' => '2026-11-28',
        ])->assertOk();
        $this->getJson('/api/news')->assertOk()->assertJsonFragment(['title' => 'QA Test News Updated']);

        $this->deleteJson("/api/news/{$id}")->assertStatus(204);
        $this->assertDatabaseMissing('news_items', ['id' => $id]);
    }

    public function test_announcements_timeline_faqs_and_landmarks_crud_sync(): void
    {
        $admin = $this->createAdmin('admin');
        Sanctum::actingAs($admin, ['admin']);

        // Announcement (with active/inactive filtering)
        $ann = $this->postJson('/api/announcements', [
            'title' => 'QA Notice',
            'description' => 'Test notice',
            'category' => 'Announcement',
            'status' => 'published',
            'priority' => 'normal',
            'is_active' => true,
        ])->assertStatus(201)->json();
        $this->getJson('/api/announcements')->assertOk()->assertJsonFragment(['title' => 'QA Notice']);
        $this->putJson("/api/announcements/{$ann['id']}", [
            'title' => 'QA Notice Hidden',
            'description' => 'Hidden',
            'category' => 'Announcement',
            'status' => 'draft',
            'priority' => 'normal',
            'is_active' => false,
        ])->assertOk();
        // Public index only returns active announcements
        $this->app['auth']->forgetGuards();
        $this->getJson('/api/announcements')->assertOk()->assertJsonMissing(['title' => 'QA Notice Hidden']);

        Sanctum::actingAs($admin, ['admin']);
        $this->deleteJson("/api/announcements/{$ann['id']}")->assertSuccessful();

        // Timeline
        $tl = $this->postJson('/api/timeline', [
            'year' => '2026',
            'title' => 'QA Milestone',
            'description' => 'Milestone description',
            'category' => 'Milestone',
            'display_order' => 99,
        ])->assertStatus(201)->json();
        $this->getJson('/api/timeline')->assertOk()->assertJsonFragment(['title' => 'QA Milestone']);
        $this->deleteJson("/api/timeline/{$tl['id']}")->assertSuccessful();

        // FAQ
        $faq = $this->postJson('/api/faqs', [
            'question' => 'QA Visitor Question?',
            'answer' => 'QA Visitor Answer.',
            'category' => 'general',
            'is_active' => true,
        ])->assertStatus(201)->json();
        $this->getJson('/api/faqs')->assertOk()->assertJsonFragment(['question' => 'QA Visitor Question?']);
        $this->deleteJson("/api/faqs/{$faq['id']}")->assertSuccessful();

        // Landmark
        $lm = $this->postJson('/api/landmarks', [
            'name' => 'QA Landmark',
            'subtitle' => 'Test Subtitle',
            'short_description' => 'Short test desc',
            'description' => 'Landmark test description',
            'category' => 'Temple',
            'display_order' => 99,
            'tour_enabled' => true,
        ])->assertStatus(201)->json();
        $this->getJson('/api/landmarks?tour_only=true')->assertOk()->assertJsonFragment(['name' => 'QA Landmark']);
        $this->deleteJson("/api/landmarks/{$lm['id']}")->assertSuccessful();
    }

    public function test_gallery_upload_validation_and_contact_submission_security(): void
    {
        Storage::fake('public');
        $admin = $this->createAdmin('admin');
        Sanctum::actingAs($admin, ['admin']);

        // Reject non-image upload (.php)
        $badFile = UploadedFile::fake()->create('exploit.php', 10, 'application/x-php');
        $this->postJson('/api/gallery', [
            'title' => 'Bad Upload',
            'image' => $badFile,
        ])->assertStatus(422);

        // Contact submission XSS sanitization & DB persistence
        $this->app['auth']->forgetGuards();
        $this->postJson('/api/contact', [
            'name' => '<script>alert(1)</script>Pilgrim QA',
            'email' => 'qa.pilgrim@example.com',
            'message' => '<b>Hello</b> checking darshan inquiry.',
        ])->assertStatus(201);

        $this->assertDatabaseHas('contact_submissions', [
            'name' => 'alert(1)Pilgrim QA',
            'email' => 'qa.pilgrim@example.com',
        ]);
    }
}
