<?php

namespace Tests\Feature;

use App\Models\ContactSubmission;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class EnquiryApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_unauthenticated_admin_enquiries_returns_401(): void
    {
        $this->getJson('/api/admin/enquiries')->assertStatus(401);
    }

    public function test_public_visitor_enquiry_stores_pilgrim_fields(): void
    {
        $futureDate = now()->addDays(10)->toDateString();

        $response = $this->postJson('/api/contact', [
            'name' => 'Ramesh Jain',
            'email' => 'ramesh@example.com',
            'phone' => '9876543210',
            'visitors_count' => 6,
            'visit_date' => $futureDate,
            'visit_purpose' => 'Dharamshala Stay Enquiry',
            'message' => 'Planning a family pilgrimage to Jambudweep Hastinapur.',
        ]);

        $response->assertStatus(201);

        $this->assertDatabaseHas('contact_submissions', [
            'name' => 'Ramesh Jain',
            'email' => 'ramesh@example.com',
            'phone' => '9876543210',
            'visitors_count' => 6,
            'visit_purpose' => 'Dharamshala Stay Enquiry',
            'status' => 'new',
        ]);
    }

    public function test_honeypot_submission_does_not_persist_spam(): void
    {
        $response = $this->postJson('/api/contact', [
            'name' => 'Bot',
            'email' => 'bot@example.com',
            'website' => 'https://spam.example.com',
            'message' => 'Automated spam payload',
        ]);

        $response->assertStatus(201);
        $this->assertDatabaseMissing('contact_submissions', [
            'email' => 'bot@example.com',
        ]);
    }

    public function test_admin_can_list_update_and_delete_enquiries(): void
    {
        $admin = User::factory()->create();
        $admin->forceFill(['is_admin' => true, 'role' => 'admin'])->save();
        Sanctum::actingAs($admin);

        $submission = ContactSubmission::create([
            'name' => 'Suresh Jain',
            'email' => 'suresh@example.com',
            'phone' => '9988776655',
            'visitors_count' => 3,
            'visit_purpose' => 'Darshan & Pooja',
            'message' => 'Enquiring about morning Abhishek timings.',
            'status' => 'new',
        ]);

        $this->getJson('/api/admin/enquiries')
            ->assertStatus(200)
            ->assertJsonFragment(['email' => 'suresh@example.com']);

        $this->patchJson("/api/admin/enquiries/{$submission->id}", [
            'status' => 'responded',
            'admin_notes' => 'Shared office timings over phone.',
        ])
            ->assertStatus(200)
            ->assertJsonFragment(['status' => 'responded']);

        $this->deleteJson("/api/admin/enquiries/{$submission->id}")
            ->assertStatus(200);

        $this->assertDatabaseMissing('contact_submissions', ['id' => $submission->id]);
    }
}
