<?php

namespace Tests\Feature;

use App\Models\DevotionalVideo;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class DevotionalVideoTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        // Seed basic admin user
        $this->admin = User::factory()->create([
            'email' => 'admin@jainmandir.com',
            'is_admin' => true,
        ]);

        // Seed basic non-admin user
        $this->regularUser = User::factory()->create([
            'email' => 'member@jainmandir.com',
            'is_admin' => false,
        ]);
    }

    /**
     * Public can view published videos and filter by category.
     */
    public function test_public_can_view_published_videos_and_filter_by_category(): void
    {
        DevotionalVideo::create([
            'title' => 'Namokar Mahamantra | णमोकार महामंत्र',
            'youtube_url' => 'https://www.youtube.com/watch?v=0dFqp79ILWY',
            'video_id' => '0dFqp79ILWY',
            'category' => 'Jain Bhajan',
            'performer' => 'Ravindra Jain',
            'status' => 'published',
            'display_order' => 1,
        ]);

        DevotionalVideo::create([
            'title' => 'Mangalik Pravachan',
            'youtube_url' => 'https://youtu.be/0Moe_swtpek',
            'video_id' => '0Moe_swtpek',
            'category' => 'Pravachan',
            'performer' => 'Pujya Gyanmati Mataji',
            'status' => 'published',
            'display_order' => 2,
        ]);

        DevotionalVideo::create([
            'title' => 'Draft Recording',
            'youtube_url' => 'https://www.youtube.com/watch?v=cEH4Bn6mNI4',
            'video_id' => 'cEH4Bn6mNI4',
            'category' => 'Institutional Videos',
            'status' => 'draft',
        ]);

        // 1. Public list should return only 2 published videos
        $response = $this->getJson('/api/videos');
        $response->assertStatus(200);
        $data = $response->json();
        $this->assertCount(2, $data);

        // 2. Filter by category
        $categoryResponse = $this->getJson('/api/videos?category=Pravachan');
        $categoryResponse->assertStatus(200);
        $categoryData = $categoryResponse->json();
        $this->assertCount(1, $categoryData);
        $this->assertEquals('Mangalik Pravachan', $categoryData[0]['title']);
    }

    /**
     * Unauthenticated users cannot create or mutate videos.
     */
    public function test_unauthenticated_requests_are_rejected(): void
    {
        $video = DevotionalVideo::create([
            'title' => 'Test Video',
            'youtube_url' => 'https://www.youtube.com/watch?v=0dFqp79ILWY',
            'video_id' => '0dFqp79ILWY',
            'category' => 'Jain Bhajan',
            'status' => 'published',
        ]);

        // Create rejection
        $this->postJson('/api/videos', [
            'title' => 'Unauthorized Video',
            'youtube_url' => 'https://www.youtube.com/watch?v=0dFqp79ILWY',
            'category' => 'Jain Bhajan',
            'status' => 'published',
        ])->assertStatus(401);

        // Update rejection
        $this->putJson("/api/videos/{$video->id}", [
            'title' => 'Modified Video',
            'youtube_url' => 'https://www.youtube.com/watch?v=0dFqp79ILWY',
            'category' => 'Jain Bhajan',
            'status' => 'published',
        ])->assertStatus(401);

        // Delete rejection
        $this->deleteJson("/api/videos/{$video->id}")->assertStatus(401);

        // Toggle actions rejection
        $this->postJson("/api/videos/{$video->id}/toggle-status")->assertStatus(401);
        $this->postJson("/api/videos/{$video->id}/toggle-homepage")->assertStatus(401);
        $this->postJson("/api/videos/{$video->id}/toggle-featured")->assertStatus(401);
        $this->postJson("/api/videos/{$video->id}/bhajan-of-the-day")->assertStatus(401);
    }

    /**
     * Authenticated non-admin users cannot perform any management actions.
     */
    public function test_authenticated_non_admin_cannot_perform_management_actions(): void
    {
        Sanctum::actingAs($this->regularUser);

        $video = DevotionalVideo::create([
            'title' => 'Sample Video',
            'youtube_url' => 'https://www.youtube.com/watch?v=0dFqp79ILWY',
            'video_id' => '0dFqp79ILWY',
            'category' => 'Jain Bhajan',
            'status' => 'published',
        ]);

        // Non-admin create attempt -> 403 Forbidden
        $this->postJson('/api/videos', [
            'title' => 'Non-admin Video',
            'youtube_url' => 'https://www.youtube.com/watch?v=0dFqp79ILWY',
            'category' => 'Jain Bhajan',
            'status' => 'published',
        ])->assertStatus(403);

        // Non-admin update attempt -> 403 Forbidden
        $this->putJson("/api/videos/{$video->id}", [
            'title' => 'Hacked Title',
            'youtube_url' => 'https://www.youtube.com/watch?v=0dFqp79ILWY',
            'category' => 'Jain Bhajan',
            'status' => 'published',
        ])->assertStatus(403);

        // Non-admin delete attempt -> 403 Forbidden
        $this->deleteJson("/api/videos/{$video->id}")->assertStatus(403);

        // Non-admin toggle attempts -> 403 Forbidden
        $this->postJson("/api/videos/{$video->id}/toggle-status")->assertStatus(403);
        $this->postJson("/api/videos/{$video->id}/toggle-homepage")->assertStatus(403);
        $this->postJson("/api/videos/{$video->id}/toggle-featured")->assertStatus(403);
        $this->postJson("/api/videos/{$video->id}/bhajan-of-the-day")->assertStatus(403);
    }

    /**
     * Public user cannot view draft video via show endpoint; admin can.
     */
    public function test_draft_video_visibility_enforcement_on_show(): void
    {
        $draftVideo = DevotionalVideo::create([
            'title' => 'Internal Draft Discourses',
            'youtube_url' => 'https://www.youtube.com/watch?v=0dFqp79ILWY',
            'video_id' => '0dFqp79ILWY',
            'category' => 'Pravachan',
            'status' => 'draft',
        ]);

        // Public visitor receives 404
        $this->getJson("/api/videos/{$draftVideo->id}")->assertStatus(404);

        // Regular non-admin receives 404
        Sanctum::actingAs($this->regularUser);
        $this->getJson("/api/videos/{$draftVideo->id}")->assertStatus(404);

        // Authorized admin receives 200
        Sanctum::actingAs($this->admin);
        $adminRes = $this->getJson("/api/videos/{$draftVideo->id}");
        $adminRes->assertStatus(200);
        $this->assertEquals('Internal Draft Discourses', $adminRes->json('title'));
    }

    /**
     * Admin can create a new video with strict YouTube validation.
     */
    public function test_admin_can_create_video_with_valid_youtube_url(): void
    {
        Sanctum::actingAs($this->admin);

        $response = $this->postJson('/api/videos', [
            'title' => 'Namokar Mahamantra | णमोकार महामंत्र',
            'youtube_url' => 'https://www.youtube.com/watch?v=0dFqp79ILWY',
            'category' => 'Jain Bhajan',
            'performer' => 'Ravindra Jain, Sadhana Sargam and Deepti Gupta',
            'attribution' => 'Ravindra Jain',
            'status' => 'published',
            'display_order' => 1,
            'is_homepage' => true,
        ]);

        $response->assertStatus(201);
        $this->assertDatabaseHas('devotional_videos', [
            'video_id' => '0dFqp79ILWY',
            'category' => 'Jain Bhajan',
            'status' => 'published',
        ]);
    }

    /**
     * Invalid YouTube URLs are rejected with validation error.
     */
    public function test_invalid_youtube_url_is_rejected(): void
    {
        Sanctum::actingAs($this->admin);

        $response = $this->postJson('/api/videos', [
            'title' => 'Malicious Video',
            'youtube_url' => 'https://evil.com/watch?v=0dFqp79ILWY',
            'category' => 'Jain Bhajan',
            'status' => 'published',
        ]);

        $response->assertStatus(422);
        $response->assertJsonValidationErrors(['youtube_url']);
    }

    /**
     * Admin can toggle status, homepage, and Bhajan of the Day.
     */
    public function test_admin_can_toggle_status_and_bhajan_of_the_day(): void
    {
        Sanctum::actingAs($this->admin);

        $video1 = DevotionalVideo::create([
            'title' => 'Video 1',
            'youtube_url' => 'https://www.youtube.com/watch?v=0dFqp79ILWY',
            'video_id' => '0dFqp79ILWY',
            'category' => 'Jain Bhajan',
            'status' => 'published',
            'is_bhajan_of_the_day' => true,
        ]);

        $video2 = DevotionalVideo::create([
            'title' => 'Video 2',
            'youtube_url' => 'https://youtu.be/0Moe_swtpek',
            'video_id' => '0Moe_swtpek',
            'category' => 'Pravachan',
            'status' => 'published',
            'is_bhajan_of_the_day' => false,
        ]);

        // Toggle video2 to Bhajan of the Day
        $res = $this->postJson("/api/videos/{$video2->id}/bhajan-of-the-day");
        $res->assertStatus(200);

        $this->assertTrue($video2->fresh()->is_bhajan_of_the_day);
        $this->assertFalse($video1->fresh()->is_bhajan_of_the_day);

        // Toggle status of video1 to draft
        $statusRes = $this->postJson("/api/videos/{$video1->id}/toggle-status");
        $statusRes->assertStatus(200);
        $this->assertEquals('draft', $video1->fresh()->status);

        // Admin sees both videos
        $adminRes = $this->getJson('/api/videos');
        $this->assertCount(2, $adminRes->json());
    }

    /**
     * Public user only sees published videos and never drafts.
     */
    public function test_public_user_only_sees_published_videos(): void
    {
        DevotionalVideo::create([
            'title' => 'Published Item',
            'youtube_url' => 'https://www.youtube.com/watch?v=0dFqp79ILWY',
            'video_id' => '0dFqp79ILWY',
            'category' => 'Jain Bhajan',
            'status' => 'published',
        ]);

        DevotionalVideo::create([
            'title' => 'Draft Item',
            'youtube_url' => 'https://youtu.be/0Moe_swtpek',
            'video_id' => '0Moe_swtpek',
            'category' => 'Pravachan',
            'status' => 'draft',
        ]);

        $res = $this->getJson('/api/videos');
        $res->assertStatus(200);
        $this->assertCount(1, $res->json());
        $this->assertEquals('Published Item', $res->json()[0]['title']);
    }

    /**
     * Admin can delete a video.
     */
    public function test_admin_can_delete_video(): void
    {
        Sanctum::actingAs($this->admin);

        $video = DevotionalVideo::create([
            'title' => 'Temporary Video',
            'youtube_url' => 'https://www.youtube.com/watch?v=9DRWQB8HX4k',
            'video_id' => '9DRWQB8HX4k',
            'category' => 'Jain Stavan',
            'status' => 'published',
        ]);

        $response = $this->deleteJson("/api/videos/{$video->id}");
        $response->assertStatus(200);

        $this->assertDatabaseMissing('devotional_videos', [
            'id' => $video->id,
        ]);
    }
}
