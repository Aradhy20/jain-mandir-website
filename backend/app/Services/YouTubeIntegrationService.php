<?php

namespace App\Services;

use App\Models\YouTubeChannel;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class YouTubeIntegrationService
{
    /**
     * Fetch verified metadata for a single YouTube video via oEmbed (and YouTube Data API v3 if configured).
     * Strictly uses validated video IDs from trusted YouTube domains to prevent SSRF.
     */
    public function fetchVideoMetadata(string $url): array
    {
        $videoId = YouTubeUrlParser::extractVideoId($url);
        if (! $videoId) {
            return [
                'success' => false,
                'error' => 'Invalid or untrusted YouTube URL.',
            ];
        }

        $canonicalWatchUrl = "https://www.youtube.com/watch?v={$videoId}";
        $embedUrl = YouTubeUrlParser::generateEmbedUrl($videoId, true);
        $fallbackThumb = YouTubeUrlParser::generateThumbnailUrl($videoId, 'hqdefault');

        $result = [
            'success' => false,
            'video_id' => $videoId,
            'source_url' => trim($url),
            'canonical_url' => $canonicalWatchUrl,
            'embed_url' => $embedUrl,
            'thumbnail_url' => $fallbackThumb,
            'title' => null,
            'author_name' => null,
            'author_url' => null,
            'duration' => null,
            'embeddable' => false,
            'is_public' => false,
            'fetched_via' => null,
        ];

        // 1. Try YouTube Data API v3 first if API key is configured
        $apiKey = config('services.youtube.api_key');
        if (! empty($apiKey)) {
            try {
                $apiRes = Http::timeout(8)->get('https://www.googleapis.com/youtube/v3/videos', [
                    'id' => $videoId,
                    'part' => 'snippet,status,contentDetails',
                    'key' => $apiKey,
                ]);
                if ($apiRes->successful()) {
                    $items = $apiRes->json('items', []);
                    if (! empty($items[0])) {
                        $item = $items[0];
                        $snippet = $item['snippet'] ?? [];
                        $status = $item['status'] ?? [];
                        $content = $item['contentDetails'] ?? [];

                        $result['success'] = true;
                        $result['title'] = strip_tags(trim($snippet['title'] ?? ''));
                        $result['author_name'] = strip_tags(trim($snippet['channelTitle'] ?? ''));
                        $result['channel_id'] = $snippet['channelId'] ?? null;
                        $result['description'] = strip_tags(trim($snippet['description'] ?? ''));
                        $result['thumbnail_url'] = $snippet['thumbnails']['high']['url'] ?? $fallbackThumb;
                        $result['embeddable'] = (bool) ($status['embeddable'] ?? true);
                        $result['is_public'] = ($status['privacyStatus'] ?? 'public') === 'public';
                        $result['duration'] = $this->formatIsoDuration($content['duration'] ?? '');
                        $result['fetched_via'] = 'youtube_data_api';
                        return $result;
                    }
                }
            } catch (\Throwable $e) {
                Log::warning('YouTube Data API lookup failed, falling back to oEmbed: ' . $e->getMessage());
            }
        }

        // 2. Fetch via official YouTube oEmbed endpoint
        try {
            $oembedRes = Http::timeout(8)
                ->withHeaders(['Accept' => 'application/json'])
                ->get('https://www.youtube.com/oembed', [
                    'url' => $canonicalWatchUrl,
                    'format' => 'json',
                ]);

            if ($oembedRes->successful()) {
                $data = $oembedRes->json();
                $result['success'] = true;
                $result['title'] = strip_tags(trim($data['title'] ?? ''));
                $result['author_name'] = strip_tags(trim($data['author_name'] ?? ''));
                $result['author_url'] = filter_var($data['author_url'] ?? '', FILTER_VALIDATE_URL) ?: null;
                $result['thumbnail_url'] = filter_var($data['thumbnail_url'] ?? '', FILTER_VALIDATE_URL) ?: $fallbackThumb;
                $result['embeddable'] = true;
                $result['is_public'] = true;
                $result['fetched_via'] = 'oembed';
                return $result;
            }

            if ($oembedRes->status() === 401 || $oembedRes->status() === 403) {
                $result['error'] = 'Embedding is disabled by the video owner or access is restricted.';
                $result['is_public'] = true;
                return $result;
            }

            if ($oembedRes->status() === 404) {
                $result['error'] = 'Video is unavailable, private, or does not exist.';
                return $result;
            }
        } catch (\Throwable $e) {
            Log::warning('YouTube oEmbed request failed: ' . $e->getMessage());
            $result['error'] = 'Unable to reach YouTube metadata service.';
        }

        return $result;
    }

    /**
     * Resolve and verify a trusted YouTube channel URL to its canonical Channel ID.
     */
    public function verifyChannelUrl(string $url): array
    {
        $identifier = YouTubeUrlParser::extractChannelIdentifier($url);
        if (! $identifier) {
            return ['success' => false, 'error' => 'Invalid or untrusted YouTube channel URL.'];
        }

        if ($identifier['type'] === 'channel_id') {
            return [
                'success' => true,
                'channel_id' => $identifier['value'],
                'canonical_url' => "https://www.youtube.com/channel/{$identifier['value']}",
            ];
        }

        // Resolve handle cleanly from youtube.com/@handle
        $handleUrl = "https://www.youtube.com/{$identifier['value']}";
        try {
            $res = Http::timeout(10)
                ->withHeaders(['User-Agent' => 'Mozilla/5.0 (compatible; JambudweepCMS/1.0)'])
                ->get($handleUrl);

            if ($res->successful()) {
                $html = $res->body();
                if (preg_match('/"externalId":"(UC[a-zA-Z0-9_-]{22})"/', $html, $matches) ||
                    preg_match('/channel_id=(UC[a-zA-Z0-9_-]{22})/', $html, $matches)) {
                    $channelId = $matches[1];
                    $displayName = null;
                    if (preg_match('/<meta property="og:title" content="([^"]+)"/i', $html, $titleMatch)) {
                        $displayName = html_entity_decode(strip_tags($titleMatch[1]), ENT_QUOTES, 'UTF-8');
                    }

                    return [
                        'success' => true,
                        'channel_id' => $channelId,
                        'display_name' => $displayName,
                        'canonical_url' => $handleUrl,
                    ];
                }
            }
        } catch (\Throwable $e) {
            Log::warning('Failed resolving YouTube channel handle: ' . $e->getMessage());
        }

        return ['success' => false, 'error' => 'Could not verify channel ID from the supplied handle.'];
    }

    /**
     * Retrieve cached or fresh RSS/API uploads for a configured YouTube channel.
     */
    public function getChannelFeed(YouTubeChannel $channel, bool $forceRefresh = false, int $ttlSeconds = 1800): array
    {
        if (! $channel->latest_uploads_enabled) {
            return [
                'entries' => [],
                'source' => 'disabled',
                'last_refreshed_at' => $channel->last_refreshed_at?->toIso8601String(),
            ];
        }

        if (! YouTubeUrlParser::isValidChannelId($channel->channel_id)) {
            return [
                'entries' => $channel->cached_feed ?? [],
                'source' => 'fallback_invalid_id',
                'last_refreshed_at' => $channel->last_refreshed_at?->toIso8601String(),
            ];
        }

        $cacheKey = "youtube_channel_feed_{$channel->channel_id}";
        if ($forceRefresh) {
            Cache::forget($cacheKey);
        }

        $cached = Cache::get($cacheKey);
        if (is_array($cached) && ! $forceRefresh) {
            return [
                'entries' => $cached,
                'source' => 'cache',
                'last_refreshed_at' => $channel->last_refreshed_at?->toIso8601String(),
            ];
        }

        $entries = $this->fetchLiveFeed($channel);

        if ($entries !== null) {
            Cache::put($cacheKey, $entries, $ttlSeconds);
            $channel->update([
                'cached_feed' => $entries,
                'last_refreshed_at' => now(),
                'last_refresh_status' => 'ok (' . count($entries) . ' videos retrieved)',
            ]);

            return [
                'entries' => $entries,
                'source' => 'live_rss',
                'last_refreshed_at' => $channel->last_refreshed_at?->toIso8601String(),
            ];
        }

        // Graceful fallback to last DB snapshot
        return [
            'entries' => $channel->cached_feed ?? [],
            'source' => 'db_fallback',
            'last_refreshed_at' => $channel->last_refreshed_at?->toIso8601String(),
            'error' => 'Live feed unavailable; displaying cached archive.',
        ];
    }

    /**
     * Safely fetch and parse YouTube Atom RSS XML or Data API uploads.
     */
    protected function fetchLiveFeed(YouTubeChannel $channel): ?array
    {
        $feedUrl = "https://www.youtube.com/feeds/videos.xml?channel_id={$channel->channel_id}";

        try {
            $res = Http::timeout(10)
                ->withHeaders(['Accept' => 'application/atom+xml, application/xml, text/xml'])
                ->get($feedUrl);

            if (! $res->successful()) {
                return null;
            }

            return $this->parseAtomXml($res->body(), $channel);
        } catch (\Throwable $e) {
            Log::warning("YouTube RSS fetch error for {$channel->channel_id}: " . $e->getMessage());
            return null;
        }
    }

    /**
     * Safely parse YouTube Atom XML without external entity expansion (XXE protected).
     */
    public function parseAtomXml(string $xmlString, ?YouTubeChannel $channel = null): ?array
    {
        if (trim($xmlString) === '') {
            return null;
        }

        $prev = libxml_use_internal_errors(true);
        // LIBXML_NONET disables network access during XML parsing (XXE protection)
        $xml = simplexml_load_string($xmlString, 'SimpleXMLElement', LIBXML_NONET | LIBXML_NOCDATA);
        libxml_clear_errors();
        libxml_use_internal_errors($prev);

        if (! $xml) {
            return null;
        }

        $namespaces = $xml->getNamespaces(true);
        $ytNs = $namespaces['yt'] ?? 'http://www.youtube.com/xml/schemas/2015';
        $mediaNs = $namespaces['media'] ?? 'http://search.yahoo.com/mrss/';

        $channelAuthor = strip_tags(trim((string) ($xml->author->name ?? $channel?->display_name ?? 'Ganini Gyanmati Mataji')));
        $items = [];
        $seen = [];

        foreach ($xml->entry as $entry) {
            $yt = $entry->children($ytNs);
            $videoId = trim((string) ($yt->videoId ?? ''));

            if (! YouTubeUrlParser::isValidVideoId($videoId) || isset($seen[$videoId])) {
                continue;
            }
            $seen[$videoId] = true;

            $title = strip_tags(trim((string) $entry->title));
            $publishedAt = trim((string) $entry->published);

            $media = $entry->children($mediaNs);
            $description = '';
            $thumb = YouTubeUrlParser::generateThumbnailUrl($videoId, 'hqdefault');

            if (isset($media->group)) {
                $description = strip_tags(trim((string) ($media->group->description ?? '')));
                if (isset($media->group->thumbnail)) {
                    $thumbAttr = (string) ($media->group->thumbnail->attributes()['url'] ?? '');
                    if (filter_var($thumbAttr, FILTER_VALIDATE_URL)) {
                        $thumb = $thumbAttr;
                    }
                }
            }

            $category = $this->classifyChannelEntry($title, $description, $channel?->default_category ?? 'Gyanmati Mataji Pravachan');

            $items[] = [
                'video_id' => $videoId,
                'title' => $title,
                'youtube_url' => "https://www.youtube.com/watch?v={$videoId}",
                'embed_url' => YouTubeUrlParser::generateEmbedUrl($videoId, true),
                'thumbnail_url' => $thumb,
                'description' => mb_substr($description, 0, 500),
                'channel_title' => $channelAuthor,
                'channel_id' => $channel?->channel_id,
                'published_at' => $publishedAt,
                'suggested_category' => $category,
                'is_hastinapur_confirmed' => $category === 'Jambudweep & Hastinapur',
                'source_type' => 'channel_rss',
            ];
        }

        return $items;
    }

    /**
     * Classify channel upload conservatively. Never assume Hastinapur unless explicitly referenced.
     */
    protected function classifyChannelEntry(string $title, string $description, string $defaultCategory): string
    {
        $text = mb_strtolower($title . ' ' . $description);

        if (preg_match('/jambudweep|hastinapur|जम्बूद्वीप|हस्तिनापुर|sumeru|सुमेरु/u', $text)) {
            return 'Jambudweep & Hastinapur';
        }
        if (preg_match('/mahotsav|award|पुरस्कार|sammelan|सम्मेलन|anniversary|jayanti|जयंती/u', $text)) {
            return 'Special Religious Programmes';
        }
        if (preg_match('/pravachan|प्रवचन|gyanmati|ज्ञानमती|udbodhan|उद्बोधन|aashirwad|आशीर्वाद/u', $text)) {
            return 'Gyanmati Mataji Pravachan';
        }
        if (preg_match('/tirth|तीर्थ|shravanbelgola|ayodhya|अयोध्या|kalyanak|कल्याणक|pranayama|प्राणायाम|moksha|मोक्ष/u', $text)) {
            return 'Jain Philosophy';
        }

        return $defaultCategory ?: 'Other Channel Videos';
    }

    /**
     * Convert ISO-8601 duration (e.g. PT11M45S) into MM:SS.
     */
    protected function formatIsoDuration(string $iso): ?string
    {
        if (empty($iso)) {
            return null;
        }
        if (preg_match('/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/', $iso, $m)) {
            $h = (int) ($m[1] ?? 0);
            $min = (int) ($m[2] ?? 0) + ($h * 60);
            $sec = (int) ($m[3] ?? 0);
            return sprintf('%02d:%02d', $min, $sec);
        }
        return null;
    }
}
