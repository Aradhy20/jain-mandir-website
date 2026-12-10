<?php

namespace Tests\Feature;

use App\Models\Announcement;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class CentralAnnouncementSystemTest extends TestCase
{
    use RefreshDatabase;

    public function test_draft_archived_scheduled_and_expired_announcements_are_hidden_publicly(): void
    {
        Announcement::create([
            'title' => 'Active Announcement',
            'description' => 'Active notice',
            'priority' => 'high',
            'category' => 'Announcement',
            'status' => 'published',
            'display_ticker' => true,
            'display_card' => true,
            'start_date' => now('Asia/Kolkata')->subDay()->toDateString(),
            'end_date' => now('Asia/Kolkata')->addDay()->toDateString(),
        ]);

        Announcement::create([
            'title' => 'Draft Announcement',
            'description' => 'Should not appear',
            'priority' => 'urgent',
            'category' => 'Announcement',
            'status' => 'draft',
        ]);

        Announcement::create([
            'title' => 'Archived Announcement',
            'description' => 'Should not appear',
            'priority' => 'urgent',
            'category' => 'Announcement',
            'status' => 'archived',
        ]);

        Announcement::create([
            'title' => 'Future Scheduled Announcement',
            'description' => 'Starts tomorrow',
            'priority' => 'urgent',
            'category' => 'Announcement',
            'status' => 'published',
            'start_date' => now('Asia/Kolkata')->addDays(2)->toDateString(),
        ]);

        Announcement::create([
            'title' => 'Expired Announcement',
            'description' => 'Ended yesterday',
            'priority' => 'urgent',
            'category' => 'Announcement',
            'status' => 'published',
            'end_date' => now('Asia/Kolkata')->subDays(2)->toDateString(),
        ]);

        $res = $this->getJson('/api/announcements');
        $res->assertStatus(200)
            ->assertJsonCount(1)
            ->assertJsonFragment(['title' => 'Active Announcement'])
            ->assertJsonMissing(['title' => 'Draft Announcement'])
            ->assertJsonMissing(['title' => 'Archived Announcement'])
            ->assertJsonMissing(['title' => 'Future Scheduled Announcement'])
            ->assertJsonMissing(['title' => 'Expired Announcement']);
    }

    public function test_unauthenticated_cannot_modify_central_announcements(): void
    {
        $this->postJson('/api/announcements', [
            'title' => 'Test',
            'description' => 'Test',
            'priority' => 'normal',
            'category' => 'Announcement',
            'status' => 'published',
        ])->assertStatus(401);
    }

    public function test_admin_can_create_bilingual_ticker_card_and_popup_announcement(): void
    {
        $admin = User::factory()->create(['is_admin' => true, 'role' => 'admin']);

        $res = $this->actingAs($admin, 'sanctum')->postJson('/api/announcements', [
            'title' => 'Current Sangha Programme at Ayodhya',
            'title_hi' => 'पावन सान्निध्य सूचना',
            'description' => 'Current programme under Pujya Ganini Gyanmati Mataji Sangha at Ayodhya.',
            'message_hi' => 'जम्बूद्वीप रचना की पावन सम्प्रेरिका परम पूज्य गणिनी प्रमुख श्री ज्ञानमती माताजी ससंघ शाश्वत तीर्थ, अयोध्या में विराजमान हैं।',
            'programme_name' => 'श्री कल्पद्रुम महामंडल विधान',
            'location' => 'Ayodhya Tirth, Uttar Pradesh',
            'priority' => 'urgent',
            'category' => 'Announcement',
            'display_ticker' => true,
            'display_card' => true,
            'display_popup' => true,
            'popup_frequency_hours' => 24,
            'status' => 'published',
        ]);

        $res->assertStatus(201)
            ->assertJsonFragment([
                'programme_name' => 'श्री कल्पद्रुम महामंडल विधान',
                'display_ticker' => true,
                'display_popup' => true,
            ]);
    }
}
