<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;

class UserManagementController extends Controller
{
    private const CMS_ROLES = ['super_admin', 'admin', 'editor'];

    public function index()
    {
        $users = User::query()
            ->select(['id', 'name', 'email', 'is_admin', 'role', 'created_at', 'updated_at'])
            ->orderBy('id')
            ->get()
            ->map(function (User $u) {
                return [
                    'id' => $u->id,
                    'name' => $u->name,
                    'email' => $u->email,
                    'is_admin' => (bool) $u->is_admin,
                    'role' => $u->role ?? ($u->is_admin ? 'admin' : 'user'),
                    'is_super_admin' => $u->isSuperAdmin(),
                    'created_at' => $u->created_at,
                ];
            });

        return response()->json(['users' => $users]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'string', 'min:8', 'max:255'],
            'role' => ['required', Rule::in(self::CMS_ROLES)],
        ]);

        $user = new User([
            'name' => $validated['name'],
            'email' => strtolower(trim($validated['email'])),
            'password' => Hash::make($validated['password']),
        ]);

        $user->setAdmin(true)->setRole($validated['role']);
        $user->save();

        return response()->json([
            'message' => 'User created successfully.',
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'is_admin' => (bool) $user->is_admin,
                'role' => $user->role,
                'is_super_admin' => $user->isSuperAdmin(),
                'created_at' => $user->created_at,
            ],
        ], 201);
    }

    public function update(Request $request, User $user)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', Rule::unique('users', 'email')->ignore($user->id)],
            'password' => ['nullable', 'string', 'min:8', 'max:255'],
            'role' => ['required', Rule::in(array_merge(self::CMS_ROLES, ['user']))],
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
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'is_admin' => (bool) $user->is_admin,
                'role' => $user->role,
                'is_super_admin' => $user->isSuperAdmin(),
                'created_at' => $user->created_at,
            ],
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
}
