<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use Laravel\Sanctum\PersonalAccessToken;

class UserManagementController extends Controller
{
    private const CMS_ROLES = ['super_admin', 'admin', 'editor', 'auditor'];
    private const ALL_ROLES = ['super_admin', 'admin', 'editor', 'auditor', 'user'];

    private function formatUser(User $u): array
    {
        return [
            'id' => $u->id,
            'name' => $u->name,
            'email' => $u->email,
            'is_admin' => (bool) $u->is_admin,
            'role' => $u->role ?? ($u->is_admin ? 'admin' : 'user'),
            'is_super_admin' => $u->isSuperAdmin(),
            'active_sessions' => $u->tokens_count ?? $u->tokens()->count(),
            'created_at' => $u->created_at,
        ];
    }

    public function index()
    {
        $users = User::query()
            ->withCount('tokens')
            ->select(['id', 'name', 'email', 'is_admin', 'role', 'created_at', 'updated_at'])
            ->orderBy('id')
            ->get()
            ->map(fn (User $u) => $this->formatUser($u));

        $summary = [
            'total_users' => $users->count(),
            'super_admins' => $users->where('role', 'super_admin')->where('is_admin', true)->count(),
            'admins' => $users->where('role', 'admin')->where('is_admin', true)->count(),
            'editors' => $users->where('role', 'editor')->where('is_admin', true)->count(),
            'auditors' => $users->where('role', 'auditor')->where('is_admin', true)->count(),
            'suspended_or_basic' => $users->where('is_admin', false)->count(),
            'active_sessions' => $users->sum('active_sessions'),
        ];

        return response()->json([
            'users' => $users->values(),
            'summary' => $summary,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'string', 'min:8', 'max:255'],
            'role' => ['required', Rule::in(self::ALL_ROLES)],
        ]);

        $isCmsRole = in_array($validated['role'], self::CMS_ROLES, true);

        $user = new User([
            'name' => $validated['name'],
            'email' => strtolower(trim($validated['email'])),
            'password' => Hash::make($validated['password']),
        ]);

        $user->setAdmin($isCmsRole)->setRole($validated['role']);
        $user->save();

        return response()->json([
            'message' => 'User created successfully.',
            'user' => $this->formatUser($user),
        ], 201);
    }

    public function update(Request $request, User $user)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', Rule::unique('users', 'email')->ignore($user->id)],
            'password' => ['nullable', 'string', 'min:8', 'max:255'],
            'role' => ['required', Rule::in(self::ALL_ROLES)],
        ]);

        if (
            $user->isSuperAdmin()
            && $validated['role'] !== 'super_admin'
            && User::where('role', 'super_admin')->where('is_admin', true)->count() <= 1
        ) {
            return response()->json([
                'message' => 'Cannot demote the only remaining Super Admin.',
            ], 422);
        }

        $user->name = $validated['name'];
        $user->email = strtolower(trim($validated['email']));
        if (! empty($validated['password'])) {
            $user->password = Hash::make($validated['password']);
        }

        $isCmsRole = in_array($validated['role'], self::CMS_ROLES, true);
        $user->setAdmin($isCmsRole)->setRole($validated['role']);
        $user->save();

        if (! $isCmsRole) {
            $user->tokens()->delete();
        }

        return response()->json([
            'message' => 'User updated successfully.',
            'user' => $this->formatUser($user),
        ]);
    }

    public function toggleAccess(Request $request, User $user)
    {
        if ($request->user()->id === $user->id) {
            return response()->json([
                'message' => 'You cannot suspend your own account.',
            ], 422);
        }

        if (
            $user->isSuperAdmin()
            && User::where('role', 'super_admin')->where('is_admin', true)->count() <= 1
        ) {
            return response()->json([
                'message' => 'Cannot suspend the only remaining Super Admin.',
            ], 422);
        }

        $nextStatus = ! (bool) $user->is_admin;
        $user->setAdmin($nextStatus);
        if ($nextStatus && (! $user->role || $user->role === 'user')) {
            $user->setRole('editor');
        }
        $user->save();

        if (! $nextStatus) {
            $user->tokens()->delete();
        }

        return response()->json([
            'message' => $nextStatus ? 'CMS access restored.' : 'CMS access suspended and sessions revoked.',
            'user' => $this->formatUser($user),
        ]);
    }

    public function revokeSessions(User $user)
    {
        $deleted = $user->tokens()->delete();

        return response()->json([
            'message' => "Revoked {$deleted} active session(s) for {$user->email}.",
            'revoked_count' => $deleted,
        ]);
    }

    public function destroy(Request $request, User $user)
    {
        if ($request->user()->id === $user->id) {
            return response()->json([
                'message' => 'You cannot delete your own account.',
            ], 422);
        }

        if (
            $user->isSuperAdmin()
            && User::where('role', 'super_admin')->where('is_admin', true)->count() <= 1
        ) {
            return response()->json([
                'message' => 'Cannot delete the only remaining Super Admin.',
            ], 422);
        }

        $user->tokens()->delete();
        $user->delete();

        return response()->json(['message' => 'User deleted successfully.']);
    }

    public function systemHealth()
    {
        $dbStatus = 'ok';
        try {
            DB::connection()->getPdo();
        } catch (\Throwable) {
            $dbStatus = 'error';
        }

        return response()->json([
            'php_version' => PHP_VERSION,
            'laravel_version' => app()->version(),
            'environment' => app()->environment(),
            'debug_mode' => (bool) config('app.debug'),
            'db_connection' => config('database.default'),
            'db_status' => $dbStatus,
            'cache_driver' => config('cache.default'),
            'active_tokens_total' => PersonalAccessToken::count(),
            'total_users' => User::count(),
        ]);
    }

    public function clearCache()
    {
        Artisan::call('config:clear');
        Artisan::call('route:clear');
        Artisan::call('view:clear');

        return response()->json([
            'message' => 'Application config, route, and view caches cleared.',
        ]);
    }
}
