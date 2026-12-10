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
            $today = now('Asia/Kolkata')->toDateString();
            $query->published()
                  ->where(function ($q) use ($today) {
                      $q->whereNull('start_date')->orWhere('start_date', '<=', $today);
                  })
                  ->where(function ($q) use ($today) {
                      $q->whereNull('end_date')->orWhere('end_date', '>=', $today);
                  });
        }

        return $query->orderByRaw("CASE priority WHEN 'urgent' THEN 0 WHEN 'high' THEN 1 ELSE 2 END ASC")
                     ->orderBy('is_live', 'desc')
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
            'title_hi' => 'nullable|string|max:255',
            'description' => 'required|string|max:5000',
            'message_hi' => 'nullable|string|max:5000',
            'programme_name' => 'nullable|string|max:255',
            'location' => 'nullable|string|max:255',
            'image_url' => 'nullable|string|max:1000',
            'priority' => 'required|string|in:normal,high,urgent',
            'category' => 'required|string|in:Announcement,Notice,Event Update,News',
            'link_url' => 'nullable|string|max:500',
            'live_url' => 'nullable|url|max:1000',
            'is_live' => 'nullable|boolean',
            'display_ticker' => 'nullable|boolean',
            'display_card' => 'nullable|boolean',
            'display_popup' => 'nullable|boolean',
            'popup_frequency_hours' => 'nullable|integer|min:1|max:720',
            'target_pages' => 'nullable|array',
            'target_pages.*' => 'string|max:100',
            'campaign_key' => 'nullable|string|max:120',
            'link_text' => 'nullable|string|max:100',
            'is_featured' => 'nullable|boolean',
            'status' => 'required|string|in:published,draft,archived',
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date|after_or_equal:start_date',
            'display_order' => 'nullable|integer',
        ]);

        $validated['title'] = strip_tags(trim($validated['title']));
        if (empty($validated['campaign_key'])) {
            $validated['campaign_key'] = 'ann-' . \Illuminate\Support\Str::slug($validated['title']) . '-' . time();
        }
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
            'title_hi' => 'nullable|string|max:255',
            'description' => 'required|string|max:5000',
            'message_hi' => 'nullable|string|max:5000',
            'programme_name' => 'nullable|string|max:255',
            'location' => 'nullable|string|max:255',
            'image_url' => 'nullable|string|max:1000',
            'priority' => 'required|string|in:normal,high,urgent',
            'category' => 'required|string|in:Announcement,Notice,Event Update,News',
            'link_url' => 'nullable|string|max:500',
            'live_url' => 'nullable|url|max:1000',
            'is_live' => 'nullable|boolean',
            'display_ticker' => 'nullable|boolean',
            'display_card' => 'nullable|boolean',
            'display_popup' => 'nullable|boolean',
            'popup_frequency_hours' => 'nullable|integer|min:1|max:720',
            'target_pages' => 'nullable|array',
            'target_pages.*' => 'string|max:100',
            'campaign_key' => 'nullable|string|max:120',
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

    public function uploadPoster(Request $request)
    {
        $request->validate([
            'poster' => 'required|image|mimes:jpeg,jpg,png,webp|max:5120',
        ]);

        $path = $request->file('poster')->store('announcements', 'public');
        return response()->json([
            'image_url' => '/storage/' . $path,
        ]);
    }
}
