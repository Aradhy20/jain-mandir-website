<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\HomepageSection;
use App\Models\AdminActivityLog;
use Illuminate\Http\Request;

class HomepageSectionController extends Controller
{
    public function index(Request $request)
    {
        $query = HomepageSection::query();

        $user = auth('sanctum')->user();
        if (! ($user && $user->isAdmin())) {
            $query->where('is_visible', true);
        }

        return $query->orderBy('display_order', 'asc')->get();
    }

    public function show(HomepageSection $homepageSection)
    {
        return response()->json($homepageSection);
    }

    public function update(Request $request, HomepageSection $homepageSection)
    {
        $validated = $request->validate([
            'title' => 'sometimes|string|max:255',
            'subtitle' => 'nullable|string|max:500',
            'is_visible' => 'sometimes|boolean',
            'display_order' => 'sometimes|integer',
            'settings' => 'nullable|array',
        ]);

        $homepageSection->update($validated);

        AdminActivityLog::create([
            'user_id' => auth('sanctum')->id(),
            'action' => 'update',
            'module' => 'homepage_sections',
            'description' => "Updated section: {$homepageSection->section_key}",
            'ip_address' => $request->ip(),
        ]);

        return response()->json($homepageSection);
    }

    public function toggleVisibility(Request $request, HomepageSection $homepageSection)
    {
        $homepageSection->update(['is_visible' => ! $homepageSection->is_visible]);

        AdminActivityLog::create([
            'user_id' => auth('sanctum')->id(),
            'action' => 'toggle',
            'module' => 'homepage_sections',
            'description' => "Toggled section {$homepageSection->section_key} to " . ($homepageSection->is_visible ? 'visible' : 'hidden'),
            'ip_address' => $request->ip(),
        ]);

        return response()->json($homepageSection);
    }
}
