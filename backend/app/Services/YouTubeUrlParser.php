<?php

namespace App\Services;

class YouTubeUrlParser
{
    /**
     * Allowed YouTube host domains.
     */
    public const ALLOWED_HOSTS = [
        'youtube.com',
        'www.youtube.com',
        'm.youtube.com',
        'youtu.be',
        'www.youtu.be',
        'youtube-nocookie.com',
        'www.youtube-nocookie.com',
    ];

    /**
     * Extract and validate the 11-character YouTube video ID.
     * Returns null if URL is invalid or host is untrusted.
     */
    public static function extractVideoId(string $url): ?string
    {
        $url = trim($url);
        if (empty($url) || strlen($url) > 1024) {
            return null;
        }

        // Reject dangerous schemes or raw HTML
        if (preg_match('/^(javascript|data|file):/i', $url) || str_contains($url, '<') || str_contains($url, '>')) {
            return null;
        }

        // Add scheme if missing for parse_url
        if (! preg_match('/^https?:\/\//i', $url)) {
            $url = 'https://' . $url;
        }

        $parsed = parse_url($url);
        if (! isset($parsed['host'])) {
            return null;
        }

        $host = strtolower($parsed['host']);
        if (! in_array($host, self::ALLOWED_HOSTS, true)) {
            return null;
        }

        // 1. Standard watch URL: youtube.com/watch?v=VIDEO_ID
        if (isset($parsed['query'])) {
            parse_str($parsed['query'], $queryParams);
            if (! empty($queryParams['v']) && is_string($queryParams['v'])) {
                if (self::isValidVideoId($queryParams['v'])) {
                    return $queryParams['v'];
                }
            }
        }

        // 2. Path-based IDs: youtu.be/ID, youtube.com/shorts/ID, youtube.com/embed/ID, youtube.com/live/ID
        if (isset($parsed['path'])) {
            $pathParts = array_values(array_filter(explode('/', trim($parsed['path'], '/'))));

            if (empty($pathParts)) {
                return null;
            }

            // youtu.be/{id}
            if ($host === 'youtu.be' || $host === 'www.youtu.be') {
                $candidate = $pathParts[0];
                if (self::isValidVideoId($candidate)) {
                    return $candidate;
                }
            }

            // youtube.com/(shorts|embed|v|live)/{id}
            if (count($pathParts) >= 2) {
                $prefix = strtolower($pathParts[0]);
                if (in_array($prefix, ['shorts', 'embed', 'v', 'live'], true)) {
                    $candidate = $pathParts[1];
                    if (self::isValidVideoId($candidate)) {
                        return $candidate;
                    }
                }
            }

            // Fallback: check if the very last path segment is a valid 11-char ID
            $lastSegment = end($pathParts);
            if (self::isValidVideoId($lastSegment)) {
                return $lastSegment;
            }
        }

        return null;
    }

    /**
     * Check if a candidate string is an 11-character YouTube video ID.
     */
    public static function isValidVideoId(?string $id): bool
    {
        if (! $id || strlen($id) !== 11) {
            return false;
        }

        return (bool) preg_match('/^[a-zA-Z0-9_-]{11}$/', $id);
    }

    /**
     * Generate privacy-enhanced embed URL using youtube-nocookie.com.
     */
    public static function generateEmbedUrl(string $videoId, bool $noCookie = true): ?string
    {
        if (! self::isValidVideoId($videoId)) {
            return null;
        }

        $host = $noCookie ? 'www.youtube-nocookie.com' : 'www.youtube.com';
        return "https://{$host}/embed/{$videoId}?rel=0&modestbranding=1";
    }

    /**
     * Generate high-quality thumbnail image URL.
     */
    public static function generateThumbnailUrl(string $videoId, string $quality = 'hqdefault'): ?string
    {
        if (! self::isValidVideoId($videoId)) {
            return null;
        }

        $allowedQualities = ['default', 'mqdefault', 'hqdefault', 'sddefault', 'maxresdefault'];
        if (! in_array($quality, $allowedQualities, true)) {
            $quality = 'hqdefault';
        }

        return "https://img.youtube.com/vi/{$videoId}/{$quality}.jpg";
    }

    /**
     * Validate a canonical YouTube Channel ID (UC + 22 chars).
     */
    public static function isValidChannelId(?string $id): bool
    {
        if (! $id || strlen($id) !== 24) {
            return false;
        }

        return (bool) preg_match('/^UC[a-zA-Z0-9_-]{22}$/', $id);
    }

    /**
     * Validate whether a URL belongs to a trusted YouTube domain and uses http(s).
     */
    public static function isAllowedYouTubeUrl(string $url): bool
    {
        $url = trim($url);
        if (empty($url) || strlen($url) > 1024) {
            return false;
        }
        if (preg_match('/^(javascript|data|file):/i', $url) || str_contains($url, '<') || str_contains($url, '>')) {
            return false;
        }
        if (! preg_match('/^https?:\/\//i', $url)) {
            $url = 'https://' . $url;
        }
        $parsed = parse_url($url);
        if (! isset($parsed['host'])) {
            return false;
        }

        return in_array(strtolower($parsed['host']), self::ALLOWED_HOSTS, true);
    }

    /**
     * Extract channel identifier (channel_id or handle) from a trusted YouTube channel URL.
     */
    public static function extractChannelIdentifier(string $url): ?array
    {
        if (! self::isAllowedYouTubeUrl($url)) {
            return null;
        }

        $normalized = preg_match('/^https?:\/\//i', trim($url)) ? trim($url) : 'https://' . trim($url);
        $parsed = parse_url($normalized);
        $path = trim($parsed['path'] ?? '', '/');

        if (empty($path)) {
            return null;
        }

        $parts = array_values(array_filter(explode('/', $path)));
        if (empty($parts)) {
            return null;
        }

        if ($parts[0] === 'channel' && isset($parts[1]) && self::isValidChannelId($parts[1])) {
            return ['type' => 'channel_id', 'value' => $parts[1]];
        }

        if (str_starts_with($parts[0], '@') && preg_match('/^@[a-zA-Z0-9_.-]{3,64}$/', $parts[0])) {
            return ['type' => 'handle', 'value' => $parts[0]];
        }

        return null;
    }
}
