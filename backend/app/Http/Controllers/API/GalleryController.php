<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\GalleryItem;
use Illuminate\Http\Request;

class GalleryController extends Controller
{
    /**
     * Public index lists only verified and published items.
     * Administrators can see all items or filter.
     */
    public function index(Request $request)
    {
        $user = auth('sanctum')->user();
        $isAdmin = $user && $user->isAdmin();

        $query = GalleryItem::query();

        if (!$isAdmin) {
            $query->where('is_verified', true)
                  ->where('is_published', true);
        } else {
            if ($request->has('verified')) {
                $query->where('is_verified', filter_var($request->query('verified'), FILTER_VALIDATE_BOOLEAN));
            }
            if ($request->has('status')) {
                $status = $request->query('status');
                if ($status === 'published') {
                    $query->where('is_published', true);
                } elseif ($status === 'draft') {
                    $query->where('is_published', false);
                }
            }
        }

        if ($request->filled('category') && $request->query('category') !== 'all') {
            $query->where('category', $request->query('category'));
        }

        if ($request->filled('search')) {
            $term = '%' . str_replace(['%', '_'], ['\\%', '\\_'], $request->query('search')) . '%';
            $query->where(function ($q) use ($term) {
                $q->where('title', 'like', $term)
                  ->orWhere('description', 'like', $term)
                  ->orWhere('attribution', 'like', $term);
            });
        }

        return $query->orderBy('created_at', 'desc')->get();
    }

    /**
     * Store a verified photograph record. Protected: Admin only.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'nullable|string|max:255',
            'image_url' => [
                'required',
                'string',
                'max:2048',
                function ($attribute, $value, $fail) {
                    if (str_starts_with($value, '/')) {
                        return; // valid local path
                    }
                    if (!filter_var($value, FILTER_VALIDATE_URL) || !in_array(parse_url($value, PHP_URL_SCHEME), ['http', 'https'])) {
                        $fail('The image URL must be a valid http/https URL or local asset path.');
                    }
                }
            ],
            'media_type' => 'nullable|string|in:image,video',
            'video_url' => 'nullable|string|max:1000',
            'category' => 'nullable|string|max:100',
            'description' => 'nullable|string|max:2000',
            'source_url' => 'nullable|url|max:2048',
            'attribution' => 'nullable|string|max:255',
            'license_status' => 'nullable|string|max:100',
            'alt_text' => 'nullable|string|max:255',
            'is_verified' => 'nullable|boolean',
            'is_published' => 'nullable|boolean',
            'is_homepage' => 'nullable|boolean',
        ]);

        foreach (['title', 'category', 'description', 'attribution', 'license_status', 'alt_text'] as $field) {
            if (isset($validated[$field])) {
                $validated[$field] = strip_tags(trim($validated[$field]));
            }
        }

        $item = GalleryItem::create($validated);

        return response()->json($item, 201);
    }

    /**
     * Display a specific photo record.
     */
    public function show(GalleryItem $galleryItem)
    {
        $user = auth('sanctum')->user();
        $isAdmin = $user && $user->isAdmin();

        if (!$isAdmin && (!$galleryItem->is_verified || !$galleryItem->is_published)) {
            abort(404, 'Photo record not found or unverified.');
        }

        return $galleryItem;
    }

    /**
     * Update photo record. Protected: Admin only.
     */
    public function update(Request $request, GalleryItem $galleryItem)
    {
        $validated = $request->validate([
            'title' => 'nullable|string|max:255',
            'image_url' => [
                'sometimes',
                'required',
                'string',
                'max:2048',
                function ($attribute, $value, $fail) {
                    if (str_starts_with($value, '/')) {
                        return;
                    }
                    if (!filter_var($value, FILTER_VALIDATE_URL) || !in_array(parse_url($value, PHP_URL_SCHEME), ['http', 'https'])) {
                        $fail('The image URL must be a valid http/https URL or local asset path.');
                    }
                }
            ],
            'category' => 'nullable|string|max:100',
            'description' => 'nullable|string|max:2000',
            'source_url' => 'nullable|url|max:2048',
            'attribution' => 'nullable|string|max:255',
            'license_status' => 'nullable|string|max:100',
            'alt_text' => 'nullable|string|max:255',
            'is_verified' => 'nullable|boolean',
            'is_published' => 'nullable|boolean',
            'is_homepage' => 'nullable|boolean',
        ]);

        foreach (['title', 'category', 'description', 'attribution', 'license_status', 'alt_text'] as $field) {
            if (isset($validated[$field])) {
                $validated[$field] = strip_tags(trim($validated[$field]));
            }
        }

        $galleryItem->update($validated);

        return response()->json($galleryItem);
    }

    /**
     * Delete photo record. Protected: Admin only.
     */
    public function destroy(GalleryItem $galleryItem)
    {
        $galleryItem->delete();
        return response()->json(null, 204);
    }
}
