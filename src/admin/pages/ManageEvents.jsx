import React, { useState, useEffect } from 'react';
import client from '../api/client';
import { Plus, Edit2, Trash2, X, Sparkles, ExternalLink } from 'lucide-react';

const ManageEvents = () => {
    const [events, setEvents] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingEvent, setEditingEvent] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        event_date: '',
        end_date: '',
        location: '',
        image_url: '',
        live_url: '',
        is_popup: false,
    });

    const fetchEvents = async () => {
        try {
            const response = await client.get('/events');
            setEvents(response.data);
        } catch (err) {
            console.error('Error fetching events:', err);
        }
    };

    useEffect(() => {
        let active = true;
        client.get('/events')
            .then((res) => { if (active) setEvents(res.data); })
            .catch((err) => console.error('Error fetching events:', err));
        return () => { active = false; };
    }, []);

    const handleEdit = (event) => {
        setEditingEvent(event);
        setFormData({
            title: event.title,
            description: event.description,
            event_date: event.event_date ? event.event_date.slice(0, 10) : '',
            end_date: event.end_date ? event.end_date.slice(0, 10) : '',
            location: event.location || '',
            image_url: event.image_url || '',
            live_url: event.live_url || '',
            is_popup: Boolean(event.is_popup),
        });
        setIsModalOpen(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this event?')) {
            try {
                await client.delete(`/events/${id}`);
                fetchEvents();
            } catch (err) {
                console.error('Error deleting event:', err);
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingEvent) {
                await client.put(`/events/${editingEvent.id}`, formData);
            } else {
                await client.post('/events', formData);
            }
            setIsModalOpen(false);
            setEditingEvent(null);
            setFormData({
                title: '',
                description: '',
                event_date: '',
                end_date: '',
                location: '',
                image_url: '',
                live_url: '',
                is_popup: false,
            });
            fetchEvents();
        } catch (err) {
            console.error('Error saving event:', err);
        }
    };

    const today = new Date().toISOString().slice(0, 10);

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-3xl font-bold text-white">Manage Events &amp; Homepage Popup</h2>
                    <p className="text-white/40">Schedule events, attach live stream links, and choose the active Homepage Popup poster</p>
                </div>
                <button
                    onClick={() => {
                        setEditingEvent(null);
                        setFormData({
                            title: '',
                            description: '',
                            event_date: '',
                            end_date: '',
                            location: '',
                            image_url: '',
                            live_url: 'https://www.youtube.com/@ganinigyanmatimataji/streams',
                            is_popup: false,
                        });
                        setIsModalOpen(true);
                    }}
                    className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl flex items-center gap-2 transition-all shadow-lg shadow-orange-500/20"
                >
                    <Plus size={20} />
                    <span>New Event</span>
                </button>
            </div>

            <div className="bg-[#111111] border border-white/10 rounded-2xl overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-white/5 text-white/60 text-sm uppercase">
                        <tr>
                            <th className="px-6 py-4 font-medium">Event Title</th>
                            <th className="px-6 py-4 font-medium">Dates</th>
                            <th className="px-6 py-4 font-medium">Status / Popup</th>
                            <th className="px-6 py-4 font-medium text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {events.map((event) => {
                            const effectiveEnd = (event.end_date || event.event_date || '').slice(0, 10);
                            const isPast = effectiveEnd && effectiveEnd < today;
                            return (
                                <tr key={event.id} className="hover:bg-white/[0.02] transition-colors group">
                                    <td className="px-6 py-4 font-medium text-white">
                                        <div className="flex items-center gap-3">
                                            {event.image_url && (
                                                <img
                                                    src={event.image_url}
                                                    alt={event.title}
                                                    className="w-10 h-10 rounded-lg object-cover border border-white/10 shrink-0"
                                                />
                                            )}
                                            <div>
                                                <p>{event.title}</p>
                                                <p className="text-xs text-white/40">{event.location || 'Jambudweep'}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-white/60 text-sm">
                                        {event.event_date ? event.event_date.slice(0, 10) : 'TBD'}
                                        {event.end_date ? ` → ${event.end_date.slice(0, 10)}` : ''}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-wrap gap-2 items-center">
                                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${isPast ? 'bg-white/10 text-white/60' : 'bg-emerald-500/20 text-emerald-300'}`}>
                                                {isPast ? 'Past Event' : 'Upcoming'}
                                            </span>
                                            {event.is_popup && (
                                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-400/30">
                                                    <Sparkles size={11} /> Homepage Popup
                                                </span>
                                            )}
                                            {event.live_url && (
                                                <a href={event.live_url} target="_blank" rel="noopener noreferrer" className="text-orange-400 hover:underline inline-flex items-center gap-1 text-xs">
                                                    <ExternalLink size={12} /> Live
                                                </a>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex justify-end gap-2 opacity-80 group-hover:opacity-100 transition-opacity">
                                            <button onClick={() => handleEdit(event)} className="p-2 text-white/60 hover:text-orange-400 hover:bg-orange-400/10 rounded-lg" aria-label="Edit event">
                                                <Edit2 size={18} />
                                            </button>
                                            <button onClick={() => handleDelete(event.id)} className="p-2 text-white/60 hover:text-red-400 hover:bg-red-400/10 rounded-lg" aria-label="Delete event">
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
                    <div className="bg-[#1a1a1a] border border-white/10 rounded-2xl w-full max-w-2xl my-8">
                        <div className="flex justify-between items-center p-6 border-b border-white/10">
                            <h3 className="text-xl font-bold text-white">{editingEvent ? 'Edit Event' : 'New Event'}</h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-white/40 hover:text-white"><X size={24} /></button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm text-white/60 mb-1.5">Title</label>
                                <input type="text" required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm text-white/60 mb-1.5">Start Date</label>
                                    <input type="date" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white" value={formData.event_date} onChange={(e) => setFormData({ ...formData, event_date: e.target.value })} />
                                </div>
                                <div>
                                    <label className="block text-sm text-white/60 mb-1.5">End Date (optional)</label>
                                    <input type="date" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white" value={formData.end_date} onChange={(e) => setFormData({ ...formData, end_date: e.target.value })} />
                                </div>
                                <div>
                                    <label className="block text-sm text-white/60 mb-1.5">Location</label>
                                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm text-white/60 mb-1.5">Poster Image URL</label>
                                    <input type="text" placeholder="/assets/images/events/..." className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white" value={formData.image_url} onChange={(e) => setFormData({ ...formData, image_url: e.target.value })} />
                                </div>
                                <div>
                                    <label className="block text-sm text-white/60 mb-1.5">Live Stream / Broadcast Link</label>
                                    <input type="url" placeholder="https://www.youtube.com/@ganinigyanmatimataji/streams" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white" value={formData.live_url} onChange={(e) => setFormData({ ...formData, live_url: e.target.value })} />
                                </div>
                            </div>
                            <label className="flex items-center gap-3 p-3.5 rounded-xl bg-amber-500/10 border border-amber-400/25 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={formData.is_popup}
                                    onChange={(e) => setFormData({ ...formData, is_popup: e.target.checked })}
                                    className="w-4 h-4 accent-orange-500"
                                />
                                <div>
                                    <span className="text-sm font-bold text-amber-200 block">Show as Active Homepage Popup</span>
                                    <span className="text-xs text-white/50">Enabling this sets this event&apos;s poster as the live Homepage Popup banner.</span>
                                </div>
                            </label>
                            <div>
                                <label className="block text-sm text-white/60 mb-1.5">Event Purpose &amp; Description</label>
                                <textarea rows="4" required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })}></textarea>
                            </div>
                            <div className="flex justify-end gap-4 pt-2">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-2.5 text-white/60">Cancel</button>
                                <button type="submit" className="bg-orange-500 text-white px-8 py-2.5 rounded-xl font-bold">{editingEvent ? 'Update' : 'Create'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManageEvents;
