import React, { useState } from 'react';
import { Play, AlertCircle, ExternalLink } from 'lucide-react';
import { isValidYouTubeId, getYouTubeEmbedUrl, getYouTubeThumbnailUrl } from '../../utils/youtube';

/**
 * Privacy-Enhanced, Click-to-Load YouTube Embed Component
 * 
 * Features:
 * - Uses youtube-nocookie.com domain for enhanced user privacy.
 * - Click-to-play avoids unsolicited background downloading and memory bloat.
 * - Strict videoId validation prevents injection.
 * - Graceful fallback when iframe is blocked or embedding is disabled.
 */
export default function YouTubeEmbed({ 
  videoId, 
  title, 
  thumbnailUrl, 
  aspectRatio = '16/9',
  className = '',
  autoPlayOnClick = true 
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);

  const sanitizedId = isValidYouTubeId(videoId) ? videoId : null;
  const poster = thumbnailUrl || (sanitizedId ? getYouTubeThumbnailUrl(sanitizedId) : '/use-assets/image.png');

  if (!sanitizedId || hasError) {
    return (
      <div 
        className={`relative w-full rounded-2xl bg-gray-900 border border-white/10 flex flex-col items-center justify-center p-6 text-center text-gray-400 ${className}`}
        style={{ aspectRatio }}
      >
        <AlertCircle size={36} className="text-amber-500 mb-2" />
        <p className="text-sm font-medium text-white mb-1">{title || 'Video Unavailable'}</p>
        <p className="text-xs text-gray-400 mb-4">Direct playback is restricted or video was not found.</p>
        {sanitizedId && (
          <a
            href={`https://www.youtube.com/watch?v=${sanitizedId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-secondary text-xs font-semibold hover:bg-primary/30 transition-colors"
          >
            <span>Watch on YouTube</span>
            <ExternalLink size={14} />
          </a>
        )}
      </div>
    );
  }

  const embedSrc = getYouTubeEmbedUrl(sanitizedId, autoPlayOnClick, true);

  return (
    <div 
      className={`relative w-full rounded-2xl overflow-hidden bg-black shadow-xl group border border-white/10 ${className}`}
      style={{ aspectRatio }}
    >
      {!isPlaying ? (
        <button
          type="button"
          onClick={() => setIsPlaying(true)}
          className="relative w-full h-full block focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          aria-label={`Play ${title || 'devotional video'}`}
        >
          <img 
            src={poster} 
            alt={title || 'Devotional Video'} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
            loading="lazy"
          />
          {/* Subtle dark gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
          
          {/* Centered play button badge */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-primary/90 text-white flex items-center justify-center shadow-2xl backdrop-blur-sm group-hover:scale-110 group-hover:bg-primary transition-all duration-300 border-2 border-secondary/50">
              <Play size={28} className="translate-x-0.5 fill-white text-white" />
            </div>
          </div>

          {title && (
            <div className="absolute bottom-4 left-4 right-4 text-left pointer-events-none">
              <h4 className="text-white font-serif font-semibold text-sm sm:text-base line-clamp-1 drop-shadow-md">
                {title}
              </h4>
            </div>
          )}
        </button>
      ) : (
        <iframe
          src={embedSrc}
          title={title || 'YouTube Video Player'}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          onError={() => setHasError(true)}
          className="w-full h-full border-0"
        />
      )}
    </div>
  );
}
