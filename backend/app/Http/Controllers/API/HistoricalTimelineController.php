<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\HistoricalTimeline;
use App\Models\AdminActivityLog;
use Illuminate\Http\Request;

class HistoricalTimelineController extends Controller
{
    public function index(Request $request)
    {
        $query = HistoricalTimeline::query();

        $user = auth('sanctum')->user();
        if (! ($user && $user->isAdmin())) {
            $query->published();
        }

        return $query->orderBy('display_order', 'asc')
                     ->orderBy('year', 'asc')
                     ->get();
    }

    public function show(HistoricalTimeline $timeline)
    {
        return response()->json($timeline);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'year' => 'required|string|max:16',
            'title' => 'required|string|min:2|max:255',
            'description' => 'required|string|max:5000',
            'category' => 'nullable|string|max:50',
            'image_url' => 'nullable|string|max:500',
            'is_published' => 'nullable|boolean',
            'display_order' => 'nullable|integer',
        ]);

        $validated['title'] = strip_tags(trim($validated['title']));
        $timeline = HistoricalTimeline::create($validated);

        AdminActivityLog::create([
            'user_id' => auth('sanctum')->id(),
            'action' => 'create',
            'module' => 'timeline',
            'description' => "Added historical milestone: {$timeline->year} - {$timeline->title}",
            'ip_address' => $request->ip(),
        ]);

        return response()->json($timeline, 201);
    }

    public function update(Request $request, HistoricalTimeline $timeline)
    {
        $validated = $request->validate([
            'year' => 'required|string|max:16',
            'title' => 'required|string|min:2|max:255',
            'description' => 'required|string|max:5000',
            'category' => 'nullable|string|max:50',
            'image_url' => 'nullable|string|max:500',
            'is_published' => 'nullable|boolean',
            'display_order' => 'nullable|integer',
        ]);

        $validated['title'] = strip_tags(trim($validated['title']));
        $timeline->update($validated);

        AdminActivityLog::create([
            'user_id' => auth('sanctum')->id(),
            'action' => 'update',
            'module' => 'timeline',
            'description' => "Updated milestone: {$timeline->year} - {$timeline->title}",
            'ip_address' => $request->ip(),
        ]);

        return response()->json($timeline);
    }

    public function destroy(Request $request, HistoricalTimeline $timeline)
    {
        $title = "{$timeline->year} - {$timeline->title}";
        $timeline->delete();

        AdminActivityLog::create([
            'user_id' => auth('sanctum')->id(),
            'action' => 'delete',
            'module' => 'timeline',
            'description' => "Deleted milestone: {$title}",
            'ip_address' => $request->ip(),
        ]);

        return response()->json(['message' => 'Milestone deleted successfully']);
    }
}
