import React, { useState, useMemo } from 'react';
import { Tv, ExternalLink, Clock, Calendar, ShieldCheck } from 'lucide-react';
import YouTubeEmbed from '../common/YouTubeEmbed';

const CHANNEL_CATEGORIES = [
  'All',
  'Gyanmati Mataji Pravachan',
  'Jambudweep & Hastinapur',
  'Jain Philosophy',
  'Special Religious Programmes',
  'Other Channel Videos',
];

export default function GyanmatiChannelSection({ channelData }) {
  const [activeTab, setActiveTab] = useState('latest');
  const [channelCategory, setChannelCategory] = useState('All');

  const channel = channelData?.channel;
  const featuredVideos = useMemo(() => channelData?.featured_videos || [], [channelData]);
  const latestUploads = useMemo(() => channelData?.latest_uploads || [], [channelData]);

  const effectiveTab =
    activeTab === 'latest' && latestUploads.length === 0 && featuredVideos.length > 0
      ? 'featured'
      : activeTab;

  const displayedItems = useMemo(() => {
    const source = effectiveTab === 'featured' ? featuredVideos : latestUploads;
    if (channelCategory === 'All') return source;

    return source.filter((item) => {
      const cat = item.suggested_category || item.category || '';
      if (channelCategory === 'Jambudweep & Hastinapur') {
        return cat === 'Jambudweep & Hastinapur' || cat === 'Jambudweep Hastinapur Events';
      }
      if (channelCategory === 'Jain Philosophy') {
        return cat === 'Jain Philosophy' || cat === 'Jain Dharm and Jain Philosophy';
      }
      if (channelCategory === 'Special Religious Programmes') {
        return cat === 'Special Religious Programmes' || cat === 'Gyanmati Mataji – Special Programmes';
      }
      return cat === channelCategory;
    });
  }, [effectiveTab, featuredVideos, latestUploads, channelCategory]);

  if (!channel && featuredVideos.length === 0 && latestUploads.length === 0) {
    return null;
  }

  return (
    <section
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16"
      aria-label="Pujya Ganini Pramukh Shri Gyanmati Mataji Video Collection"
    >
      <div className="bg-gradient-to-br from-[#231319] via-[#1a0d12] to-[#12070b] text-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-secondary/30 shadow-2xl relative overflow-hidden">
        {/* Ambient accents */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-white/10 min-w-0">
          <div className="max-w-3xl space-y-3 min-w-0">
            <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1 rounded-2xl sm:rounded-full bg-secondary/15 border border-secondary/30 text-secondary text-[11px] sm:text-xs font-bold uppercase tracking-wider max-w-full break-words">
              <Tv size={14} className="shrink-0" />
              <span>Verified YouTube Channel • @ganinigyanmatimataji</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-white leading-tight break-words">
              Pujya Ganini Pramukh Shri Gyanmati Mataji – Video Collection
            </h2>

            <p className="text-gray-300/85 text-sm sm:text-base leading-relaxed">
              {channel?.description ||
                'Official video channel featuring mangalik pravachans, Jain philosophy discourses, and sacred blessings of Pujya Ganini Pramukh Aryika Shri Gyanmati Mataji.'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-3 shrink-0 max-w-full">
            <a
              href={channel?.channel_url || 'https://youtube.com/@ganinigyanmatimataji'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-secondary hover:bg-white text-primary-dark px-5 sm:px-6 py-3 rounded-full text-xs sm:text-sm font-bold shadow-lg transition-all max-w-full"
            >
              <span>Visit Original YouTube Channel</span>
              <ExternalLink size={15} className="shrink-0" />
            </a>
            {channel?.last_refreshed_at && (
              <span className="text-[11px] text-gray-400 flex flex-wrap items-center gap-1.5 break-all">
                <ShieldCheck size={13} className="text-emerald-400 shrink-0" />
                Verified ID: <code className="text-secondary/90">{channel.channel_id}</code>
              </span>
            )}
          </div>
        </div>

        {/* Sub-navigation & Category filters inside Channel Collection */}
        <div className="relative z-10 py-6 space-y-4 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex flex-wrap bg-white/5 p-1 rounded-2xl sm:rounded-full border border-white/10 gap-1 max-w-full">
              {channel?.latest_uploads_enabled !== false && (
                <button
                  type="button"
                  onClick={() => setActiveTab('latest')}
                  className={`px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    effectiveTab === 'latest'
                      ? 'bg-secondary text-primary-dark shadow'
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  Latest Channel Uploads ({latestUploads.length})
                </button>
              )}
              <button
                type="button"
                onClick={() => setActiveTab('featured')}
                className={`px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  effectiveTab === 'featured'
                    ? 'bg-secondary text-primary-dark shadow'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                Curated Featured Pravachans ({featuredVideos.length})
              </button>
            </div>

            <span className="text-xs text-gray-400">
              Showing {displayedItems.length} {displayedItems.length === 1 ? 'recording' : 'recordings'}
            </span>
          </div>

          {/* Topic Filters */}
          <div className="flex items-center gap-2 overflow-x-auto max-w-full pb-1 scrollbar-none">
            {CHANNEL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setChannelCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-all ${
                  channelCategory === cat
                    ? 'bg-primary text-white border border-secondary/50'
                    : 'bg-white/5 text-gray-300 hover:bg-white/10 border border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Videos Grid */}
        {displayedItems.length === 0 ? (
          <div className="relative z-10 py-10 text-center bg-white/5 rounded-2xl border border-white/10 text-sm text-gray-400">
            No recordings in &ldquo;{channelCategory}&rdquo; under this view. Switch categories or view curated discourses above.
          </div>
        ) : (
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedItems.slice(0, 6).map((item, idx) => {
              const catLabel = item.suggested_category || item.category || 'Gyanmati Mataji Pravachan';
              const dateLabel = item.published_at
                ? new Date(item.published_at).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })
                : null;

              return (
                <div
                  key={item.video_id || idx}
                  className="bg-white/[0.06] border border-white/10 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-secondary/40 hover:-translate-y-1 transition-all duration-300 group"
                >
                  <div>
                    <YouTubeEmbed
                      videoId={item.video_id}
                      title={item.title}
                      thumbnailUrl={item.thumbnail_url}
                      aspectRatio="16/9"
                      className="rounded-b-none border-0"
                    />

                    <div className="p-5 space-y-2.5">
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span className="px-2.5 py-0.5 rounded-full bg-secondary/20 text-secondary font-semibold truncate">
                          {catLabel}
                        </span>
                        {item.duration ? (
                          <span className="text-gray-400 flex items-center gap-1 shrink-0">
                            <Clock size={11} />
                            {item.duration}
                          </span>
                        ) : dateLabel ? (
                          <span className="text-gray-400 flex items-center gap-1 shrink-0">
                            <Calendar size={11} />
                            {dateLabel}
                          </span>
                        ) : null}
                      </div>

                      <h3 className="font-serif font-bold text-base text-white line-clamp-2 group-hover:text-secondary transition-colors leading-snug">
                        {item.title}
                      </h3>

                      {item.description && (
                        <p className="text-xs text-gray-300/75 line-clamp-2 leading-relaxed">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="px-5 pb-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-gray-400">
                    <span className="truncate">
                      {item.source_type === 'channel_rss' ? 'Channel Feed: Ganini Gyanmati Mataji' : (item.attribution || 'Verified Archive')}
                    </span>
                    <a
                      href={`https://www.youtube.com/watch?v=${item.video_id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-secondary hover:underline shrink-0"
                    >
                      <span>YouTube</span>
                      <ExternalLink size={11} />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
