import React, { useState, useEffect } from 'react';
import client from '../api/client';
import { Clock, Plus, Edit2, Trash2, X } from 'lucide-react';

export default function ManageTimeline() {
    const [timeline, setTimeline] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [actionMsg, setActionMsg] = useState(null);
    const [errorMsg, setErrorMsg] = useState(null);

    const [formData, setFormData] = useState({
        year: '',
        title: '',
        description: '',
        image_url: '',
        order_index: 0,
        is_active: true,
    });

    const fetchTimeline = async () => {
        try {
            const res = await client.get('/timeline');
            setTimeline(res.data || []);
        } catch (err) {
            console.error('Error fetching timeline:', err);
            setErrorMsg('Failed to load historical timeline.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        let isMounted = true;
        client.get('/timeline')
            .then((res) => {
                if (isMounted) {
                    setTimeline(res.data || []);
                    setLoading(false);
                }
            })
            .catch((err) => {
                if (isMounted) {
                    console.error('Error fetching timeline:', err);
                    setErrorMsg('Failed to load historical timeline.');
                    setLoading(false);
                }
            });
        return () => { isMounted = false; };
    }, []);

    const resetForm = () => {
        setFormData({
            year: '',
            title: '',
            description: '',
            image_url: '',
            order_index: timeline.length + 1,
            is_active: true,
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
            year: item.year,
            title: item.title,
            description: item.description,
            image_url: item.image_url || '',
            order_index: item.order_index ?? 0,
            is_active: Boolean(item.is_active),
        });
        setErrorMsg(null);
        setIsModalOpen(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this historical milestone?')) return;
        try {
            await client.delete(`/timeline/${id}`);
            setActionMsg('Milestone deleted successfully.');
            setTimeout(() => setActionMsg(null), 3000);
            fetchTimeline();
        } catch (err) {
            console.error('Error deleting milestone:', err);
            setErrorMsg('Failed to delete milestone.');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingItem) {
                await client.put(`/timeline/${editingItem.id}`, formData);
                setActionMsg('Milestone updated successfully!');
            } else {
                await client.post('/timeline', formData);
                setActionMsg('Milestone created successfully!');
            }
            setTimeout(() => setActionMsg(null), 3000);
            setIsModalOpen(false);
            fetchTimeline();
        } catch (err) {
            console.error('Error saving milestone:', err);
            setErrorMsg('Failed to save milestone.');
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/5 p-6 rounded-2xl border border-white/10">
                <div>
                    <h2 className="text-2xl font-bold flex items-center gap-3">
                        <Clock className="text-amber-400" /> Historical Timeline & Heritage Milestones
                    </h2>
                    <p className="text-white/60 text-sm mt-1">
                        Chronicle the journey of Jambudweep Hastinapur from 1974 to the present day.
                    </p>
                </div>
                <button
                    onClick={handleOpenAdd}
                    className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 text-white px-5 py-2.5 rounded-xl font-semibold shadow-lg transition"
                >
                    <Plus size={18} /> Add Milestone
                </button>
            </div>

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

            {loading ? (
                <div className="p-12 text-center text-white/50">Loading timeline...</div>
            ) : (
                <div className="space-y-4">
                    {timeline.map((item) => (
                        <div
                            key={item.id}
                            className="bg-white/5 border border-white/10 rounded-2xl p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-white/20 transition"
                        >
                            <div className="flex items-start gap-4">
                                <div className="px-3.5 py-2 bg-amber-500/20 text-amber-400 rounded-xl font-bold font-serif text-lg border border-amber-500/30">
                                    {item.year}
                                </div>
                                <div className="space-y-1">
                                    <h3 className="font-bold text-base text-white">{item.title}</h3>
                                    <p className="text-sm text-white/60 max-w-3xl">{item.description}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-2 self-end md:self-center">
                                <button
                                    onClick={() => handleEdit(item)}
                                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition"
                                >
                                    <Edit2 size={16} />
                                </button>
                                <button
                                    onClick={() => handleDelete(item.id)}
                                    className="p-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="bg-[#141414] border border-white/15 rounded-2xl w-full max-w-lg p-6 space-y-4 shadow-2xl">
                        <div className="flex justify-between items-center border-b border-white/10 pb-4">
                            <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                <Clock className="text-amber-400" size={20} />
                                {editingItem ? 'Edit Milestone' : 'Add Milestone'}
                            </h3>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="text-white/50 hover:text-white"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-white/70 uppercase mb-1">
                                        Year *
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.year}
                                        onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                                        placeholder="e.g. 1974"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white text-sm focus:outline-none focus:border-amber-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-white/70 uppercase mb-1">
                                        Order Index
                                    </label>
                                    <input
                                        type="number"
                                        value={formData.order_index}
                                        onChange={(e) => setFormData({ ...formData, order_index: parseInt(e.target.value) || 0 })}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white text-sm focus:outline-none focus:border-amber-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-white/70 uppercase mb-1">
                                    Milestone Title *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    placeholder="e.g. Divine Inspiration & Vision"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white text-sm focus:outline-none focus:border-amber-500"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-white/70 uppercase mb-1">
                                    Description *
                                </label>
                                <textarea
                                    required
                                    rows="3"
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white text-sm focus:outline-none focus:border-amber-500 resize-none"
                                />
                            </div>

                            <div>
                                <label className="flex items-center gap-2 cursor-pointer text-sm">
                                    <input
                                        type="checkbox"
                                        checked={formData.is_active}
                                        onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                                        className="rounded bg-white/10 border-white/20 text-amber-500 focus:ring-0"
                                    />
                                    <span>Active / Visible</span>
                                </label>
                            </div>

                            <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="px-5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 text-sm"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-6 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold text-sm shadow-lg"
                                >
                                    {editingItem ? 'Update' : 'Save'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
