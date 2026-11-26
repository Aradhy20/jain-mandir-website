import React, { useState, useEffect } from 'react';
import client from '../api/client';
import { Sliders, Eye, EyeOff, Edit2, X, CheckCircle, ArrowUpDown } from 'lucide-react';

export default function ManageHomepage() {
    const [sections, setSections] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingSection, setEditingSection] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [actionMsg, setActionMsg] = useState(null);
    const [errorMsg, setErrorMsg] = useState(null);

    const [formData, setFormData] = useState({
        display_name: '',
        description: '',
        display_order: 0,
        is_active: true,
    });

    const fetchSections = async () => {
        try {
            const res = await client.get('/homepage-sections');
            setSections(res.data || []);
        } catch (err) {
            console.error('Error fetching sections:', err);
            setErrorMsg('Failed to load homepage sections.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        let isMounted = true;
        client.get('/homepage-sections')
            .then((res) => {
                if (isMounted) {
                    setSections(res.data || []);
                    setLoading(false);
                }
            })
            .catch((err) => {
                if (isMounted) {
                    console.error('Error fetching sections:', err);
                    setErrorMsg('Failed to load homepage sections.');
                    setLoading(false);
                }
            });
        return () => { isMounted = false; };
    }, []);

    const handleToggle = async (section) => {
        try {
            const res = await client.post(`/homepage-sections/${section.id}/toggle`);
            setActionMsg(res.data?.message || 'Section visibility toggled.');
            setTimeout(() => setActionMsg(null), 3000);
            fetchSections();
        } catch (err) {
            console.error('Error toggling section:', err);
            setErrorMsg('Failed to toggle section visibility.');
        }
    };

    const handleEdit = (section) => {
        setEditingSection(section);
        setFormData({
            display_name: section.display_name,
            description: section.description || '',
            display_order: section.display_order ?? 0,
            is_active: Boolean(section.is_active),
        });
        setErrorMsg(null);
        setIsModalOpen(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await client.put(`/homepage-sections/${editingSection.id}`, formData);
            setActionMsg('Section updated successfully!');
            setTimeout(() => setActionMsg(null), 3000);
            setIsModalOpen(false);
            fetchSections();
        } catch (err) {
            console.error('Error updating section:', err);
            setErrorMsg('Failed to update section.');
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                <h2 className="text-2xl font-bold flex items-center gap-3">
                    <Sliders className="text-amber-400" /> Homepage Sections & Structure
                </h2>
                <p className="text-white/60 text-sm mt-1">
                    Control visibility, display order, and headers of all homepage modules dynamically without redeploying code.
                </p>
            </div>

            {/* Notifications */}
            {actionMsg && (
                <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-xl text-sm flex items-center gap-2">
                    <CheckCircle size={16} /> {actionMsg}
                </div>
            )}
            {errorMsg && (
                <div className="p-4 bg-rose-500/10 border border-rose-500/30 text-rose-400 rounded-xl text-sm">
                    {errorMsg}
                </div>
            )}

            {/* Sections Table/List */}
            {loading ? (
                <div className="p-12 text-center text-white/50">Loading sections...</div>
            ) : (
                <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                    <div className="px-6 py-4 border-b border-white/10 flex justify-between items-center bg-white/[0.02]">
                        <span className="text-xs font-semibold text-white/60 uppercase tracking-wider">
                            Total Configured Sections: {sections.length}
                        </span>
                        <span className="text-xs text-white/40 flex items-center gap-1">
                            <ArrowUpDown size={12} /> Ordered by display index
                        </span>
                    </div>

                    <div className="divide-y divide-white/5">
                        {sections.map((sec) => (
                            <div
                                key={sec.id}
                                className={`p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 transition duration-200 ${
                                    sec.is_active ? 'hover:bg-white/[0.02]' : 'opacity-60 bg-black/20'
                                }`}
                            >
                                <div className="space-y-1">
                                    <div className="flex items-center gap-3 flex-wrap">
                                        <span className="w-7 h-7 rounded-lg bg-white/10 text-white font-mono text-xs flex items-center justify-center font-bold">
                                            {sec.display_order}
                                        </span>
                                        <h3 className="font-bold text-base text-white">{sec.display_name}</h3>
                                        <span className="text-xs font-mono text-amber-400/80 bg-amber-500/10 px-2 py-0.5 rounded">
                                            {sec.section_key}
                                        </span>
                                        <span
                                            className={`px-2 py-0.5 rounded text-[11px] font-bold uppercase ${
                                                sec.is_active ? 'bg-emerald-500/20 text-emerald-400' : 'bg-white/10 text-white/40'
                                            }`}
                                        >
                                            {sec.is_active ? 'Visible' : 'Hidden'}
                                        </span>
                                    </div>
                                    {sec.description && (
                                        <p className="text-xs text-white/50 pl-10">{sec.description}</p>
                                    )}
                                </div>

                                <div className="flex items-center gap-2 self-end sm:self-center">
                                    <button
                                        onClick={() => handleToggle(sec)}
                                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition ${
                                            sec.is_active
                                                ? 'bg-rose-500/10 hover:bg-rose-500/20 text-rose-400'
                                                : 'bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400'
                                        }`}
                                    >
                                        {sec.is_active ? (
                                            <>
                                                <EyeOff size={14} /> Hide
                                            </>
                                        ) : (
                                            <>
                                                <Eye size={14} /> Show
                                            </>
                                        )}
                                    </button>
                                    <button
                                        onClick={() => handleEdit(sec)}
                                        className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition"
                                        title="Edit"
                                    >
                                        <Edit2 size={16} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Edit Modal */}
            {isModalOpen && editingSection && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="bg-[#141414] border border-white/15 rounded-2xl w-full max-w-lg p-6 space-y-5 shadow-2xl">
                        <div className="flex justify-between items-center border-b border-white/10 pb-4">
                            <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                <Sliders className="text-amber-400" size={20} />
                                Edit Section: {editingSection.section_key}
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
                                    Display Name *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={formData.display_name}
                                    onChange={(e) => setFormData({ ...formData, display_name: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-amber-500"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-1">
                                    Description / Purpose
                                </label>
                                <textarea
                                    rows="2"
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-amber-500 resize-none"
                                />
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

                            <div className="pt-2">
                                <label className="flex items-center gap-2 cursor-pointer text-sm">
                                    <input
                                        type="checkbox"
                                        checked={formData.is_active}
                                        onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                                        className="rounded bg-white/10 border-white/20 text-amber-500 focus:ring-0"
                                    />
                                    <span>Visible on Website</span>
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
                                    Save Changes
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
