<?php

namespace Tests\Feature;

use App\Models\DevotionalVideo;
use App\Models\User;
use App\Models\YouTubeChannel;
use App\Services\YouTubeIntegrationService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Http;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class YouTubeChannelIntegrationTest extends TestCase
{
    use RefreshDatabase;

    protected User $admin;
    protected User $regularUser;

    protected function setUp(): void
    {
        parent::setUp();

        $this->admin = User::factory()->create([
            'email' => 'admin@jambudweep.org',
            'is_admin' => true,
        ]);

        $this->regularUser = User::factory()->create([
            'email' => 'user@jambudweep.org',
            'is_admin' => false,
        ]);
    }

    public function test_supplied_video_cannot_be_duplicated_on_store(): void
    {
        Sanctum::actingAs($this->admin);

        DevotionalVideo::create([
            'title' => 'Namokar Mantra Chamatkar',
            'youtube_url' => 'https://youtu.be/iKkcjN7Lass?si=jp0GQjXKuzat9U7q',
            'source_url' => 'https://youtu.be/iKkcjN7Lass?si=jp0GQjXKuzat9U7q',
            'video_id' => 'iKkcjN7Lass',
            'category' => 'Gyanmati Mataji Pravachan',
            'is_verified' => true,
            'status' => 'published',
        ]);

        // Attempt duplicate insertion with watch format
        $res = $this->postJson('/api/videos', [
            'title' => 'Duplicate Video Attempt',
            'youtube_url' => 'https://www.youtube.com/watch?v=iKkcjN7Lass',
            'category' => 'Gyanmati Mataji Pravachan',
            'status' => 'published',
        ]);

        $res->assertStatus(422)
            ->assertJsonValidationErrors(['youtube_url']);
    }

    public function test_unverified_video_cannot_appear_publicly_or_be_featured(): void
    {
        Sanctum::actingAs($this->admin);

        // Create unverified video attempting to set featured/homepage/published
        $createRes = $this->postJson('/api/videos', [
            'title' => 'Unverified Channel Video',
            'youtube_url' => 'https://www.youtube.com/watch?v=3QQyJ21ciNo',
            'category' => 'Other Channel Videos',
            'is_verified' => false,
            'is_featured' => true,
            'is_homepage' => true,
            'status' => 'published',
        ]);

        $createRes->assertStatus(201);
        $videoId = $createRes->json('id');

        // Backend strictly downgrades unverified record to draft & non-featured
        $this->assertDatabaseHas('devotional_videos', [
            'id' => $videoId,
            'is_verified' => 0,
            'is_featured' => 0,
            'is_homepage' => 0,
            'status' => 'draft',
        ]);

        // Attempting quick toggle to homepage/featured fails with 422
        $this->postJson("/api/videos/{$videoId}/toggle-homepage")->assertStatus(422);
        $this->postJson("/api/videos/{$videoId}/toggle-featured")->assertStatus(422);
        $this->postJson("/api/videos/{$videoId}/toggle-status")->assertStatus(422);
        $this->postJson("/api/videos/{$videoId}/bhajan-of-the-day")->assertStatus(422);

        // Public guest cannot view unverified video
        $this->app['auth']->forgetGuards();
        auth()->forgetGuards();
        $this->getJson('/api/videos')->assertStatus(200)->assertJsonCount(0);
        $this->getJson("/api/videos/{$videoId}")->assertStatus(404);
    }

    public function test_metadata_lookup_requires_admin_and_handles_oembed_mock(): void
    {
        Http::fake([
            'https://www.youtube.com/oembed*' => Http::response([
                'title' => 'णमोकार मंत्र इतना पावरफुल कैसे है? | Jain Dharma',
                'author_name' => 'Apne vichar',
                'author_url' => 'https://www.youtube.com/@VicharApne-l2g8n',
                'thumbnail_url' => 'https://i.ytimg.com/vi/iKkcjN7Lass/hqdefault.jpg',
            ], 200),
        ]);

        // Unauthenticated -> 401
        $this->postJson('/api/videos/lookup-metadata', [
            'youtube_url' => 'https://youtu.be/iKkcjN7Lass?si=jp0GQjXKuzat9U7q',
        ])->assertStatus(401);

        // Non-admin -> 403
        Sanctum::actingAs($this->regularUser);
        $this->postJson('/api/videos/lookup-metadata', [
            'youtube_url' => 'https://youtu.be/iKkcjN7Lass?si=jp0GQjXKuzat9U7q',
        ])->assertStatus(403);

        // Admin -> 200 with metadata
        Sanctum::actingAs($this->admin);
        $res = $this->postJson('/api/videos/lookup-metadata', [
            'youtube_url' => 'https://youtu.be/iKkcjN7Lass?si=jp0GQjXKuzat9U7q',
        ]);

        $res->assertStatus(200)
            ->assertJsonPath('success', true)
            ->assertJsonPath('data.video_id', 'iKkcjN7Lass')
            ->assertJsonPath('data.author_name', 'Apne vichar')
            ->assertJsonPath('data.embeddable', true);
    }

    public function test_rss_xml_parser_safely_parses_and_classifies_entries(): void
    {
        $sampleXml = <<<'XML'
<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns:yt="http://www.youtube.com/xml/schemas/2015" xmlns:media="http://search.yahoo.com/mrss/" xmlns="http://www.w3.org/2005/Atom">
  <title>Ganini Gyanmati Mataji</title>
  <author><name>Ganini Gyanmati Mataji</name></author>
  <entry>
    <yt:videoId>xx80P5_Mluw</yt:videoId>
    <title>जैन एकता सम्मेलन में पू. गणिनी श्री ज्ञानमती माताजी का उद्बोधन अयोध्या</title>
    <published>2026-04-10T18:22:09+00:00</published>
    <media:group>
      <media:thumbnail url="https://i.ytimg.com/vi/xx80P5_Mluw/hqdefault.jpg" />
      <media:description>Ayodhya programme lecture</media:description>
    </media:group>
  </entry>
  <entry>
    <yt:videoId>us8IZ_o9OHA</yt:videoId>
    <title>Gyanmati Mataji Chaturmas Varshayog in Jambudweep Hastinapur</title>
    <published>2022-07-12T00:00:00+00:00</published>
    <media:group>
      <media:thumbnail url="https://i.ytimg.com/vi/us8IZ_o9OHA/hqdefault.jpg" />
      <media:description>Recorded at Jambudweep Hastinapur</media:description>
    </media:group>
  </entry>
  <entry>
    <yt:videoId>invalid_id</yt:videoId>
    <title>Should Be Rejected By Validation</title>
    <published>2026-01-01T00:00:00+00:00</published>
  </entry>
</feed>
XML;

        $service = new YouTubeIntegrationService();
        $entries = $service->parseAtomXml($sampleXml);

        $this->assertCount(2, $entries);
        // Ayodhya video must NOT be falsely classified as Hastinapur!
        $this->assertEquals('xx80P5_Mluw', $entries[0]['video_id']);
        $this->assertFalse($entries[0]['is_hastinapur_confirmed']);
        $this->assertNotEquals('Jambudweep & Hastinapur', $entries[0]['suggested_category']);

        // Hastinapur video MUST be classified as Jambudweep & Hastinapur
        $this->assertEquals('us8IZ_o9OHA', $entries[1]['video_id']);
        $this->assertTrue($entries[1]['is_hastinapur_confirmed']);
        $this->assertEquals('Jambudweep & Hastinapur', $entries[1]['suggested_category']);
    }

    public function test_admin_channel_endpoints_and_authorization(): void
    {
        YouTubeChannel::create([
            'channel_key' => 'gyanmati_mataji',
            'channel_url' => 'https://youtube.com/@ganinigyanmatimataji',
            'channel_id' => 'UCIx1EruNGcALWLtX2ILWAtQ',
            'display_name' => 'Ganini Gyanmati Mataji',
            'latest_uploads_enabled' => true,
            'require_manual_approval' => true,
            'cached_feed' => [
                [
                    'video_id' => 'EJ5WmbfpCVg',
                    'title' => 'भगवान ऋषभदेव के १०१ पुत्रोंका मोक्ष प्राप्ति का सही क्रम',
                    'suggested_category' => 'Jain Philosophy',
                    'source_type' => 'channel_rss',
                ],
            ],
        ]);

        // Public channel GET is accessible without exposing admin configs
        $this->getJson('/api/youtube-channel')
            ->assertStatus(200)
            ->assertJsonPath('channel.channel_id', 'UCIx1EruNGcALWLtX2ILWAtQ');

        // Unauthenticated and non-admin blocked from admin endpoints
        $this->getJson('/api/admin/youtube-channel')->assertStatus(401);
        $this->postJson('/api/admin/youtube-channel/import', [
            'video_id' => 'EJ5WmbfpCVg',
            'title' => 'Test',
        ])->assertStatus(401);

        Sanctum::actingAs($this->regularUser);
        $this->getJson('/api/admin/youtube-channel')->assertStatus(403);
        $this->putJson('/api/admin/youtube-channel', ['display_name' => 'Hack'])->assertStatus(403);

        // Admin can import RSS video cleanly as draft due to manual approval setting
        Sanctum::actingAs($this->admin);
        $importRes = $this->postJson('/api/admin/youtube-channel/import', [
            'video_id' => 'EJ5WmbfpCVg',
            'title' => 'भगवान ऋषभदेव के १०१ पुत्रोंका मोक्ष प्राप्ति का सही क्रम',
            'category' => 'Jain Philosophy',
            'approve_immediately' => false,
        ]);

        $importRes->assertStatus(201);
        $this->assertDatabaseHas('devotional_videos', [
            'video_id' => 'EJ5WmbfpCVg',
            'status' => 'draft',
            'is_verified' => 0,
            'is_featured' => 0,
            'is_homepage' => 0,
        ]);
    }
}
