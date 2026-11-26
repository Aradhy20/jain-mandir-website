import React, { useState, useEffect, useCallback } from 'react';
import client from '../api/client';
import {
  Tv,
  RefreshCw,
  CheckCircle,
  AlertCircle,
  ExternalLink,
  PlusCircle,
  ShieldCheck,
  Clock,
  Save,
} from 'lucide-react';

export default function ChannelManagementPanel({ categories, libraryVideos, onVideoImported }) {
  const [channel, setChannel] = useState({
    channel_url: 'https://youtube.com/@ganinigyanmatimataji?si=i0nWj1o3ZJ2vtIr9',
    channel_id: 'UCIx1EruNGcALWLtX2ILWAtQ',
    display_name: 'Ganini Gyanmati Mataji',
    description: '',
    latest_uploads_enabled: true,
    require_manual_approval: true,
    default_category: 'Gyanmati Mataji Pravachan',
    featured_video_ids: [],
    last_refreshed_at: null,
    last_refresh_status: '',
  });

  const [feedEntries, setFeedEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [importingId, setImportingId] = useState(null);
  const [statusMsg, setStatusMsg] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  const loadChannelData = useCallback(async () => {
    try {
      const res = await client.get('/admin/youtube-channel');
      if (res.data?.channel) {
        setChannel(res.data.channel);
      }
      if (Array.isArray(res.data?.feed_entries)) {
        setFeedEntries(res.data.feed_entries);
      }
    } catch (err) {
      console.error('Error loading channel config:', err);
      setErrorMsg('Failed to load YouTube channel configuration.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    const run = async () => {
      if (mounted) await loadChannelData();
    };
    run();
    return () => { mounted = false; };
  }, [loadChannelData]);

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg(null);
    setStatusMsg(null);

    try {
      const res = await client.put('/admin/youtube-channel', {
        channel_url: channel.channel_url,
        channel_id: channel.channel_id || null,
        display_name: channel.display_name,
        description: channel.description,
        latest_uploads_enabled: Boolean(channel.latest_uploads_enabled),
        require_manual_approval: Boolean(channel.require_manual_approval),
        default_category: channel.default_category,
        featured_video_ids: channel.featured_video_ids || [],
      });

      if (res.data?.channel) setChannel(res.data.channel);
      setStatusMsg(res.data?.message || 'Channel settings saved and verified.');
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to update channel configuration.';
      setErrorMsg(msg);
    } finally {
      setSaving(false);
    }
  };

  const handleRefreshFeed = async () => {
    setRefreshing(true);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      const res = await client.post('/admin/youtube-channel/refresh');
      if (res.data?.channel) setChannel(res.data.channel);
      if (Array.isArray(res.data?.feed_entries)) setFeedEntries(res.data.feed_entries);
      setStatusMsg(`Channel RSS feed refreshed (${res.data?.feed_source || 'live'}).`);
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Failed to refresh YouTube channel RSS feed.');
    } finally {
      setRefreshing(false);
    }
  };

  const handleToggleFeaturedId = (videoId) => {
    const current = Array.isArray(channel.featured_video_ids) ? channel.featured_video_ids : [];
    const updated = current.includes(videoId)
      ? current.filter((id) => id !== videoId)
      : [...current, videoId];
    setChannel({ ...channel, featured_video_ids: updated });
  };

  const handleImportEntry = async (entry, approveImmediately = false) => {
    setImportingId(entry.video_id);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      await client.post('/admin/youtube-channel/import', {
        video_id: entry.video_id,
        title: entry.title,
        description: entry.description || '',
        category: entry.suggested_category || channel.default_category,
        approve_immediately: approveImmediately,
      });
      setStatusMsg(`Imported "${entry.title}" cleanly.`);
      await loadChannelData();
      if (onVideoImported) onVideoImported();
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Failed to import channel video.');
    } finally {
      setImportingId(null);
    }
  };

  const verifiedLibraryVideos = libraryVideos.filter((v) => v.is_verified !== false);

  if (loading) {
    return <div className="p-12 text-center text-white/50">Loading YouTube channel integration...</div>;
  }

  return (
    <div className="space-y-8">
      {statusMsg && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-xl text-sm flex items-center gap-2">
          <CheckCircle size={16} /> {statusMsg}
        </div>
      )}
      {errorMsg && (
        <div className="p-4 bg-rose-500/10 border border-rose-500/30 text-rose-400 rounded-xl text-sm flex items-center gap-2">
          <AlertCircle size={16} /> {errorMsg}
        </div>
      )}

      {/* Channel Configuration Form */}
      <form onSubmit={handleSaveSettings} className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Tv className="text-amber-400" size={20} /> Official Channel Configuration
            </h3>
            <p className="text-xs text-white/50 mt-1">
              Connected to Pujya Ganini Pramukh Shri Gyanmati Mataji&apos;s YouTube channel RSS feed.
            </p>
          </div>
          {channel.last_refreshed_at && (
            <div className="text-xs text-white/60 bg-black/30 px-3 py-1.5 rounded-lg border border-white/10 flex items-center gap-2">
              <Clock size={13} className="text-amber-400" />
              <span>
                Last synced: {new Date(channel.last_refreshed_at).toLocaleString('en-IN')}
              </span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-1">
              YouTube Channel URL *
            </label>
            <input
              type="url"
              required
              value={channel.channel_url || ''}
              onChange={(e) => setChannel({ ...channel, channel_url: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm font-mono focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-1">
              Verified Channel ID (UC...)
            </label>
            <input
              type="text"
              value={channel.channel_id || ''}
              onChange={(e) => setChannel({ ...channel, channel_id: e.target.value })}
              placeholder="Auto-resolved from handle if blank"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-emerald-400 text-sm font-mono focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-1">
              Channel Display Name *
            </label>
            <input
              type="text"
              required
              value={channel.display_name || ''}
              onChange={(e) => setChannel({ ...channel, display_name: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-1">
              Default Import Category *
            </label>
            <select
              value={channel.default_category || 'Gyanmati Mataji Pravachan'}
              onChange={(e) => setChannel({ ...channel, default_category: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-amber-500"
            >
              {categories.map((cat) => (
                <option key={cat.value} value={cat.value} className="bg-[#1a1a1a]">
                  {cat.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-1">
            Channel Introduction
          </label>
          <textarea
            rows="2"
            value={channel.description || ''}
            onChange={(e) => setChannel({ ...channel, description: e.target.value })}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-amber-500 resize-none"
          />
        </div>

        {/* Toggles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <label className="flex items-center gap-3 p-3.5 rounded-xl bg-black/30 border border-white/10 cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(channel.latest_uploads_enabled)}
              onChange={(e) => setChannel({ ...channel, latest_uploads_enabled: e.target.checked })}
              className="rounded bg-white/10 border-white/20 text-amber-500 focus:ring-0"
            />
            <div>
              <span className="text-sm font-semibold text-white block">Enable Latest Channel Uploads</span>
              <span className="text-xs text-white/50">Show cached RSS uploads in Bhajans &amp; Pravachan collection</span>
            </div>
          </label>

          <label className="flex items-center gap-3 p-3.5 rounded-xl bg-black/30 border border-white/10 cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(channel.require_manual_approval)}
              onChange={(e) => setChannel({ ...channel, require_manual_approval: e.target.checked })}
              className="rounded bg-white/10 border-white/20 text-amber-500 focus:ring-0"
            />
            <div>
              <span className="text-sm font-semibold text-white block">Require Manual Approval for Homepage</span>
              <span className="text-xs text-white/50">Imported RSS videos start as drafts until reviewed by admin</span>
            </div>
          </label>
        </div>

        {/* Featured Channel Videos selector */}
        <div>
          <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-2">
            Featured Channel Videos (Verified Library Only)
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto p-3 bg-black/30 rounded-xl border border-white/10">
            {verifiedLibraryVideos.map((v) => {
              const selected = (channel.featured_video_ids || []).includes(v.video_id);
              return (
                <label
                  key={v.id}
                  className={`flex items-center gap-2.5 p-2 rounded-lg text-xs cursor-pointer transition ${
                    selected ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30' : 'text-white/70 hover:bg-white/5'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={selected}
                    onChange={() => handleToggleFeaturedId(v.video_id)}
                    className="rounded bg-white/10 border-white/20 text-amber-500 focus:ring-0 shrink-0"
                  />
                  <span className="truncate font-medium">{v.title}</span>
                </label>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap justify-between items-center gap-3 pt-4 border-t border-white/10">
          <button
            type="button"
            onClick={handleRefreshFeed}
            disabled={refreshing}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold transition disabled:opacity-50"
          >
            <RefreshCw size={15} className={refreshing ? 'animate-spin' : ''} />
            <span>{refreshing ? 'Refreshing Feed...' : 'Refresh Latest Uploads Now'}</span>
          </button>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white text-sm font-semibold shadow-lg transition disabled:opacity-50"
          >
            <Save size={16} />
            <span>{saving ? 'Saving...' : 'Save Channel Configuration'}</span>
          </button>
        </div>
      </form>

      {/* Latest RSS Feed Moderation List */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div>
            <h3 className="text-base font-bold text-white">Latest Uploads from RSS Feed ({feedEntries.length})</h3>
            <p className="text-xs text-white/50">Review uploads before promoting them to verified library or homepage records.</p>
          </div>
          {channel.last_refresh_status && (
            <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg">
              {channel.last_refresh_status}
            </span>
          )}
        </div>

        {feedEntries.length === 0 ? (
          <p className="text-sm text-white/40 py-6 text-center">No RSS entries cached. Click &quot;Refresh Latest Uploads Now&quot; to sync.</p>
        ) : (
          <div className="divide-y divide-white/10">
            {feedEntries.map((entry) => (
              <div key={entry.video_id} className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-start gap-4 min-w-0">
                  <img
                    src={entry.thumbnail_url}
                    alt={entry.title}
                    className="w-28 aspect-video object-cover rounded-lg bg-black shrink-0 border border-white/10"
                    loading="lazy"
                  />
                  <div className="min-w-0 space-y-1">
                    <h4 className="font-semibold text-sm text-white line-clamp-2">{entry.title}</h4>
                    <div className="flex flex-wrap items-center gap-2 text-[11px] text-white/50">
                      <span className="px-2 py-0.5 rounded bg-white/10 text-amber-300 font-medium">
                        {entry.suggested_category}
                      </span>
                      <span>ID: {entry.video_id}</span>
                      {entry.published_at && (
                        <span>{new Date(entry.published_at).toLocaleDateString('en-IN')}</span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
                  <a
                    href={entry.youtube_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition"
                    title="Watch on YouTube"
                  >
                    <ExternalLink size={15} />
                  </a>

                  {entry.already_imported ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 text-xs font-semibold border border-emerald-500/20">
                      <ShieldCheck size={14} /> In Library
                    </span>
                  ) : (
                    <>
                      <button
                        type="button"
                        disabled={importingId === entry.video_id}
                        onClick={() => handleImportEntry(entry, false)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition"
                      >
                        <PlusCircle size={14} />
                        Import as Draft
                      </button>
                      <button
                        type="button"
                        disabled={importingId === entry.video_id}
                        onClick={() => handleImportEntry(entry, true)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-black text-xs font-bold transition"
                      >
                        Verify &amp; Publish
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
