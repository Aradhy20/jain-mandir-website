<?php

namespace Tests\Feature;

use Tests\TestCase;

class AdminApiUnauthenticatedTest extends TestCase
{
    /**
     * Test that unauthenticated admin API requests return 401 even with browser Accept: text/html.
     */
    public function test_unauthenticated_admin_routes_return_401_without_json_header(): void
    {
        $routes = [
            '/api/admin/users',
            '/api/admin/stats',
            '/api/admin/activity-logs',
            '/api/admin/youtube-channel',
            '/api/admin/system/health',
        ];

        foreach ($routes as $route) {
            $response = $this->withHeaders(['Accept' => 'text/html,application/xhtml+xml'])
                             ->get($route);

            $response->assertStatus(401)
                     ->assertHeader('Content-Type', 'application/json')
                     ->assertJson(['message' => 'Unauthenticated.']);
        }
    }

    /**
     * Test that unauthenticated admin API requests return 401 with standard Accept: application/json.
     */
    public function test_unauthenticated_admin_routes_return_401_with_json_header(): void
    {
        $response = $this->getJson('/api/admin/users');
        $response->assertStatus(401)
                 ->assertJson(['message' => 'Unauthenticated.']);

        $stats = $this->getJson('/api/admin/stats');
        $stats->assertStatus(401)
              ->assertJson(['message' => 'Unauthenticated.']);
    }
}
