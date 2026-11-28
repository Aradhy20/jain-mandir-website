import React from 'react';
import { motion } from 'framer-motion';
import { Play, Clock, User, Tv } from 'lucide-react';
import { getYouTubeThumbnailUrl } from '../../utils/youtube';

/**
 * DevotionalVideoCard
 * Compact card for secondary video listings or modal previews.
 */
export default function DevotionalVideoCard({ video, onSelect, delay = 0 }) {
  if (!video) return null;

  const thumbnail = video.thumbnail_url || (video.video_id ? getYouTubeThumbnailUrl(video.video_id, 'hqdefault') : '/use-assets/image.png');
  const title = video.title_hi || video.title;

  return (
    <motion.article
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="group bg-surface rounded-2xl border border-border/70 hover:border-secondary/60 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col justify-between"
    >
      <div>
        {/* Video Thumbnail with Hover Overlay */}
        <div className="relative aspect-video overflow-hidden bg-black">
          <img
            src={thumbnail}
            alt={title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none" />

          {/* Play Badge */}
          <button
            type="button"
            onClick={() => onSelect && onSelect(video)}
            className="absolute inset-0 flex items-center justify-center focus:outline-none"
            aria-label={`Play ${title}`}
          >
            <div className="w-12 h-12 rounded-full bg-primary/90 text-white flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-primary transition-all duration-300 border border-secondary/50">
              <Play size={20} className="translate-x-0.5 fill-white text-white" />
            </div>
          </button>

          {/* Category & Duration */}
          <div className="absolute top-2.5 left-2.5">
            <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-black/70 text-secondary border border-white/10 backdrop-blur-sm">
              {video.category || 'Bhajan'}
            </span>
          </div>

          {video.duration && (
            <div className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded text-[11px] font-mono bg-black/80 text-white flex items-center gap-1 backdrop-blur-sm">
              <Clock size={11} className="text-secondary" />
              <span>{video.duration}</span>
            </div>
          )}
        </div>

        {/* Card Body */}
        <div className="p-4 space-y-2">
          <h4 className="font-serif font-bold text-base text-text-main group-hover:text-primary transition-colors line-clamp-2 leading-snug">
            {title}
          </h4>

          {video.title_hi && video.title !== video.title_hi && (
            <p className="text-xs text-text-muted line-clamp-1">
              {video.title}
            </p>
          )}

          <div className="pt-2 flex flex-col gap-1 text-xs text-text-muted">
            {(video.singer || video.performer) && (
              <div className="flex items-center gap-1.5 truncate">
                <User size={12} className="text-secondary shrink-0" />
                <span className="truncate">{video.singer || video.performer}</span>
              </div>
            )}
            {video.attribution && (
              <div className="flex items-center gap-1.5 truncate">
                <Tv size={12} className="text-text-muted/70 shrink-0" />
                <span className="truncate">{video.attribution}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
