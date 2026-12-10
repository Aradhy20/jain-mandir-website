<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\AdminActivityLog;
use App\Models\JambudweepLandmark;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class JambudweepLandmarkController extends Controller
{
    public function index(Request $request)
    {
        $query = JambudweepLandmark::query();

        if ($request->boolean('featured_only')) {
            $query->where('is_featured', true);
        }

        if ($request->boolean('tour_only')) {
            $query->where('tour_enabled', true);
        }

        if ($request->filled('zone') && $request->query('zone') !== 'all') {
            $query->where('tour_zone', $request->query('zone'));
        }

        if ($request->filled('category') && $request->query('category') !== 'all') {
            $query->where('category', $request->query('category'));
        }

        if ($request->filled('status') && $request->query('status') !== 'all') {
            $query->where('status', $request->query('status'));
        }

        return $query->orderBy('display_order', 'asc')->get();
    }

    public function show($idOrSlug)
    {
        $landmark = is_numeric($idOrSlug)
            ? JambudweepLandmark::findOrFail($idOrSlug)
            : JambudweepLandmark::where('slug', $idOrSlug)->firstOrFail();

        return response()->json($landmark);
    }

    public function store(Request $request)
    {
        $validated = $this->validateLandmark($request);
        $validated['slug'] = Str::slug($validated['name']) . '-' . time();

        $landmark = JambudweepLandmark::create($validated);

        AdminActivityLog::create([
            'user_id' => auth('sanctum')->id(),
            'action' => 'create',
            'module' => 'landmarks',
            'description' => "Created landmark: {$landmark->name}",
            'ip_address' => $request->ip(),
        ]);

        return response()->json($landmark, 201);
    }

    public function update(Request $request, JambudweepLandmark $landmark)
    {
        $validated = $this->validateLandmark($request);
        $landmark->update($validated);

        AdminActivityLog::create([
            'user_id' => auth('sanctum')->id(),
            'action' => 'update',
            'module' => 'landmarks',
            'description' => "Updated landmark: {$landmark->name}",
            'ip_address' => $request->ip(),
        ]);

        return response()->json($landmark);
    }

    public function destroy(Request $request, JambudweepLandmark $landmark)
    {
        $name = $landmark->name;
        $landmark->delete();

        AdminActivityLog::create([
            'user_id' => auth('sanctum')->id(),
            'action' => 'delete',
            'module' => 'landmarks',
            'description' => "Deleted landmark: {$name}",
            'ip_address' => $request->ip(),
        ]);

        return response()->json(['message' => 'Landmark deleted successfully']);
    }

    private function validateLandmark(Request $request): array
    {
        // Support frontend alias fields gracefully if submitted
        if (! $request->filled('hindi_name') && $request->filled('name_hindi')) {
            $request->merge(['hindi_name' => $request->input('name_hindi')]);
        }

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
            'hindi_name' => 'nullable|string|max:255',
            'category' => 'nullable|string|max:60',
            'short_description' => 'required|string|max:1000',
            'short_description_hi' => 'nullable|string|max:1000',
            'full_description' => 'nullable|string|max:65535',
            'full_description_hi' => 'nullable|string|max:65535',
            'architectural_significance' => 'nullable|string|max:5000',
            'cosmology_reference' => 'nullable|string|max:5000',
            'image_url' => ['nullable', 'string', 'max:500', $safeUrlRule],
            'image_alt_en' => 'nullable|string|max:255',
            'image_alt_hi' => 'nullable|string|max:255',
            'is_featured' => 'nullable|boolean',
            'tour_enabled' => 'nullable|boolean',
            'tour_zone' => 'nullable|string|max:120',
            'location' => 'nullable|string|max:255',
            'map_x' => 'nullable|numeric|min:0|max:100',
            'map_y' => 'nullable|numeric|min:0|max:100',
            'panorama_url' => ['nullable', 'string', 'max:500', $safeUrlRule],
            'is_360_verified' => 'nullable|boolean',
            'gallery_images' => 'nullable|array',
            'gallery_images.*' => ['string', 'max:500', $safeUrlRule],
            'video_id' => 'nullable|string|max:32|regex:/^[A-Za-z0-9_-]*$/',
            'source_attribution' => 'nullable|string|max:255',
            'image_credit' => 'nullable|string|max:255',
            'verified_notes' => 'nullable|string|max:2000',
            'display_order' => 'nullable|integer',
            'status' => 'nullable|string|in:published,pending,draft',
            'temple_number' => 'nullable|integer|min:1|max:50',
        ]);

        // Never mark equirectangular 360 true if no verified panorama URL exists
        if (empty($validated['panorama_url'])) {
            $validated['is_360_verified'] = false;
        }

        foreach ([
            'name', 'hindi_name', 'short_description', 'short_description_hi',
            'full_description', 'full_description_hi',
            'architectural_significance', 'cosmology_reference',
            'image_alt_en', 'image_alt_hi', 'location',
            'tour_zone', 'source_attribution', 'image_credit', 'verified_notes',
        ] as $field) {
            if (array_key_exists($field, $validated) && is_string($validated[$field])) {
                $validated[$field] = strip_tags(trim($validated[$field]));
            }
        }

        return $validated;
    }
}
