<?php

namespace Tests\Feature;

use App\Models\GalleryItem;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class GalleryItemSecurityTest extends TestCase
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

    public function test_public_can_only_view_verified_and_published_gallery_items()
    {
        GalleryItem::create([
            'title' => 'Verified Public Photo',
            'image_url' => '/use-assets/11.jpg',
            'category' => 'Temple Architecture',
            'is_verified' => true,
            'is_published' => true,
        ]);

        GalleryItem::create([
            'title' => 'Unverified Draft Photo',
            'image_url' => '/use-assets/22.jpg',
            'category' => 'Temple Architecture',
            'is_verified' => false,
            'is_published' => true,
        ]);

        GalleryItem::create([
            'title' => 'Verified but Unpublished Photo',
            'image_url' => '/use-assets/23.jpg',
            'category' => 'Temple Architecture',
            'is_verified' => true,
            'is_published' => false,
        ]);

        $response = $this->getJson('/api/gallery');
        $response->assertStatus(200);

        $data = $response->json();
        $this->assertCount(1, $data);
        $this->assertEquals('Verified Public Photo', $data[0]['title']);
    }

    public function test_unverified_photo_returns_404_for_guest_and_regular_user()
    {
        $unverified = GalleryItem::create([
            'title' => 'Private Unverified Photo',
            'image_url' => '/use-assets/14.jpg',
            'is_verified' => false,
            'is_published' => true,
        ]);

        // Guest check
        $this->getJson("/api/gallery/{$unverified->id}")->assertStatus(404);

        // Regular user check
        $this->actingAs($this->regularUser, 'sanctum')
            ->getJson("/api/gallery/{$unverified->id}")
            ->assertStatus(404);

        // Admin check (should see it)
        $this->actingAs($this->admin, 'sanctum')
            ->getJson("/api/gallery/{$unverified->id}")
            ->assertStatus(200)
            ->assertJsonPath('title', 'Private Unverified Photo');
    }

    public function test_unauthenticated_request_cannot_create_or_modify_photos()
    {
        $payload = [
            'title' => 'Test Photo',
            'image_url' => '/use-assets/11.jpg',
            'category' => 'Temple Architecture',
        ];

        $this->postJson('/api/gallery', $payload)->assertStatus(401);

        $item = GalleryItem::create([
            'title' => 'Original',
            'image_url' => '/use-assets/11.jpg',
            'is_verified' => true,
            'is_published' => true,
        ]);

        $this->putJson("/api/gallery/{$item->id}", ['title' => 'Hacked'])->assertStatus(401);
        $this->deleteJson("/api/gallery/{$item->id}")->assertStatus(401);
    }

    public function test_authenticated_non_admin_cannot_create_or_modify_photos()
    {
        $payload = [
            'title' => 'Unauthorized Photo',
            'image_url' => '/use-assets/11.jpg',
        ];

        $this->actingAs($this->regularUser, 'sanctum')
            ->postJson('/api/gallery', $payload)
            ->assertStatus(403);

        $item = GalleryItem::create([
            'title' => 'Original',
            'image_url' => '/use-assets/11.jpg',
            'is_verified' => true,
            'is_published' => true,
        ]);

        $this->actingAs($this->regularUser, 'sanctum')
            ->putJson("/api/gallery/{$item->id}", ['title' => 'Tampered'])
            ->assertStatus(403);

        $this->actingAs($this->regularUser, 'sanctum')
            ->deleteJson("/api/gallery/{$item->id}")
            ->assertStatus(403);
    }

    public function test_admin_can_store_photo_with_full_provenance_and_validation()
    {
        $payload = [
            'title' => 'Sumeru Parvat Sunrise',
            'image_url' => '/use-assets/11.jpg',
            'category' => 'Sumeru Parvat',
            'description' => 'Real photograph taken on-site at Hastinapur.',
            'source_url' => 'https://jambudweephastinapur.com',
            'attribution' => 'DJICR Official Archive',
            'license_status' => 'DJICR Official Archive',
            'alt_text' => 'Mount Sumeru structure illuminated by morning sun',
            'is_verified' => true,
            'is_published' => true,
            'is_homepage' => true,
        ];

        $response = $this->actingAs($this->admin, 'sanctum')
            ->postJson('/api/gallery', $payload);

        $response->assertStatus(201)
            ->assertJsonPath('title', 'Sumeru Parvat Sunrise')
            ->assertJsonPath('attribution', 'DJICR Official Archive')
            ->assertJsonPath('is_verified', true);

        $this->assertDatabaseHas('gallery_items', [
            'title' => 'Sumeru Parvat Sunrise',
            'attribution' => 'DJICR Official Archive',
            'is_verified' => 1,
            'is_homepage' => 1,
        ]);
    }

    public function test_unsafe_image_urls_are_rejected()
    {
        $payload = [
            'title' => 'Malicious Photo',
            'image_url' => 'javascript:alert(1)',
        ];

        $this->actingAs($this->admin, 'sanctum')
            ->postJson('/api/gallery', $payload)
            ->assertStatus(422)
            ->assertJsonValidationErrors(['image_url']);
    }
}
