<?php

namespace Tests\Feature;

use App\Models\BhajanAudio;
use App\Models\SisterSite;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class NewModulesApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_public_can_list_published_sister_sites_and_bhajan_audios(): void
    {
        SisterSite::create([
            'name' => 'Ayodhya Jain Tirth',
            'name_hi' => 'अयोध्या जैन तीर्थ',
            'slug' => 'ayodhya-jain-tirth',
            'location' => 'Ayodhya, UP',
            'description' => 'Birthplace of five Tirthankaras.',
            'is_published' => true,
            'sort_order' => 1,
        ]);

        BhajanAudio::create([
            'title' => 'Namokar Stuti',
            'title_hi' => 'णमोकार स्तुति',
            'audio_url' => '/assets/audio/namokar.mp3',
            'is_published' => true,
        ]);

        $this->getJson('/api/sister-sites')
            ->assertStatus(200)
            ->assertJsonFragment(['name' => 'Ayodhya Jain Tirth']);

        $this->getJson('/api/bhajan-audios')
            ->assertStatus(200)
            ->assertJsonFragment(['title' => 'Namokar Stuti']);
    }

    public function test_unauthenticated_user_cannot_create_sister_site_or_bhajan_audio(): void
    {
        $this->postJson('/api/sister-sites', ['name' => 'Test', 'description' => 'Test'])
            ->assertStatus(401);

        $this->postJson('/api/bhajan-audios', ['title' => 'Test', 'audio_url' => '/test.mp3'])
            ->assertStatus(401);
    }

    public function test_admin_can_create_and_delete_sister_site_and_bhajan_audio(): void
    {
        $admin = User::factory()->create(['is_admin' => true, 'role' => 'admin']);

        $siteRes = $this->actingAs($admin, 'sanctum')->postJson('/api/sister-sites', [
            'name' => 'Kakandi Tirth',
            'description' => 'Birthplace of Bhagwan Pushpadantnath.',
            'contact_phone' => '9451097770',
            'is_published' => true,
        ]);
        $siteRes->assertStatus(201);
        $siteId = $siteRes->json('id');

        $audioRes = $this->actingAs($admin, 'sanctum')->postJson('/api/bhajan-audios', [
            'title' => 'Jambudweep Vandana',
            'audio_url' => 'https://example.com/vandana.mp3',
            'duration' => '04:15',
            'is_published' => true,
        ]);
        $audioRes->assertStatus(201);
        $audioId = $audioRes->json('id');

        $this->actingAs($admin, 'sanctum')->deleteJson("/api/sister-sites/{$siteId}")->assertStatus(200);
        $this->actingAs($admin, 'sanctum')->deleteJson("/api/bhajan-audios/{$audioId}")->assertStatus(200);
    }
}
