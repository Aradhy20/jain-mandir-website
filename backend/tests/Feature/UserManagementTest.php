<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class UserManagementTest extends TestCase
{
    use RefreshDatabase;

    private function createUser(bool $isAdmin, string $role, string $email): User
    {
        $user = new User([
            'name' => ucfirst($role),
            'email' => $email,
            'password' => Hash::make('SecretPass123!'),
        ]);
        $user->setAdmin($isAdmin)->setRole($role);
        $user->save();

        return $user;
    }

    public function test_unauthenticated_and_non_super_admin_cannot_manage_users_or_system(): void
    {
        $this->getJson('/api/admin/users')->assertStatus(401);
        $this->getJson('/api/admin/system/health')->assertStatus(401);

        $normalUser = $this->createUser(false, 'user', 'user@example.com');
        Sanctum::actingAs($normalUser);
        $this->getJson('/api/admin/users')->assertStatus(403);

        $regularAdmin = $this->createUser(true, 'admin', 'admin@example.com');
        Sanctum::actingAs($regularAdmin, ['admin']);
        $this->getJson('/api/admin/users')->assertStatus(403);
        $this->getJson('/api/admin/system/health')->assertStatus(403);
        $this->postJson('/api/admin/system/clear-cache')->assertStatus(403);
    }

    public function test_auditor_role_is_strictly_read_only(): void
    {
        $auditor = $this->createUser(true, 'auditor', 'auditor@example.com');
        Sanctum::actingAs($auditor, ['admin']);

        $this->getJson('/api/admin/stats')->assertOk();
        $this->postJson('/api/faqs', [
            'question' => 'Test?',
            'answer' => 'Test',
        ])->assertStatus(403);
    }

    public function test_super_admin_can_crud_suspend_revoke_sessions_and_check_system(): void
    {
        $superAdmin = $this->createUser(true, 'super_admin', 'super@example.com');
        Sanctum::actingAs($superAdmin, ['admin']);

        $this->getJson('/api/admin/users')
            ->assertOk()
            ->assertJsonCount(1, 'users')
            ->assertJsonPath('summary.super_admins', 1);

        $createRes = $this->postJson('/api/admin/users', [
            'name' => 'Content Staff',
            'email' => 'staff@example.com',
            'password' => 'StaffPass123!',
            'role' => 'editor',
        ]);
        $createRes->assertStatus(201)
            ->assertJsonPath('user.role', 'editor')
            ->assertJsonPath('user.is_admin', true);

        $newId = $createRes->json('user.id');

        // Created user logs in (creates a Sanctum token)
        $this->postJson('/api/login', [
            'email' => 'staff@example.com',
            'password' => 'StaffPass123!',
            'device_name' => 'test-browser',
        ])->assertOk();

        // Super admin revokes sessions
        Sanctum::actingAs($superAdmin, ['admin']);
        $this->postJson("/api/admin/users/{$newId}/revoke-sessions")
            ->assertOk()
            ->assertJsonPath('revoked_count', 1);

        // Super admin suspends and restores access
        $this->postJson("/api/admin/users/{$newId}/toggle-access")
            ->assertOk()
            ->assertJsonPath('user.is_admin', false);
        $this->postJson("/api/admin/users/{$newId}/toggle-access")
            ->assertOk()
            ->assertJsonPath('user.is_admin', true);

        // System health & clear cache
        $this->getJson('/api/admin/system/health')
            ->assertOk()
            ->assertJsonPath('db_status', 'ok');
        $this->postJson('/api/admin/system/clear-cache')->assertOk();

        // Super admin cannot delete or suspend self
        $this->deleteJson("/api/admin/users/{$superAdmin->id}")->assertStatus(422);
        $this->postJson("/api/admin/users/{$superAdmin->id}/toggle-access")->assertStatus(422);

        // Delete created user
        $this->deleteJson("/api/admin/users/{$newId}")->assertOk();
        $this->assertDatabaseMissing('users', ['id' => $newId]);
    }
}
