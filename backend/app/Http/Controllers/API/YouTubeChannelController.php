<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\AdminActivityLog;
use App\Models\DevotionalVideo;
use App\Models\YouTubeChannel;
use App\Services\YouTubeIntegrationService;
use App\Services\YouTubeUrlParser;
use Illuminate\Http\Request;

class YouTubeChannelController extends Controller
{
    public const DEFAULT_CHANNEL_KEY = 'gyanmati_mataji';

    /**
     * Public endpoint returning the Gyanmati Mataji YouTube Channel collection,
     * curated featured videos, and sanitized RSS latest uploads (if enabled).
     */
    public function publicShow(YouTubeIntegrationService $youtubeService)
    {
        $channel = YouTubeChannel::where('channel_key', self::DEFAULT_CHANNEL_KEY)->first();

        if (! $channel) {
            return response()->json([
                'channel' => null,
                'featured_videos' => [],
                'latest_uploads' => [],
            ]);
        }

        // Featured videos: strictly verified & published from devotional_videos
        $featuredQuery = DevotionalVideo::published();
        if (! empty($channel->featured_video_ids)) {
            $featuredVideos = (clone $featuredQuery)
                ->whereIn('video_id', $channel->featured_video_ids)
                ->orderBy('display_order', 'asc')
                ->get();
        } else {
            $featuredVideos = $featuredQuery
                ->whereIn('category', [
                    'Gyanmati Mataji Pravachan',
                    'Jambudweep & Hastinapur',
                    'Jain Philosophy',
                    'Special Religious Programmes',
                    'Jambudweep Hastinapur Events',
                ])
                ->orderBy('is_featured', 'desc')
                ->orderBy('display_order', 'asc')
                ->take(6)
                ->get();
        }

        $feed = $youtubeService->getChannelFeed($channel, false);

        return response()->json([
            'channel' => [
                'display_name' => $channel->display_name,
                'channel_url' => $channel->channel_url,
                'channel_id' => $channel->channel_id,
                'description' => $channel->description,
                'latest_uploads_enabled' => $channel->latest_uploads_enabled,
                'last_refreshed_at' => $channel->last_refreshed_at?->toIso8601String(),
            ],
            'featured_videos' => $featuredVideos,
            'latest_uploads' => $channel->latest_uploads_enabled ? ($feed['entries'] ?? []) : [],
            'feed_source' => $feed['source'] ?? 'none',
        ]);
    }

    /**
     * Admin: View full channel configuration and RSS feed candidates.
     */
    public function adminShow(YouTubeIntegrationService $youtubeService)
    {
        $channel = $this->getOrCreateDefaultChannel();
        $feed = $youtubeService->getChannelFeed($channel, false);
        $importedIds = DevotionalVideo::pluck('video_id')->flip()->toArray();

        $entries = array_map(function ($entry) use ($importedIds) {
            $entry['already_imported'] = isset($importedIds[$entry['video_id']]);
            return $entry;
        }, $feed['entries'] ?? []);

        return response()->json([
            'channel' => $channel->makeHidden(['cached_feed']),
            'feed_entries' => $entries,
            'feed_source' => $feed['source'] ?? 'none',
        ]);
    }

    /**
     * Admin: Update channel settings and optionally verify a modified channel URL.
     */
    public function adminUpdate(Request $request, YouTubeIntegrationService $youtubeService)
    {
        $channel = $this->getOrCreateDefaultChannel();

        $validated = $request->validate([
            'channel_url' => [
                'required',
                'string',
                'max:500',
                function ($attribute, $value, $fail) {
                    if (! YouTubeUrlParser::isAllowedYouTubeUrl($value)) {
                        $fail('Channel URL must belong to a trusted YouTube domain.');
                    }
                },
            ],
            'channel_id' => [
                'nullable',
                'string',
                'max:64',
                function ($attribute, $value, $fail) {
                    if (! empty($value) && ! YouTubeUrlParser::isValidChannelId($value)) {
                        $fail('Channel ID must start with UC followed by 22 valid characters.');
                    }
                },
            ],
            'display_name' => 'required|string|max:255',
            'description' => 'nullable|string|max:2000',
            'latest_uploads_enabled' => 'required|boolean',
            'require_manual_approval' => 'required|boolean',
            'default_category' => 'required|string|in:' . implode(',', DevotionalVideoController::CATEGORIES),
            'featured_video_ids' => 'nullable|array',
            'featured_video_ids.*' => 'string|size:11',
        ]);

        // If channel_url changed and channel_id was omitted or wants verification
        if (empty($validated['channel_id']) || $validated['channel_url'] !== $channel->channel_url) {
            $verified = $youtubeService->verifyChannelUrl($validated['channel_url']);
            if ($verified['success'] ?? false) {
                $validated['channel_id'] = $verified['channel_id'];
            }
        }

        $validated['display_name'] = strip_tags(trim($validated['display_name']));
        if (isset($validated['description'])) {
            $validated['description'] = strip_tags(trim($validated['description']));
        }

        $channel->update($validated);

        AdminActivityLog::create([
            'user_id' => auth('sanctum')->id(),
            'action' => 'update',
            'module' => 'youtube_channel',
            'description' => "Updated YouTube channel configuration ({$channel->display_name})",
            'ip_address' => $request->ip(),
        ]);

        return response()->json([
            'message' => 'Channel settings updated successfully.',
            'channel' => $channel->fresh()->makeHidden(['cached_feed']),
        ]);
    }

    /**
     * Admin: Force refresh channel latest uploads via YouTube RSS feed.
     */
    public function adminRefresh(Request $request, YouTubeIntegrationService $youtubeService)
    {
        $channel = $this->getOrCreateDefaultChannel();
        $feed = $youtubeService->getChannelFeed($channel, true);
        $importedIds = DevotionalVideo::pluck('video_id')->flip()->toArray();

        $entries = array_map(function ($entry) use ($importedIds) {
            $entry['already_imported'] = isset($importedIds[$entry['video_id']]);
            return $entry;
        }, $feed['entries'] ?? []);

        AdminActivityLog::create([
            'user_id' => auth('sanctum')->id(),
            'action' => 'refresh',
            'module' => 'youtube_channel',
            'description' => "Refreshed RSS feed for {$channel->display_name} (source: {$feed['source']})",
            'ip_address' => $request->ip(),
        ]);

        return response()->json([
            'message' => 'Channel feed refresh completed.',
            'channel' => $channel->fresh()->makeHidden(['cached_feed']),
            'feed_entries' => $entries,
            'feed_source' => $feed['source'],
        ]);
    }

    /**
     * Admin: Import a video from the channel RSS feed into devotional_videos.
     * Enforces duplicate prevention and manual approval rules.
     */
    public function adminImportVideo(Request $request)
    {
        $channel = $this->getOrCreateDefaultChannel();

        $validated = $request->validate([
            'video_id' => 'required|string|size:11',
            'title' => 'required|string|min:2|max:255',
            'description' => 'nullable|string|max:5000',
            'category' => 'nullable|string|in:' . implode(',', DevotionalVideoController::CATEGORIES),
            'approve_immediately' => 'nullable|boolean',
        ]);

        if (! YouTubeUrlParser::isValidVideoId($validated['video_id'])) {
            return response()->json(['message' => 'Invalid YouTube video ID.'], 422);
        }

        if (DevotionalVideo::where('video_id', $validated['video_id'])->exists()) {
            return response()->json(['message' => 'This video is already imported into the video library.'], 422);
        }

        $approveNow = $channel->require_manual_approval
            ? (bool) ($validated['approve_immediately'] ?? false)
            : true;

        $video = DevotionalVideo::create([
            'title' => strip_tags(trim($validated['title'])),
            'youtube_url' => "https://www.youtube.com/watch?v={$validated['video_id']}",
            'source_url' => "https://www.youtube.com/watch?v={$validated['video_id']}",
            'source_type' => 'channel_rss',
            'video_id' => $validated['video_id'],
            'description' => strip_tags(trim($validated['description'] ?? '')),
            'category' => $validated['category'] ?? $channel->default_category,
            'performer' => $channel->display_name,
            'attribution' => $channel->display_name . ' Official YouTube Channel',
            'channel_id' => $channel->channel_id,
            'thumbnail_url' => YouTubeUrlParser::generateThumbnailUrl($validated['video_id'], 'hqdefault'),
            'is_verified' => $approveNow,
            'is_featured' => false,
            'is_homepage' => false,
            'status' => $approveNow ? 'published' : 'draft',
            'published_at' => $approveNow ? now() : null,
            'display_order' => (DevotionalVideo::max('display_order') ?? 0) + 1,
        ]);

        AdminActivityLog::create([
            'user_id' => auth('sanctum')->id(),
            'action' => 'import',
            'module' => 'youtube_channel',
            'description' => "Imported channel video: {$video->title} (status: {$video->status})",
            'ip_address' => $request->ip(),
        ]);

        return response()->json($video, 201);
    }

    protected function getOrCreateDefaultChannel(): YouTubeChannel
    {
        return YouTubeChannel::firstOrCreate(
            ['channel_key' => self::DEFAULT_CHANNEL_KEY],
            [
                'channel_url' => 'https://youtube.com/@ganinigyanmatimataji?si=i0nWj1o3ZJ2vtIr9',
                'channel_id' => 'UCIx1EruNGcALWLtX2ILWAtQ',
                'display_name' => 'Ganini Gyanmati Mataji',
                'description' => 'Official video channel of Pujya Ganini Pramukh Aryika Shri Gyanmati Mataji sharing daily mangalik pravachans, blessings, Jain cosmology teachings, and Chaturmas updates.',
                'latest_uploads_enabled' => true,
                'require_manual_approval' => true,
                'default_category' => 'Gyanmati Mataji Pravachan',
                'featured_video_ids' => ['0Moe_swtpek', 'kW7B48gpXls', 'us8IZ_o9OHA', 'jziPxfsPp-I'],
            ]
        );
    }
}
