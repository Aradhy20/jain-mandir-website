import React, { useState, useEffect } from 'react';
import client from '../api/client';
import { Plus, Edit2, Trash2, X, Bell, Upload, Eye, Radio, Archive } from 'lucide-react';

const PRIORITIES = [
  { value: 'urgent', label: 'Urgent (तत्काल — May trigger Popup)', color: 'bg-rose-500 text-white' },
  { value: 'high', label: 'High Priority (उच्च)', color: 'bg-amber-500 text-black' },
  { value: 'normal', label: 'Normal (सामान्य)', color: 'bg-blue-500 text-white' },
];

const TARGET_PAGE_OPTIONS = [
  { value: 'all', label: 'All Pages' },
  { value: '/', label: 'Homepage (/)' },
  { value: '/events', label: 'Events (/events)' },
  { value: '/pilgrim-guide', label: 'Pilgrim Guide (/pilgrim-guide)' },
  { value: '/bhajans', label: 'Bhajans (/bhajans)' },
];

export default function ManageAnnouncements() {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [uploadingPoster, setUploadingPoster] = useState(false);
  const [actionMsg, setActionMsg] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    title_hi: '',
    content: '',
    message_hi: '',
    programme_name: '',
    location: '',
    image_url: '',
    priority: 'normal',
    category: 'Announcement',
    start_date: new Date().toISOString().split('T')[0],
    end_date: '',
    link_url: '',
    live_url: '',
    is_live: false,
    display_ticker: false,
    display_card: true,
    display_popup: false,
    popup_frequency_hours: 24,
    target_pages: ['all'],
    campaign_key: '',
    link_text: '',
    status: 'published',
    display_order: 0,
  });

  const fetchAnnouncements = async () => {
    try {
      const res = await client.get('/announcements');
      setAnnouncements(res.data || []);
    } catch (err) {
      console.error('Error fetching announcements:', err);
      setErrorMsg('Failed to load announcements.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let isMounted = true;
    client
      .get('/announcements')
      .then((res) => {
        if (isMounted) {
          setAnnouncements(res.data || []);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (isMounted) {
          console.error('Error fetching announcements:', err);
          setErrorMsg('Failed to load announcements.');
          setLoading(false);
        }
      });
    return () => {
      isMounted = false;
    };
  }, []);

  const resetForm = () => {
    setFormData({
      title: '',
      title_hi: '',
      content: '',
      message_hi: '',
      programme_name: '',
      location: '',
      image_url: '',
      priority: 'normal',
      category: 'Announcement',
      start_date: new Date().toISOString().split('T')[0],
      end_date: '',
      link_url: '',
      live_url: '',
      is_live: false,
      display_ticker: false,
      display_card: true,
      display_popup: false,
      popup_frequency_hours: 24,
      target_pages: ['all'],
      campaign_key: '',
      link_text: '',
      status: 'published',
      display_order: announcements.length + 1,
    });
    setEditingItem(null);
    setShowPreview(false);
    setErrorMsg(null);
  };

  const handleOpenAdd = () => {
    resetForm();
    setIsModalOpen(true);
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({
      title: item.title || '',
      title_hi: item.title_hi || '',
      content: item.description || '',
      message_hi: item.message_hi || '',
      programme_name: item.programme_name || '',
      location: item.location || '',
      image_url: item.image_url || '',
      priority: item.priority || 'normal',
      category: item.category || 'Announcement',
      start_date: item.start_date ? String(item.start_date).slice(0, 10) : '',
      end_date: item.end_date ? String(item.end_date).slice(0, 10) : '',
      link_url: item.link_url || '',
      live_url: item.live_url || '',
      is_live: Boolean(item.is_live),
      display_ticker: Boolean(item.display_ticker),
      display_card: item.display_card !== false,
      display_popup: Boolean(item.display_popup),
      popup_frequency_hours: item.popup_frequency_hours || 24,
      target_pages: Array.isArray(item.target_pages) && item.target_pages.length > 0 ? item.target_pages : ['all'],
      campaign_key: item.campaign_key || '',
      link_text: item.link_text || '',
      status: item.status || 'published',
      display_order: item.display_order ?? 0,
    });
    setShowPreview(false);
    setErrorMsg(null);
    setIsModalOpen(true);
  };

  const handleArchive = async (item) => {
    try {
      await client.put(`/announcements/${item.id}`, {
        ...item,
        description: item.description,
        status: 'archived',
      });
      setActionMsg('Announcement archived.');
      setTimeout(() => setActionMsg(null), 3000);
      fetchAnnouncements();
    } catch (err) {
      console.error(err);
      setErrorMsg('Failed to archive announcement.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this announcement permanently?')) return;
    try {
      await client.delete(`/announcements/${id}`);
      setActionMsg('Announcement deleted successfully.');
      setTimeout(() => setActionMsg(null), 3000);
      fetchAnnouncements();
    } catch (err) {
      console.error('Error deleting announcement:', err);
      setErrorMsg('Failed to delete announcement.');
    }
  };

  const handlePosterUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingPoster(true);
    try {
      const fd = new FormData();
      fd.append('poster', file);
      const res = await client.post('/announcements/upload-poster', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      if (res.data?.image_url) {
        setFormData((prev) => ({ ...prev, image_url: res.data.image_url }));
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('Poster upload failed (max 5MB JPG/PNG/WebP).');
    } finally {
      setUploadingPoster(false);
    }
  };

  const toggleTargetPage = (val) => {
    setFormData((prev) => {
      const exists = prev.target_pages.includes(val);
      const next = exists ? prev.target_pages.filter((p) => p !== val) : [...prev.target_pages, val];
      return { ...prev, target_pages: next.length > 0 ? next : ['all'] };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      title: formData.title,
      title_hi: formData.title_hi || null,
      description: formData.content,
      message_hi: formData.message_hi || null,
      programme_name: formData.programme_name || null,
      location: formData.location || null,
      image_url: formData.image_url || null,
      priority: formData.priority,
      category: formData.category,
      start_date: formData.start_date || null,
      end_date: formData.end_date || null,
      link_url: formData.link_url || null,
      live_url: formData.live_url || null,
      is_live: formData.is_live,
      display_ticker: formData.display_ticker,
      display_card: formData.display_card,
      display_popup: formData.display_popup,
      popup_frequency_hours: Number(formData.popup_frequency_hours) || 24,
      target_pages: formData.target_pages,
      campaign_key: formData.campaign_key || undefined,
      link_text: formData.link_text || null,
      status: formData.status,
      display_order: Number(formData.display_order) || 0,
    };

    try {
      if (editingItem) {
        await client.put(`/announcements/${editingItem.id}`, payload);
        setActionMsg('Announcement updated successfully!');
      } else {
        await client.post('/announcements', payload);
        setActionMsg('Announcement saved successfully!');
      }
      setTimeout(() => setActionMsg(null), 3000);
      setIsModalOpen(false);
      fetchAnnouncements();
    } catch (err) {
      console.error('Error saving announcement:', err);
      setErrorMsg('Failed to save announcement. Please check required fields.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/5 p-6 rounded-2xl border border-white/10">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-3 text-white">
            <Bell className="text-amber-400" /> Website Announcements &amp; Notifications
          </h2>
          <p className="text-white/60 text-sm mt-1">
            Centralized Hindi &amp; English notices controlling the Top Ticker, Homepage Card, and Smart Popup.
          </p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white px-5 py-2.5 rounded-xl font-semibold shadow-lg transition"
        >
          <Plus size={18} /> New Announcement
        </button>
      </div>

      {actionMsg && <div className="p-3 rounded-xl bg-emerald-500/20 text-emerald-200 text-sm">{actionMsg}</div>}
      {errorMsg && <div className="p-3 rounded-xl bg-rose-500/20 text-rose-200 text-sm">{errorMsg}</div>}

      {loading ? (
        <p className="text-white/60">Loading announcements...</p>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {announcements.map((item) => (
            <div
              key={item.id}
              className="bg-white/5 border border-white/10 rounded-2xl p-5 flex flex-col md:flex-row justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase bg-white/10 text-amber-300">
                    {item.status}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase bg-rose-500/20 text-rose-200">
                    {item.priority}
                  </span>
                  {item.display_ticker && (
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/20 text-amber-200">
                      Ticker ON
                    </span>
                  )}
                  {item.display_card !== false && (
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-200">
                      Card ON
                    </span>
                  )}
                  {item.display_popup && (
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-purple-500/20 text-purple-200">
                      Popup ({item.popup_frequency_hours || 24}h)
                    </span>
                  )}
                  {item.is_live && (
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-red-600 text-white inline-flex items-center gap-1">
                      <Radio size={11} /> LIVE
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-bold text-white">{item.title_hi || item.title}</h3>
                {item.programme_name && (
                  <p className="text-xs text-amber-300 font-semibold">
                    Programme: {item.programme_name} {item.location ? `• ${item.location}` : ''}
                  </p>
                )}
                <p className="text-xs text-white/70 line-clamp-2">{item.message_hi || item.description}</p>
                <p className="text-[11px] text-white/50">
                  Schedule: {item.start_date ? String(item.start_date).slice(0, 10) : 'Immediate'} →{' '}
                  {item.end_date ? String(item.end_date).slice(0, 10) : 'No Expiry'}
                </p>
              </div>

              <div className="flex items-start gap-2 shrink-0">
                <button
                  onClick={() => handleEdit(item)}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white"
                  title="Edit"
                >
                  <Edit2 size={15} />
                </button>
                {item.status !== 'archived' && (
                  <button
                    onClick={() => handleArchive(item)}
                    className="p-2 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-200"
                    title="Archive"
                  >
                    <Archive size={15} />
                  </button>
                )}
                <button
                  onClick={() => handleDelete(item.id)}
                  className="p-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-300"
                  title="Delete"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-[#18181b] border border-white/15 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 text-white space-y-5">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <h3 className="text-xl font-bold">
                {editingItem ? 'Edit Announcement' : 'Create Website Announcement'}
              </h3>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowPreview(!showPreview)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold"
                >
                  <Eye size={14} />
                  <span>{showPreview ? 'Back to Editor' : 'Live Preview'}</span>
                </button>
                <button onClick={() => setIsModalOpen(false)} className="p-1.5 rounded-lg bg-white/10">
                  <X size={16} />
                </button>
              </div>
            </div>

            {showPreview ? (
              <div className="space-y-4">
                {formData.display_ticker && (
                  <div className="p-3 rounded-xl bg-[#70253B] text-[#FFD966] text-xs font-semibold">
                    TICKER PREVIEW: {formData.message_hi || formData.content}
                    {formData.programme_name ? ` 👉 उनके मंगल सान्निध्य में आयोजित वर्तमान कार्यक्रम – ${formData.programme_name}` : ''}
                  </div>
                )}
                <div className="rounded-2xl bg-[#F5EFE4] text-[#1F1A17] p-5 border-2 border-[#C39A50] space-y-2">
                  {formData.image_url && (
                    <img src={formData.image_url} alt="Preview" className="max-h-48 rounded-xl object-contain" />
                  )}
                  <h4 className="font-serif text-xl font-bold text-[#70253B]">{formData.title_hi || formData.title}</h4>
                  {formData.message_hi && <p className="text-sm">{formData.message_hi}</p>}
                  {formData.programme_name && (
                    <p className="text-sm font-bold text-[#70253B]">
                      👉 उनके मंगल सान्निध्य में आयोजित वर्तमान कार्यक्रम – {formData.programme_name}
                    </p>
                  )}
                  <p className="text-xs text-[#5C534A]">{formData.content}</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-white/70 uppercase mb-1">English Title *</label>
                    <input
                      required
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-white/70 uppercase mb-1">Hindi Title (शीर्षक)</label>
                    <input
                      value={formData.title_hi}
                      onChange={(e) => setFormData({ ...formData, title_hi: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-white/70 uppercase mb-1">Programme Name (कार्यक्रम का नाम)</label>
                    <input
                      value={formData.programme_name}
                      onChange={(e) => setFormData({ ...formData, programme_name: e.target.value })}
                      placeholder="e.g. श्री कल्पद्रुम महामंडल विधान"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-white/70 uppercase mb-1">Location (स्थान)</label>
                    <input
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      placeholder="e.g. शाश्वत तीर्थ, अयोध्या"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-white/70 uppercase mb-1">Full Hindi Message (हिंदी संदेश)</label>
                  <textarea
                    rows={3}
                    value={formData.message_hi}
                    onChange={(e) => setFormData({ ...formData, message_hi: e.target.value })}
                    placeholder="जम्बूद्वीप रचना की पावन सम्प्रेरिका परम पूज्य गणिनी प्रमुख श्री ज्ञानमती माताजी ससंघ..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2"
                  />
                </div>

                <div>
                  <label className="block text-xs text-white/70 uppercase mb-1">English Message *</label>
                  <textarea
                    required
                    rows={2}
                    value={formData.content}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-white/70 uppercase mb-1">Poster URL or Upload</label>
                    <div className="flex gap-2">
                      <input
                        value={formData.image_url}
                        onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                        placeholder="/assets/images/..."
                        className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2"
                      />
                      <label className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-amber-500/20 text-amber-200 cursor-pointer text-xs font-bold">
                        <Upload size={14} />
                        <span>{uploadingPoster ? '...' : 'Upload'}</span>
                        <input type="file" accept="image/*" onChange={handlePosterUpload} className="hidden" />
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-white/70 uppercase mb-1">Priority &amp; Status</label>
                    <div className="grid grid-cols-2 gap-2">
                      <select
                        value={formData.priority}
                        onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                        className="bg-white/5 border border-white/10 rounded-xl px-2 py-2"
                      >
                        {PRIORITIES.map((p) => (
                          <option key={p.value} value={p.value} className="bg-[#18181b]">
                            {p.value.toUpperCase()}
                          </option>
                        ))}
                      </select>
                      <select
                        value={formData.status}
                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                        className="bg-white/5 border border-white/10 rounded-xl px-2 py-2"
                      >
                        <option value="published" className="bg-[#18181b]">Published</option>
                        <option value="draft" className="bg-[#18181b]">Draft</option>
                        <option value="archived" className="bg-[#18181b]">Archived</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs text-white/70 uppercase mb-1">Start / Schedule Date</label>
                    <input
                      type="date"
                      value={formData.start_date}
                      onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-white/70 uppercase mb-1">Expiry Date</label>
                    <input
                      type="date"
                      value={formData.end_date}
                      onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-white/70 uppercase mb-1">Popup Interval (Hours)</label>
                    <input
                      type="number"
                      min="1"
                      max="720"
                      value={formData.popup_frequency_hours}
                      onChange={(e) => setFormData({ ...formData, popup_frequency_hours: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-white/70 uppercase mb-1">Destination URL</label>
                    <input
                      value={formData.link_url}
                      onChange={(e) => setFormData({ ...formData, link_url: e.target.value })}
                      placeholder="/events or https://..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-white/70 uppercase mb-1">Live Broadcast URL (Optional)</label>
                    <input
                      type="url"
                      value={formData.live_url}
                      onChange={(e) => setFormData({ ...formData, live_url: e.target.value })}
                      placeholder="https://us02web.zoom.us/..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                  <label className="flex items-center gap-2 text-xs cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.display_ticker}
                      onChange={(e) => setFormData({ ...formData, display_ticker: e.target.checked })}
                    />
                    <span>Top Ticker</span>
                  </label>
                  <label className="flex items-center gap-2 text-xs cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.display_card}
                      onChange={(e) => setFormData({ ...formData, display_card: e.target.checked })}
                    />
                    <span>Homepage Card</span>
                  </label>
                  <label className="flex items-center gap-2 text-xs cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.display_popup}
                      onChange={(e) => setFormData({ ...formData, display_popup: e.target.checked })}
                    />
                    <span>Enable Popup</span>
                  </label>
                  <label className="flex items-center gap-2 text-xs cursor-pointer text-amber-300">
                    <input
                      type="checkbox"
                      checked={formData.is_live}
                      onChange={(e) => setFormData({ ...formData, is_live: e.target.checked })}
                    />
                    <span>Live Now</span>
                  </label>
                </div>

                <div>
                  <label className="block text-xs text-white/70 uppercase mb-1">Target Website Pages</label>
                  <div className="flex flex-wrap gap-2">
                    {TARGET_PAGE_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => toggleTargetPage(opt.value)}
                        className={`px-3 py-1 rounded-full text-xs font-bold border ${
                          formData.target_pages.includes(opt.value)
                            ? 'bg-amber-500 text-black border-amber-500'
                            : 'bg-white/5 text-white/70 border-white/15'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-black font-bold text-sm"
                >
                  {editingItem ? 'Update Announcement' : 'Publish / Save Announcement'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
