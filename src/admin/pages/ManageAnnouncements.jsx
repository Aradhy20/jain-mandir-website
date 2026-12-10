import React, { useState, useEffect } from 'react';
import client from '../api/client';
import { Plus, Edit2, Trash2, X, Bell, Calendar, ExternalLink } from 'lucide-react';

const PRIORITIES = [
    { value: 'urgent', label: 'Urgent (तत्काल)', color: 'bg-rose-500 text-white' },
    { value: 'high', label: 'High Priority (उच्च)', color: 'bg-amber-500 text-black' },
    { value: 'normal', label: 'Normal (सामान्य)', color: 'bg-blue-500 text-white' },
    { value: 'low', label: 'Low (निम्न)', color: 'bg-stone-500 text-white' },
];

export default function ManageAnnouncements() {
    const [announcements, setAnnouncements] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [actionMsg, setActionMsg] = useState(null);
    const [errorMsg, setErrorMsg] = useState(null);

    const [formData, setFormData] = useState({
        title: '',
        content: '',
        image_url: '',
        priority: 'normal',
        category: 'Announcement',
        start_date: new Date().toISOString().split('T')[0],
        end_date: '',
        link_url: '',
        live_url: '',
        is_live: false,
        link_text: '',
        is_active: true,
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
        client.get('/announcements')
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
        return () => { isMounted = false; };
    }, []);

    const resetForm = () => {
        setFormData({
            title: '',
            content: '',
            image_url: '',
            priority: 'normal',
            category: 'Announcement',
            start_date: new Date().toISOString().split('T')[0],
            end_date: '',
            link_url: '',
            live_url: '',
            is_live: false,
            link_text: '',
            is_active: true,
            display_order: announcements.length + 1,
        });
        setEditingItem(null);
        setErrorMsg(null);
    };

    const handleOpenAdd = () => {
        resetForm();
        setIsModalOpen(true);
    };

    const handleEdit = (item) => {
        setEditingItem(item);
        setFormData({
            title: item.title,
            content: item.description || item.content || '',
            image_url: item.image_url || '',
            priority: item.priority || 'normal',
            category: item.category || 'Announcement',
            start_date: item.start_date ? item.start_date.split('T')[0] : '',
            end_date: item.end_date ? item.end_date.split('T')[0] : '',
            link_url: item.link_url || '',
            live_url: item.live_url || '',
            is_live: Boolean(item.is_live),
            link_text: item.link_text || '',
            is_active: item.status ? item.status === 'published' : Boolean(item.is_active),
            display_order: item.display_order ?? 0,
        });
        setErrorMsg(null);
        setIsModalOpen(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this announcement?')) return;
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

    const handleSubmit = async (e) => {
        e.preventDefault();
        const payload = {
            ...formData,
            description: formData.content,
            status: formData.is_active ? 'published' : 'draft',
            category: formData.category || 'Announcement',
            link_url: formData.link_url || null,
            live_url: formData.live_url || null,
            end_date: formData.end_date || null,
        };
        try {
            if (editingItem) {
                await client.put(`/announcements/${editingItem.id}`, payload);
                setActionMsg('Announcement updated successfully!');
            } else {
                await client.post('/announcements', payload);
                setActionMsg('Announcement published successfully!');
            }
            setTimeout(() => setActionMsg(null), 3000);
            setIsModalOpen(false);
            fetchAnnouncements();
        } catch (err) {
            console.error('Error saving announcement:', err);
            setErrorMsg('Failed to save announcement.');
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/5 p-6 rounded-2xl border border-white/10">
                <div>
                    <h2 className="text-2xl font-bold flex items-center gap-3">
                        <Bell className="text-amber-400" /> Divine Updates & Announcements
                    </h2>
                    <p className="text-white/60 text-sm mt-1">
                        Publish temple notices, festival announcements, and important alerts on the homepage.
                    </p>
                </div>
                <button
                    onClick={handleOpenAdd}
                    className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white px-5 py-2.5 rounded-xl font-semibold shadow-lg hover:shadow-orange-500/20 transition-all duration-300"
                >
                    <Plus size={18} /> New Announcement
                </button>
            </div>

            {/* Notifications */}
            {actionMsg && (
                <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-xl text-sm">
                    {actionMsg}
                </div>
            )}
            {errorMsg && (
                <div className="p-4 bg-rose-500/10 border border-rose-500/30 text-rose-400 rounded-xl text-sm">
                    {errorMsg}
                </div>
            )}

            {/* Content List */}
            {loading ? (
                <div className="p-12 text-center text-white/50">Loading announcements...</div>
            ) : announcements.length === 0 ? (
                <div className="p-12 text-center text-white/40 bg-white/5 rounded-2xl border border-white/10">
                    No announcements currently listed.
                </div>
            ) : (
                <div className="space-y-4">
                    {announcements.map((item) => {
                        const priorityInfo = PRIORITIES.find((p) => p.value === item.priority) || PRIORITIES[2];
                        return (
                            <div
                                key={item.id}
                                className="bg-white/5 border border-white/10 hover:border-white/20 p-5 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition duration-200"
                            >
                                <div className="space-y-2 flex-1">
                                    <div className="flex items-center gap-3 flex-wrap">
                                        <span className={`px-2.5 py-0.5 rounded-md text-xs font-bold uppercase tracking-wider ${priorityInfo.color}`}>
                                            {priorityInfo.label}
                                        </span>
                                        <h3 className="font-bold text-lg text-white">{item.title}</h3>
                                        {!item.is_active && (
                                            <span className="px-2 py-0.5 rounded text-[11px] bg-white/10 text-white/40">
                                                Inactive
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-sm text-white/70 line-clamp-2">{item.content}</p>
                                    <div className="flex items-center gap-4 text-xs text-white/40 pt-1">
                                        {item.start_date && (
                                            <span className="flex items-center gap-1">
                                                <Calendar size={13} /> From: {new Date(item.start_date).toLocaleDateString()}
                                            </span>
                                        )}
                                        {item.end_date && (
                                            <span>Until: {new Date(item.end_date).toLocaleDateString()}</span>
                                        )}
                                        {item.link_url && (
                                            <a
                                                href={item.link_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-amber-400 hover:underline flex items-center gap-1"
                                            >
                                                {item.link_text || 'Link'} <ExternalLink size={12} />
                                            </a>
                                        )}
                                    </div>
                                </div>

                                <div className="flex items-center gap-2 self-end md:self-center">
                                    <button
                                        onClick={() => handleEdit(item)}
                                        className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition"
                                        title="Edit"
                                    >
                                        <Edit2 size={16} />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(item.id)}
                                        className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition"
                                        title="Delete"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
                    <div className="bg-[#141414] border border-white/15 rounded-2xl w-full max-w-xl p-6 space-y-5 my-8 shadow-2xl">
                        <div className="flex justify-between items-center border-b border-white/10 pb-4">
                            <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                <Bell className="text-amber-400" size={20} />
                                {editingItem ? 'Edit Announcement' : 'New Announcement'}
                            </h3>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="text-white/50 hover:text-white transition"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-1">
                                    Title *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    placeholder="e.g. Mahamastakabhisheka Mahotsav 2026"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-amber-500"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-1">
                                    Content / Notice Body *
                                </label>
                                <textarea
                                    required
                                    rows="4"
                                    value={formData.content}
                                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                                    placeholder="Full details of the announcement..."
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-amber-500 resize-none"
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-1">
                                        Priority Level
                                    </label>
                                    <select
                                        value={formData.priority}
                                        onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-amber-500"
                                    >
                                        {PRIORITIES.map((p) => (
                                            <option key={p.value} value={p.value} className="bg-[#1a1a1a]">
                                                {p.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-1">
                                        Display Order
                                    </label>
                                    <input
                                        type="number"
                                        value={formData.display_order}
                                        onChange={(e) => setFormData({ ...formData, display_order: parseInt(e.target.value) || 0 })}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-amber-500"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-1">
                                        Start Date
                                    </label>
                                    <input
                                        type="date"
                                        value={formData.start_date}
                                        onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-amber-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-1">
                                        End Date (Optional)
                                    </label>
                                    <input
                                        type="date"
                                        value={formData.end_date}
                                        onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-amber-500"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-1">
                                        Link URL (Optional)
                                    </label>
                                    <input
                                        type="url"
                                        value={formData.link_url}
                                        onChange={(e) => setFormData({ ...formData, link_url: e.target.value })}
                                        placeholder="https://..."
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-amber-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-1">
                                        Link Text (Optional)
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.link_text}
                                        onChange={(e) => setFormData({ ...formData, link_text: e.target.value })}
                                        placeholder="e.g. View Schedule"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-amber-500"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-1">
                                        Photo / Poster URL (Optional)
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.image_url}
                                        onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                                        placeholder="/assets/images/..."
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-amber-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-1">
                                        Zoom / YouTube Live URL (Optional)
                                    </label>
                                    <input
                                        type="url"
                                        value={formData.live_url}
                                        onChange={(e) => setFormData({ ...formData, live_url: e.target.value })}
                                        placeholder="https://youtube.com/... or Zoom link"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-amber-500"
                                    />
                                </div>
                            </div>

                            <label className="flex items-center gap-2 text-xs text-amber-300 font-semibold cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={formData.is_live}
                                    onChange={(e) => setFormData({ ...formData, is_live: e.target.checked })}
                                    className="rounded border-white/20 bg-white/5 text-amber-500"
                                />
                                <span>Mark as Live Broadcast Now (Pins Live Banner at top of Divine Updates)</span>
                            </label>

                            <div className="pt-2">
                                <label className="flex items-center gap-2 cursor-pointer text-sm">
                                    <input
                                        type="checkbox"
                                        checked={formData.is_active}
                                        onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                                        className="rounded bg-white/10 border-white/20 text-amber-500 focus:ring-0"
                                    />
                                    <span>Active (Display immediately on website)</span>
                                </label>
                            </div>

                            <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white text-sm transition"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-semibold text-sm shadow-lg transition"
                                >
                                    {editingItem ? 'Update' : 'Publish'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
