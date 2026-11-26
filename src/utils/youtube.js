/**
 * Secure Reusable YouTube URL Parsing and Utility Module
 * 
 * Supports:
 * - https://www.youtube.com/watch?v=VIDEO_ID
 * - https://youtu.be/VIDEO_ID
 * - https://www.youtube.com/shorts/VIDEO_ID
 * - https://www.youtube.com/embed/VIDEO_ID
 * - Optional query parameters (e.g. ?si=..., &feature=..., &t=...)
 */

export const ALLOWED_YOUTUBE_HOSTS = [
  'youtube.com',
  'www.youtube.com',
  'm.youtube.com',
  'youtu.be',
  'www.youtu.be',
  'youtube-nocookie.com',
  'www.youtube-nocookie.com',
];

/**
 * Validates an 11-character YouTube video ID.
 */
export function isValidYouTubeId(id) {
  if (!id || typeof id !== 'string' || id.length !== 11) {
    return false;
  }
  return /^[a-zA-Z0-9_-]{11}$/.test(id);
}

/**
 * Extracts and sanitizes the 11-character video ID from any valid YouTube URL.
 * Returns null if the URL is invalid or from an untrusted domain.
 */
export function extractYouTubeId(url) {
  if (!url || typeof url !== 'string') return null;
  const trimmed = url.trim();

  // Guard against non-HTTP schemes or HTML injection
  if (/^(javascript|data|file):/i.test(trimmed) || trimmed.includes('<') || trimmed.includes('>')) {
    return null;
  }

  try {
    const parsed = new URL(trimmed.startsWith('http') ? trimmed : `https://${trimmed}`);
    const host = parsed.hostname.toLowerCase();

    if (!ALLOWED_YOUTUBE_HOSTS.includes(host)) {
      return null;
    }

    // 1. Standard ?v=VIDEO_ID
    if (parsed.searchParams && parsed.searchParams.has('v')) {
      const v = parsed.searchParams.get('v');
      if (isValidYouTubeId(v)) {
        return v;
      }
    }

    // 2. Path-based IDs: youtu.be/ID, /shorts/ID, /embed/ID, /v/ID
    const pathParts = parsed.pathname.split('/').filter(Boolean);
    if (pathParts.length > 0) {
      if (host === 'youtu.be' || host === 'www.youtu.be') {
        const candidate = pathParts[0];
        if (isValidYouTubeId(candidate)) return candidate;
      }

      if (['shorts', 'embed', 'v', 'live'].includes(pathParts[0].toLowerCase()) && pathParts[1]) {
        const candidate = pathParts[1];
        if (isValidYouTubeId(candidate)) return candidate;
      }

      const lastPart = pathParts[pathParts.length - 1];
      if (isValidYouTubeId(lastPart)) {
        return lastPart;
      }
    }
  } catch {
    // URL parsing failed
    return null;
  }

  return null;
}

/**
 * Generate privacy-enhanced embed URL using youtube-nocookie.com.
 */
export function getYouTubeEmbedUrl(videoId, autoPlay = false, noCookie = true) {
  if (!isValidYouTubeId(videoId)) return null;
  const domain = noCookie ? 'www.youtube-nocookie.com' : 'www.youtube.com';
  const autoplayParam = autoPlay ? '1' : '0';
  return `https://${domain}/embed/${videoId}?autoplay=${autoplayParam}&rel=0&modestbranding=1`;
}

/**
 * Generate thumbnail image URL.
 */
export function getYouTubeThumbnailUrl(videoId, quality = 'hqdefault') {
  if (!isValidYouTubeId(videoId)) return '/use-assets/image.png';
  return `https://img.youtube.com/vi/${videoId}/${quality}.jpg`;
}
