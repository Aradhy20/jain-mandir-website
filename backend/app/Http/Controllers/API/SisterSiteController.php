<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\AdminActivityLog;
use App\Models\SisterSite;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class SisterSiteController extends Controller
{
    public function index()
    {
        $user = auth('sanctum')->user();
        $isAdmin = $user && $user->isAdmin();

        $query = SisterSite::query();
        if (! $isAdmin) {
            $query->published();
        }

        return $query->orderBy('sort_order', 'asc')
                     ->orderBy('id', 'asc')
                     ->get();
    }

    public function show($idOrSlug)
    {
        $site = is_numeric($idOrSlug)
            ? SisterSite::findOrFail($idOrSlug)
            : SisterSite::where('slug', $idOrSlug)->firstOrFail();

        return response()->json($site);
    }

    public function store(Request $request)
    {
        $validated = $this->validateSite($request);
        $validated['slug'] = Str::slug($validated['name']) . '-' . time();

        $site = SisterSite::create($validated);

        AdminActivityLog::create([
            'user_id' => auth('sanctum')->id(),
            'action' => 'create',
            'module' => 'sister_sites',
            'description' => "Created sister site: {$site->name}",
            'ip_address' => $request->ip(),
        ]);

        return response()->json($site, 201);
    }

    public function update(Request $request, SisterSite $sisterSite)
    {
        $validated = $this->validateSite($request);
        $sisterSite->update($validated);

        AdminActivityLog::create([
            'user_id' => auth('sanctum')->id(),
            'action' => 'update',
            'module' => 'sister_sites',
            'description' => "Updated sister site: {$sisterSite->name}",
            'ip_address' => $request->ip(),
        ]);

        return response()->json($sisterSite);
    }

    public function destroy(Request $request, SisterSite $sisterSite)
    {
        $name = $sisterSite->name;
        $sisterSite->delete();

        AdminActivityLog::create([
            'user_id' => auth('sanctum')->id(),
            'action' => 'delete',
            'module' => 'sister_sites',
            'description' => "Deleted sister site: {$name}",
            'ip_address' => $request->ip(),
        ]);

        return response()->json(['message' => 'Sister site deleted successfully']);
    }

    private function validateSite(Request $request): array
    {
        $safeUrlRule = function ($attribute, $value, $fail) {
            if ($value === null || $value === '') {
                return;
            }
            if (str_starts_with($value, '/')) {
                return;
            }
            if (! filter_var($value, FILTER_VALIDATE_URL) || ! in_array(parse_url($value, PHP_URL_SCHEME), ['http', 'https'], true)) {
                $fail("The {$attribute} must be a valid https:// URL or local / path.");
            }
        };

        $validated = $request->validate([
            'name' => 'required|string|min:2|max:255',
            'name_hi' => 'nullable|string|max:255',
            'location' => 'nullable|string|max:255',
            'description' => 'required|string|max:5000',
            'description_hi' => 'nullable|string|max:5000',
            'image_url' => ['nullable', 'string', 'max:1000', $safeUrlRule],
            'contact_phone' => 'nullable|string|max:100',
            'map_url' => ['nullable', 'string', 'max:1000', $safeUrlRule],
            'website_url' => ['nullable', 'string', 'max:1000', $safeUrlRule],
            'sort_order' => 'nullable|integer',
            'is_published' => 'nullable|boolean',
        ]);

        foreach (['name', 'name_hi', 'location', 'description', 'description_hi', 'contact_phone'] as $field) {
            if (isset($validated[$field]) && is_string($validated[$field])) {
                $validated[$field] = strip_tags(trim($validated[$field]));
            }
        }

        return $validated;
    }
}
