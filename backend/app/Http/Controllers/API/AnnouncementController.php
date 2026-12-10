<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Announcement;
use App\Models\AdminActivityLog;
use Illuminate\Http\Request;

class AnnouncementController extends Controller
{
    public function index(Request $request)
    {
        $query = Announcement::query();

        $user = auth('sanctum')->user();
        $isAdmin = $user && $user->isAdmin();

        if (! $isAdmin) {
            $query->published()
                  ->where(function ($q) {
                      $q->whereNull('start_date')->orWhere('start_date', '<=', now()->toDateString());
                  })
                  ->where(function ($q) {
                      $q->whereNull('end_date')->orWhere('end_date', '>=', now()->toDateString());
                  });
        }

        return $query->orderBy('is_live', 'desc')
                     ->orderBy('is_featured', 'desc')
                     ->orderBy('display_order', 'asc')
                     ->orderBy('created_at', 'desc')
                     ->get();
    }

    public function show(Announcement $announcement)
    {
        return response()->json($announcement);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|min:2|max:255',
            'description' => 'required|string|max:5000',
            'image_url' => 'nullable|string|max:1000',
            'priority' => 'required|string|in:normal,high,urgent',
            'category' => 'required|string|in:Announcement,Notice,Event Update,News',
            'link_url' => 'nullable|url|max:500',
            'live_url' => 'nullable|url|max:1000',
            'is_live' => 'nullable|boolean',
            'link_text' => 'nullable|string|max:100',
            'is_featured' => 'nullable|boolean',
            'status' => 'required|string|in:published,draft,archived',
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date|after_or_equal:start_date',
            'display_order' => 'nullable|integer',
        ]);

        $validated['title'] = strip_tags(trim($validated['title']));
        $announcement = Announcement::create($validated);

        AdminActivityLog::create([
            'user_id' => auth('sanctum')->id(),
            'action' => 'create',
            'module' => 'announcements',
            'description' => "Created announcement: {$announcement->title}",
            'ip_address' => $request->ip(),
        ]);

        return response()->json($announcement, 201);
    }

    public function update(Request $request, Announcement $announcement)
    {
        $validated = $request->validate([
            'title' => 'required|string|min:2|max:255',
            'description' => 'required|string|max:5000',
            'image_url' => 'nullable|string|max:1000',
            'priority' => 'required|string|in:normal,high,urgent',
            'category' => 'required|string|in:Announcement,Notice,Event Update,News',
            'link_url' => 'nullable|url|max:500',
            'live_url' => 'nullable|url|max:1000',
            'is_live' => 'nullable|boolean',
            'link_text' => 'nullable|string|max:100',
            'is_featured' => 'nullable|boolean',
            'status' => 'required|string|in:published,draft,archived',
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date|after_or_equal:start_date',
            'display_order' => 'nullable|integer',
        ]);

        $validated['title'] = strip_tags(trim($validated['title']));
        $announcement->update($validated);

        AdminActivityLog::create([
            'user_id' => auth('sanctum')->id(),
            'action' => 'update',
            'module' => 'announcements',
            'description' => "Updated announcement: {$announcement->title}",
            'ip_address' => $request->ip(),
        ]);

        return response()->json($announcement);
    }

    public function destroy(Request $request, Announcement $announcement)
    {
        $title = $announcement->title;
        $announcement->delete();

        AdminActivityLog::create([
            'user_id' => auth('sanctum')->id(),
            'action' => 'delete',
            'module' => 'announcements',
            'description' => "Deleted announcement: {$title}",
            'ip_address' => $request->ip(),
        ]);

        return response()->json(['message' => 'Announcement deleted successfully']);
    }
}
