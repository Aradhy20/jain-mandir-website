import React, { useState, useEffect } from 'react';
import client from '../api/client';
import { HelpCircle, Plus, Edit2, Trash2, X } from 'lucide-react';

const CATEGORIES = [
    { value: 'general', label: 'General / सामान्य' },
    { value: 'darshan', label: 'Darshan & Timings / दर्शन व समय' },
    { value: 'accommodation', label: 'Accommodation / धर्मशाला' },
    { value: 'guidelines', label: 'Guidelines & Code of Conduct / नियम' },
];

export default function ManageFaqs() {
    const [faqs, setFaqs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [actionMsg, setActionMsg] = useState(null);
    const [errorMsg, setErrorMsg] = useState(null);

    const [formData, setFormData] = useState({
        question: '',
        answer: '',
        category: 'general',
        display_order: 0,
        is_active: true,
    });

    const fetchFaqs = async () => {
        try {
            const res = await client.get('/faqs');
            setFaqs(res.data || []);
        } catch (err) {
            console.error('Error fetching FAQs:', err);
            setErrorMsg('Failed to load FAQs.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        let isMounted = true;
        client.get('/faqs')
            .then((res) => {
                if (isMounted) {
                    setFaqs(res.data || []);
                    setLoading(false);
                }
            })
            .catch((err) => {
                if (isMounted) {
                    console.error('Error fetching FAQs:', err);
                    setErrorMsg('Failed to load FAQs.');
                    setLoading(false);
                }
            });
        return () => { isMounted = false; };
    }, []);

    const resetForm = () => {
        setFormData({
            question: '',
            answer: '',
            category: 'general',
            display_order: faqs.length + 1,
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
            question: item.question,
            answer: item.answer,
            category: item.category || 'general',
            display_order: item.display_order ?? 0,
            is_active: Boolean(item.is_active),
        });
        setErrorMsg(null);
        setIsModalOpen(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this FAQ?')) return;
        try {
            await client.delete(`/faqs/${id}`);
            setActionMsg('FAQ deleted successfully.');
            setTimeout(() => setActionMsg(null), 3000);
            fetchFaqs();
        } catch (err) {
            console.error('Error deleting FAQ:', err);
            setErrorMsg('Failed to delete FAQ.');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingItem) {
                await client.put(`/faqs/${editingItem.id}`, formData);
                setActionMsg('FAQ updated successfully!');
            } else {
                await client.post('/faqs', formData);
                setActionMsg('FAQ created successfully!');
            }
            setTimeout(() => setActionMsg(null), 3000);
            setIsModalOpen(false);
            fetchFaqs();
        } catch (err) {
            console.error('Error saving FAQ:', err);
            setErrorMsg('Failed to save FAQ.');
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/5 p-6 rounded-2xl border border-white/10">
                <div>
                    <h2 className="text-2xl font-bold flex items-center gap-3">
                        <HelpCircle className="text-amber-400" /> Pilgrim FAQs & Queries
                    </h2>
                    <p className="text-white/60 text-sm mt-1">
                        Manage frequently asked questions regarding temple entry, accommodation, timings, and conduct.
                    </p>
                </div>
                <button
                    onClick={handleOpenAdd}
                    className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 text-white px-5 py-2.5 rounded-xl font-semibold shadow-lg transition"
                >
                    <Plus size={18} /> Add FAQ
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
                <div className="p-12 text-center text-white/50">Loading FAQs...</div>
            ) : (
                <div className="space-y-4">
                    {faqs.map((item) => (
                        <div
                            key={item.id}
                            className="bg-white/5 border border-white/10 rounded-2xl p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-white/20 transition"
                        >
                            <div className="space-y-2 flex-1">
                                <div className="flex items-center gap-2 flex-wrap">
                                    <span className="text-xs font-semibold uppercase px-2.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                                        {item.category}
                                    </span>
                                    <h3 className="font-bold text-base text-white">{item.question}</h3>
                                </div>
                                <p className="text-sm text-white/70 line-clamp-3">{item.answer}</p>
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
                                <HelpCircle className="text-amber-400" size={20} />
                                {editingItem ? 'Edit FAQ' : 'Add FAQ'}
                            </h3>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="text-white/50 hover:text-white"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-xs font-semibold text-white/70 uppercase mb-1">
                                    Category *
                                </label>
                                <select
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-amber-500"
                                >
                                    {CATEGORIES.map((cat) => (
                                        <option key={cat.value} value={cat.value} className="bg-[#1a1a1a]">
                                            {cat.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-white/70 uppercase mb-1">
                                    Question *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={formData.question}
                                    onChange={(e) => setFormData({ ...formData, question: e.target.value })}
                                    placeholder="e.g. What are the darshan timings?"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white text-sm focus:outline-none focus:border-amber-500"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-white/70 uppercase mb-1">
                                    Answer *
                                </label>
                                <textarea
                                    required
                                    rows="4"
                                    value={formData.answer}
                                    onChange={(e) => setFormData({ ...formData, answer: e.target.value })}
                                    placeholder="Comprehensive and courteous answer..."
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white text-sm focus:outline-none focus:border-amber-500 resize-none"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-white/70 uppercase mb-1">
                                        Display Order
                                    </label>
                                    <input
                                        type="number"
                                        value={formData.display_order}
                                        onChange={(e) => setFormData({ ...formData, display_order: parseInt(e.target.value) || 0 })}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white text-sm focus:outline-none focus:border-amber-500"
                                    />
                                </div>
                                <div className="flex items-center pt-6">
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
