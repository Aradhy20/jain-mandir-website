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

    public function test_unauthenticated_and_non_super_admin_cannot_manage_users(): void
    {
        $this->getJson('/api/admin/users')->assertStatus(401);

        $normalUser = $this->createUser(false, 'user', 'user@example.com');
        Sanctum::actingAs($normalUser);
        $this->getJson('/api/admin/users')->assertStatus(403);

        $regularAdmin = $this->createUser(true, 'admin', 'admin@example.com');
        Sanctum::actingAs($regularAdmin, ['admin']);
        $this->getJson('/api/admin/users')->assertStatus(403);
        $this->postJson('/api/admin/users', [
            'name' => 'Test',
            'email' => 'new@example.com',
            'password' => 'Password123!',
            'role' => 'editor',
        ])->assertStatus(403);
    }

    public function test_super_admin_can_crud_users_and_created_user_can_login(): void
    {
        $superAdmin = $this->createUser(true, 'super_admin', 'super@example.com');
        Sanctum::actingAs($superAdmin, ['admin']);

        $this->getJson('/api/admin/users')
            ->assertOk()
            ->assertJsonCount(1, 'users')
            ->assertJsonPath('users.0.role', 'super_admin');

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

        // Created user can log in via /api/login
        $this->postJson('/api/login', [
            'email' => 'staff@example.com',
            'password' => 'StaffPass123!',
            'device_name' => 'test-browser',
        ])->assertOk()
            ->assertJsonPath('user.role', 'editor')
            ->assertJsonPath('user.is_super_admin', false);

        // Super admin can update role
        $this->putJson("/api/admin/users/{$newId}", [
            'name' => 'Updated Staff',
            'email' => 'staff@example.com',
            'role' => 'admin',
        ])->assertOk()
            ->assertJsonPath('user.role', 'admin')
            ->assertJsonPath('user.name', 'Updated Staff');

        // Super admin cannot delete self or demote last super_admin
        $this->deleteJson("/api/admin/users/{$superAdmin->id}")->assertStatus(422);
        $this->putJson("/api/admin/users/{$superAdmin->id}", [
            'name' => 'Super',
            'email' => 'super@example.com',
            'role' => 'admin',
        ])->assertStatus(422);

        // Super admin can delete other users
        $this->deleteJson("/api/admin/users/{$newId}")->assertOk();
        $this->assertDatabaseMissing('users', ['id' => $newId]);
    }
}
