<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\DevotionalVideo;
use App\Models\AdminActivityLog;
use App\Services\YouTubeIntegrationService;
use App\Services\YouTubeUrlParser;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class DevotionalVideoController extends Controller
{
    /**
     * Allowed video categories.
     */
    public const CATEGORIES = [
        'Bhajan',
        'Jain Bhajan',
        'Bhajan by Gyanmati Mataji',
        'Bhajans Dedicated to Gyanmati Mataji',
        'Songs Written by Aryika Chandnamati Mataji',
        'Gyanmati Mataji — Pravachan & Recitations',
        'Jain Stuti & Aarti',
        'Jambudweep and Hastinapur Devotional Songs',
        'General Jain Bhajans',
        'Pravachan',
        'Gyanmati Mataji Pravachan',
        'Gyanmati Mataji – Special Programmes',
        'Special Religious Programmes',
        'Jambudweep Hastinapur Events',
        'Jambudweep & Hastinapur',
        'Jain Stavan',
        'Jain Aarti',
        'Jain Dharm and Jain Philosophy',
        'Jain Philosophy',
        'Jambudweep History',
        'Terahdweep and Jain Cosmology',
        'Temple Darshan',
        'Temple Darshan Videos',
        'Virtual Tour',
        'Jain Heritage',
        'Religious Ceremony',
        'Educational Video',
        'Gyananjali Mahotsav',
        'Spiritual Discourse',
        'Institutional Videos',
        'Other Institutional Videos',
        'Other Channel Videos',
        'Special Religious Events',
    ];

    /**
     * Parse and strictly validate YouTube URLs.
     */
    public static function extractYouTubeVideoId(string $url): ?string
    {
        return YouTubeUrlParser::extractVideoId($url);
    }

    /**
     * Public listing with search & category filtering.
     */
    public function index(Request $request)
    {
        $query = DevotionalVideo::query();

        $user = auth('sanctum')->user();
        $isAdmin = $user && $user->isAdmin();

        if (! $isAdmin) {
            $query->published();
        }

        if ($request->filled('category') && $request->category !== 'All') {
            $query->where('category', $request->category);
        }

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        if ($request->filled('search')) {
            $search = '%' . strip_tags($request->search) . '%';
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', $search)
                  ->orWhere('title_hi', 'like', $search)
                  ->orWhere('description', 'like', $search)
                  ->orWhere('performer', 'like', $search)
                  ->orWhere('singer', 'like', $search)
                  ->orWhere('lyricist', 'like', $search)
                  ->orWhere('attribution', 'like', $search);
            });
        }

        if ($request->filled('language') && $request->language !== 'All') {
            $query->where('language', $request->language);
        }

        if ($request->filled('singer') && $request->singer !== 'All') {
            $singerVal = strip_tags($request->singer);
            $query->where(function ($q) use ($singerVal) {
                $q->where('singer', $singerVal)->orWhere('performer', $singerVal);
            });
        }

        if ($request->boolean('homepage_only')) {
            $query->where('is_homepage', true);
        }

        $query->orderBy('display_order', 'asc')
              ->orderBy('created_at', 'desc');

        if ($request->boolean('paginate')) {
            return $query->paginate($request->integer('per_page', 24));
        }

        return response()->json($query->get());
    }

    /**
     * Get the featured Bhajan of the Day.
     */
    public function featuredBhajan()
    {
        $bhajan = DevotionalVideo::published()
            ->where('is_bhajan_of_the_day', true)
            ->first();

        // Fallback to highest priority featured bhajan if none explicitly marked
        if (! $bhajan) {
            $bhajan = DevotionalVideo::published()
                ->whereIn('category', [
                    'Bhajans Dedicated to Gyanmati Mataji',
                    'Bhajan by Gyanmati Mataji',
                    'Songs Written by Aryika Chandnamati Mataji',
                    'Jain Bhajan',
                    'Bhajan',
                    'Jain Stavan'
                ])
                ->where('is_featured', true)
                ->first()
                ?? DevotionalVideo::published()
                    ->whereIn('category', [
                        'Bhajans Dedicated to Gyanmati Mataji',
                        'Bhajan by Gyanmati Mataji',
                        'Songs Written by Aryika Chandnamati Mataji',
                        'Jain Bhajan',
                        'Bhajan',
                        'Jain Stavan'
                    ])
                    ->first();
        }

        return response()->json($bhajan);
    }

    /**
     * Get latest Pravachans & Spiritual Teachings.
     */
    public function pravachans(Request $request)
    {
        $pravachans = DevotionalVideo::published()
            ->whereIn('category', [
                'Gyanmati Mataji Pravachan',
                'Pravachan',
                'Spiritual Discourse',
                'Jain Dharm and Jain Philosophy',
                'Jain Philosophy',
                'Gyanmati Mataji – Special Programmes',
                'Special Religious Programmes',
                'Jambudweep & Hastinapur',
                'Jambudweep Hastinapur Events',
                'Jambudweep History',
            ])
            ->orderBy('is_featured', 'desc')
            ->orderBy('display_order', 'asc')
            ->orderBy('created_at', 'desc')
            ->take($request->integer('limit', 8))
            ->get();

        return response()->json($pravachans);
    }

    /**
     * Public show single video.
     */
    public function show(DevotionalVideo $video)
    {
        $user = auth('sanctum')->user();
        $isAdmin = $user && $user->isAdmin();

        if (! $isAdmin && ($video->status !== 'published' || ! $video->is_verified)) {
            abort(404, 'Video not found');
        }

        return response()->json($video);
    }

    /**
     * Admin: Fetch real YouTube metadata from oEmbed/API for preview & autofill.
     */
    public function lookupMetadata(Request $request, YouTubeIntegrationService $youtubeService)
    {
        $request->validate([
            'youtube_url' => 'required|string|max:500',
        ]);

        $metadata = $youtubeService->fetchVideoMetadata($request->input('youtube_url'));
        if (! ($metadata['success'] ?? false)) {
            return response()->json([
                'success' => false,
                'video_id' => $metadata['video_id'] ?? null,
                'message' => $metadata['error'] ?? 'Metadata could not be verified. Save as draft for manual review.',
                'data' => $metadata,
            ], isset($metadata['video_id']) ? 200 : 422);
        }

        $metadata['already_exists'] = DevotionalVideo::where('video_id', $metadata['video_id'])->exists();

        return response()->json([
            'success' => true,
            'data' => $metadata,
        ]);
    }

    /**
     * Admin create video.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|min:2|max:255',
            'title_hi' => 'nullable|string|max:255',
            'youtube_url' => 'required|string|max:500',
            'source_url' => 'nullable|string|max:500',
            'source_type' => 'nullable|string|in:manual,oembed,channel_rss',
            'category' => 'required|string|in:' . implode(',', self::CATEGORIES),
            'description' => 'nullable|string|max:5000',
            'performer' => 'nullable|string|max:150',
            'singer' => 'nullable|string|max:150',
            'lyricist' => 'nullable|string|max:150',
            'composer' => 'nullable|string|max:150',
            'dedicated_to' => 'nullable|string|max:150',
            'language' => 'nullable|string|max:40',
            'attribution' => 'nullable|string|max:255',
            'attribution_status' => 'nullable|string|in:verified,community_attributed,unverified',
            'rights_status' => 'nullable|string|in:youtube_embed_permitted,external_link_only,institutional_permission',
            'classification' => 'nullable|string|in:A,B,C,D,E,F,G',
            'channel_id' => 'nullable|string|max:64',
            'duration' => 'nullable|string|max:32',
            'thumbnail_url' => 'nullable|url|max:500',
            'is_featured' => 'nullable|boolean',
            'is_bhajan_of_the_day' => 'nullable|boolean',
            'is_homepage' => 'nullable|boolean',
            'is_verified' => 'nullable|boolean',
            'status' => 'required|string|in:published,draft',
            'display_order' => 'nullable|integer',
        ]);

        $videoId = YouTubeUrlParser::extractVideoId($validated['youtube_url']);
        if (! $videoId) {
            throw ValidationException::withMessages([
                'youtube_url' => ['Please provide a valid YouTube URL (youtube.com, youtu.be, shorts, or embed).']
            ]);
        }

        if (DevotionalVideo::where('video_id', $videoId)->exists()) {
            throw ValidationException::withMessages([
                'youtube_url' => ["This YouTube video (ID: {$videoId}) is already in the library."]
            ]);
        }

        $isVerified = array_key_exists('is_verified', $validated) ? (bool) $validated['is_verified'] : true;
        if (! $isVerified) {
            // Never let unverified videos become featured/homepage content or auto-published
            $validated['is_featured'] = false;
            $validated['is_homepage'] = false;
            $validated['is_bhajan_of_the_day'] = false;
            $validated['status'] = 'draft';
        }

        $validated['is_verified'] = $isVerified;
        $validated['title'] = strip_tags(trim($validated['title']));
        $validated['video_id'] = $videoId;
        $validated['source_url'] = $validated['source_url'] ?? trim($validated['youtube_url']);
        if (empty($validated['thumbnail_url'])) {
            $validated['thumbnail_url'] = YouTubeUrlParser::generateThumbnailUrl($videoId);
        }

        if (! empty($validated['is_bhajan_of_the_day'])) {
            DevotionalVideo::where('is_bhajan_of_the_day', true)->update(['is_bhajan_of_the_day' => false]);
        }

        $validated['published_at'] = ($validated['status'] === 'published') ? now() : null;

        $video = DevotionalVideo::create($validated);

        AdminActivityLog::create([
            'user_id' => auth('sanctum')->id(),
            'action' => 'create',
            'module' => 'videos',
            'description' => "Added video: {$video->title} ({$video->category})",
            'ip_address' => $request->ip(),
        ]);

        return response()->json($video, 201);
    }

    /**
     * Admin update video.
     */
    public function update(Request $request, DevotionalVideo $video)
    {
        $validated = $request->validate([
            'title' => 'required|string|min:2|max:255',
            'title_hi' => 'nullable|string|max:255',
            'youtube_url' => 'required|string|max:500',
            'source_url' => 'nullable|string|max:500',
            'category' => 'required|string|in:' . implode(',', self::CATEGORIES),
            'description' => 'nullable|string|max:5000',
            'performer' => 'nullable|string|max:150',
            'singer' => 'nullable|string|max:150',
            'lyricist' => 'nullable|string|max:150',
            'composer' => 'nullable|string|max:150',
            'dedicated_to' => 'nullable|string|max:150',
            'language' => 'nullable|string|max:40',
            'attribution' => 'nullable|string|max:255',
            'attribution_status' => 'nullable|string|in:verified,community_attributed,unverified',
            'rights_status' => 'nullable|string|in:youtube_embed_permitted,external_link_only,institutional_permission',
            'classification' => 'nullable|string|in:A,B,C,D,E,F,G',
            'channel_id' => 'nullable|string|max:64',
            'duration' => 'nullable|string|max:32',
            'thumbnail_url' => 'nullable|url|max:500',
            'is_featured' => 'nullable|boolean',
            'is_bhajan_of_the_day' => 'nullable|boolean',
            'is_homepage' => 'nullable|boolean',
            'is_verified' => 'nullable|boolean',
            'status' => 'required|string|in:published,draft',
            'display_order' => 'nullable|integer',
        ]);

        $videoId = YouTubeUrlParser::extractVideoId($validated['youtube_url']);
        if (! $videoId) {
            throw ValidationException::withMessages([
                'youtube_url' => ['Please provide a valid YouTube URL (youtube.com, youtu.be, shorts, or embed).']
            ]);
        }

        if (DevotionalVideo::where('video_id', $videoId)->where('id', '!=', $video->id)->exists()) {
            throw ValidationException::withMessages([
                'youtube_url' => ["Another entry already uses YouTube video ID {$videoId}."]
            ]);
        }

        $isVerified = array_key_exists('is_verified', $validated) ? (bool) $validated['is_verified'] : $video->is_verified;
        if (! $isVerified) {
            $validated['is_featured'] = false;
            $validated['is_homepage'] = false;
            $validated['is_bhajan_of_the_day'] = false;
            $validated['status'] = 'draft';
        }

        $validated['title'] = strip_tags(trim($validated['title']));
        $validated['video_id'] = $videoId;
        if (empty($validated['thumbnail_url'])) {
            $validated['thumbnail_url'] = YouTubeUrlParser::generateThumbnailUrl($videoId);
        }

        if (! empty($validated['is_bhajan_of_the_day']) && ! $video->is_bhajan_of_the_day) {
            DevotionalVideo::where('is_bhajan_of_the_day', true)->update(['is_bhajan_of_the_day' => false]);
        }

        if ($validated['status'] === 'published' && $video->status !== 'published') {
            $validated['published_at'] = now();
        } elseif ($validated['status'] === 'draft') {
            $validated['published_at'] = null;
        }

        $video->update($validated);

        AdminActivityLog::create([
            'user_id' => auth('sanctum')->id(),
            'action' => 'update',
            'module' => 'videos',
            'description' => "Updated video: {$video->title}",
            'ip_address' => $request->ip(),
        ]);

        return response()->json($video);
    }

    /**
     * Admin delete video.
     */
    public function destroy(Request $request, DevotionalVideo $video)
    {
        $title = $video->title;
        $video->delete();

        AdminActivityLog::create([
            'user_id' => auth('sanctum')->id(),
            'action' => 'delete',
            'module' => 'videos',
            'description' => "Deleted video: {$title}",
            'ip_address' => $request->ip(),
        ]);

        return response()->json(['message' => 'Video deleted successfully']);
    }

    /**
     * Admin quick toggle for Bhajan of the Day.
     */
    public function setBhajanOfTheDay(Request $request, DevotionalVideo $video)
    {
        if (! $video->is_verified) {
            return response()->json([
                'message' => 'Unverified videos cannot be set as Bhajan of the Day.',
            ], 422);
        }

        DevotionalVideo::where('is_bhajan_of_the_day', true)->update(['is_bhajan_of_the_day' => false]);
        $video->update([
            'is_bhajan_of_the_day' => true,
            'is_featured' => true,
            'status' => 'published',
        ]);

        AdminActivityLog::create([
            'user_id' => auth('sanctum')->id(),
            'action' => 'feature',
            'module' => 'videos',
            'description' => "Set '{$video->title}' as Bhajan of the Day",
            'ip_address' => $request->ip(),
        ]);

        return response()->json($video);
    }

    /**
     * Admin quick toggle for published/draft status.
     */
    public function toggleStatus(Request $request, DevotionalVideo $video)
    {
        if (! $video->is_verified && $video->status !== 'published') {
            return response()->json([
                'message' => 'Unverified videos cannot be published until verified by an administrator.',
            ], 422);
        }

        $newStatus = ($video->status === 'published') ? 'draft' : 'published';
        $video->update([
            'status' => $newStatus,
            'published_at' => ($newStatus === 'published') ? now() : null,
        ]);

        AdminActivityLog::create([
            'user_id' => auth('sanctum')->id(),
            'action' => 'update_status',
            'module' => 'videos',
            'description' => "Changed status of '{$video->title}' to {$newStatus}",
            'ip_address' => $request->ip(),
        ]);

        return response()->json([
            'message' => "Video status updated to {$newStatus}",
            'video' => $video,
        ]);
    }

    /**
     * Admin quick toggle for homepage visibility.
     */
    public function toggleHomepage(Request $request, DevotionalVideo $video)
    {
        if (! $video->is_verified && ! $video->is_homepage) {
            return response()->json([
                'message' => 'Unverified channel videos cannot be promoted to the homepage.',
            ], 422);
        }

        $video->update(['is_homepage' => ! $video->is_homepage]);

        AdminActivityLog::create([
            'user_id' => auth('sanctum')->id(),
            'action' => 'update_homepage',
            'module' => 'videos',
            'description' => "Toggled homepage display for '{$video->title}'",
            'ip_address' => $request->ip(),
        ]);

        return response()->json([
            'message' => 'Homepage visibility updated',
            'video' => $video,
        ]);
    }

    /**
     * Admin quick toggle for featured status.
     */
    public function toggleFeatured(Request $request, DevotionalVideo $video)
    {
        if (! $video->is_verified && ! $video->is_featured) {
            return response()->json([
                'message' => 'Unverified videos cannot be marked as featured.',
            ], 422);
        }

        $video->update(['is_featured' => ! $video->is_featured]);

        AdminActivityLog::create([
            'user_id' => auth('sanctum')->id(),
            'action' => 'update_featured',
            'module' => 'videos',
            'description' => "Toggled featured flag for '{$video->title}'",
            'ip_address' => $request->ip(),
        ]);

        return response()->json([
            'message' => 'Featured status updated',
            'video' => $video,
        ]);
    }

    /**
     * Admin quick toggle for verification relevance.
     */
    public function toggleVerified(Request $request, DevotionalVideo $video)
    {
        $newVerified = ! $video->is_verified;
        $updates = ['is_verified' => $newVerified];

        if (! $newVerified) {
            $updates['status'] = 'draft';
            $updates['is_featured'] = false;
            $updates['is_homepage'] = false;
            $updates['is_bhajan_of_the_day'] = false;
            $updates['published_at'] = null;
        }

        $video->update($updates);

        AdminActivityLog::create([
            'user_id' => auth('sanctum')->id(),
            'action' => 'verify',
            'module' => 'videos',
            'description' => "Marked '{$video->title}' as " . ($newVerified ? 'verified' : 'unverified'),
            'ip_address' => $request->ip(),
        ]);

        return response()->json([
            'message' => 'Verification status updated',
            'video' => $video,
        ]);
    }
}
