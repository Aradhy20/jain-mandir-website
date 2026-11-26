<?php

namespace Tests\Feature;

use App\Models\JambudweepLandmark;
use App\Models\User;
use Database\Seeders\LibraryAndTourSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class VirtualTourApiTest extends TestCase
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
            'email' => 'visitor@jambudweep.org',
        ]);
    }

    public function test_public_can_fetch_seeded_tour_landmarks_with_verified_metadata(): void
    {
        $this->seed(LibraryAndTourSeeder::class);

        $res = $this->getJson('/api/landmarks?tour_only=true');
        $res->assertStatus(200);

        $landmarks = $res->json();
        $this->assertCount(9, $landmarks);
        $this->assertEquals('sumeru-parvat', $landmarks[0]['slug']);
        $this->assertFalse((bool) $landmarks[0]['is_360_verified']);
        $this->assertNotNull($landmarks[0]['map_x']);
        $this->assertNotNull($landmarks[0]['map_y']);
    }

    public function test_only_admin_can_create_update_or_delete_tour_landmarks(): void
    {
        $landmark = JambudweepLandmark::create([
            'name' => 'Initial Temple',
            'slug' => 'initial-temple',
            'short_description' => 'Sacred site.',
            'image_url' => '/use-assets/15.jpg',
            'tour_enabled' => true,
        ]);

        $payload = [
            'name' => 'Updated Shrine',
            'short_description' => 'Updated description.',
            'tour_zone' => 'Sacred Temples',
            'map_x' => 45.5,
            'map_y' => 60.2,
        ];

        $this->postJson('/api/landmarks', $payload)->assertStatus(401);
        $this->actingAs($this->regularUser, 'sanctum')->postJson('/api/landmarks', $payload)->assertStatus(403);
        $this->actingAs($this->regularUser, 'sanctum')->putJson("/api/landmarks/{$landmark->id}", $payload)->assertStatus(403);
        $this->actingAs($this->regularUser, 'sanctum')->deleteJson("/api/landmarks/{$landmark->id}")->assertStatus(403);

        // Admin cannot fake is_360_verified when panorama_url is empty
        $res = $this->actingAs($this->admin, 'sanctum')->postJson('/api/landmarks', [
            'name' => 'Aahar Mahal Shrine',
            'hindi_name' => 'आहार महल',
            'short_description' => 'Sandstone shrine in Hastinapur.',
            'image_url' => '/use-assets/15.jpg',
            'tour_enabled' => true,
            'tour_zone' => 'Research & Memorials',
            'map_x' => 81.0,
            'map_y' => 48.0,
            'is_360_verified' => true,
            'video_id' => 'qIw-zXD312M',
        ]);

        $res->assertStatus(201)
            ->assertJsonPath('is_360_verified', false)
            ->assertJsonPath('tour_zone', 'Research & Memorials');

        // Reject malicious javascript: image URL
        $badRes = $this->actingAs($this->admin, 'sanctum')->postJson('/api/landmarks', [
            'name' => 'Bad URL Shrine',
            'short_description' => 'Invalid URL test.',
            'image_url' => 'javascript:alert(1)',
        ]);
        $badRes->assertStatus(422);
    }

    public function test_dashboard_stats_include_library_and_tour_counts(): void
    {
        $this->seed(LibraryAndTourSeeder::class);

        $res = $this->actingAs($this->admin, 'sanctum')->getJson('/api/admin/stats');
        $res->assertStatus(200)
            ->assertJsonPath('stats.total_library_books', 378)
            ->assertJsonPath('stats.total_external_ebooks', 26)
            ->assertJsonPath('stats.total_authorized_pdfs', 0)
            ->assertJsonPath('stats.total_tour_landmarks', 9);
    }
}
