import React from 'react';
import { motion } from 'framer-motion';
import { Music, Clock, User, ArrowRight, Tv, Sparkles, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import YouTubeEmbed from '../common/YouTubeEmbed';
import { useLanguage } from '../../context/LanguageContext';

/**
 * FeaturedDevotionalVideo
 * Large presentation card for the primary featured Jain devotion on the homepage.
 */
export default function FeaturedDevotionalVideo({ video }) {
  const { t, isHindi } = useLanguage();
  if (!video) return null;

  const displayTitle = isHindi ? (video.title_hi || video.title) : (video.title || video.title_hi);
  const secondaryTitle = video.title_hi && video.title !== video.title_hi
    ? (isHindi ? video.title : video.title_hi)
    : null;
  const artist = video.singer || video.performer;
  const channel = video.attribution || 'Jambudweep Hastinapur';

  return (
    <div className="bg-surface rounded-3xl p-6 sm:p-8 lg:p-10 border border-border shadow-md relative overflow-hidden">
      {/* Decorative ambient background accents */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
        {/* Left Column: Rich Devotional Metadata & Story (7 cols on lg) */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-6 flex flex-col justify-between h-full space-y-6"
        >
          <div>
            {/* Badges Row */}
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-wide uppercase">
                <Music size={13} className="text-secondary" />
                <span>{video.category || 'Featured Devotion'}</span>
              </span>

              {video.language && (
                <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-secondary/15 text-secondary-dark border border-secondary/30">
                  {video.language}
                </span>
              )}

              {video.rights_status === 'youtube_embed_permitted' && (
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-emerald-500/10 text-emerald-700 border border-emerald-500/20">
                  {t('Verified Video', 'सत्यापित वीडियो')}
                </span>
              )}
            </div>

            {/* Main Video Titles */}
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-text-main leading-tight mb-2">
              {displayTitle}
            </h3>

            {secondaryTitle && (
              <p className="text-sm sm:text-base text-text-muted font-medium mb-4">
                {secondaryTitle}
              </p>
            )}

            {/* Description */}
            <p className="text-text-muted text-sm sm:text-base leading-relaxed mb-6 font-normal">
              {video.description || 'Experience authentic Jain devotional singing and spiritual discourses dedicated to the timeless heritage of Jambudweep Hastinapur.'}
            </p>

            {/* Verified Attribution & Metadata Grid */}
            <div className="p-4 sm:p-5 rounded-2xl bg-background/80 border border-border/80 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-text-muted">
              {artist && (
                <div className="flex items-start gap-2">
                  <User size={15} className="text-secondary mt-0.5 shrink-0" />
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-text-muted/80 block">{t('Singer / Artist', 'गायक / स्वर')}</span>
                    <strong className="text-text-main font-semibold">{artist}</strong>
                  </div>
                </div>
              )}

              {video.lyricist && (
                <div className="flex items-start gap-2">
                  <Sparkles size={15} className="text-secondary mt-0.5 shrink-0" />
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-text-muted/80 block">{t('Lyricist / Author', 'गीतकार / रचनाकार')}</span>
                    <strong className="text-text-main font-semibold">{video.lyricist}</strong>
                  </div>
                </div>
              )}

              {video.dedicated_to && (
                <div className="flex items-start gap-2">
                  <Heart size={15} className="text-primary mt-0.5 shrink-0" />
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-text-muted/80 block">{t('Dedicated To', 'समर्पित')}</span>
                    <strong className="text-text-main font-semibold">{video.dedicated_to}</strong>
                  </div>
                </div>
              )}

              {channel && (
                <div className="flex items-start gap-2">
                  <Tv size={15} className="text-secondary mt-0.5 shrink-0" />
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-text-muted/80 block">Channel / Source</span>
                    <strong className="text-text-main font-semibold">{channel}</strong>
                  </div>
                </div>
              )}

              {video.duration && (
                <div className="flex items-start gap-2">
                  <Clock size={15} className="text-secondary mt-0.5 shrink-0" />
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-text-muted/80 block">Duration</span>
                    <strong className="text-text-main font-semibold">{video.duration}</strong>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="pt-2 flex flex-wrap items-center gap-4">
            <Link
              to="/bhajans"
              className="inline-flex items-center gap-2.5 bg-primary hover:bg-primary-dark text-white px-7 py-3.5 rounded-full font-semibold transition-all shadow-md hover:shadow-xl hover:-translate-y-0.5 active:scale-95 text-sm sm:text-base"
            >
              <span>Explore Devotional Library</span>
              <ArrowRight size={17} />
            </Link>

            <Link
              to="/gyanmati-mataji"
              className="inline-flex items-center gap-2 bg-secondary/15 hover:bg-secondary/25 text-secondary-dark border border-secondary/30 px-6 py-3.5 rounded-full font-semibold transition-all text-sm sm:text-base"
            >
              <span>About Gyanmati Mataji</span>
            </Link>
          </div>
        </motion.div>

        {/* Right Column: Click-to-Play Video Embed (6 cols on lg) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-6 w-full"
        >
          <div className="relative">
            {/* Subtle decorative glow */}
            <div className="absolute -inset-3 bg-gradient-to-r from-primary/10 via-secondary/15 to-primary/10 rounded-3xl blur-xl transform -rotate-1 pointer-events-none" />

            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/80 bg-black">
              <YouTubeEmbed
                videoId={video.video_id}
                title={displayTitle}
                thumbnailUrl={video.thumbnail_url}
                aspectRatio="16/9"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
