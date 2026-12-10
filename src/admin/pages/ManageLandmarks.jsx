import React, { useState, useEffect } from 'react';
import client from '../api/client';
import { MapPin, Plus, Edit2, Trash2, X, Compass } from 'lucide-react';

export default function ManageLandmarks() {
    const [landmarks, setLandmarks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [actionMsg, setActionMsg] = useState(null);
    const [errorMsg, setErrorMsg] = useState(null);

    const [formData, setFormData] = useState({
        name: '',
        hindi_name: '',
        category: 'campus',
        short_description: '',
        short_description_hi: '',
        full_description: '',
        architectural_significance: '',
        cosmology_reference: '',
        image_url: '',
        image_alt_en: '',
        image_alt_hi: '',
        image_credit: '',
        location: 'Hastinapur, Uttar Pradesh',
        status: 'published',
        tour_enabled: true,
        tour_zone: 'Core Mandala',
        map_x: 50,
        map_y: 50,
        video_id: '',
        source_attribution: '',
        verified_notes: '',
        display_order: 0,
        is_featured: true,
    });

    const fetchLandmarks = async () => {
        try {
            const res = await client.get('/landmarks');
            setLandmarks(res.data || []);
        } catch (err) {
            console.error('Error fetching landmarks:', err);
            setErrorMsg('Failed to load landmarks.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        let isMounted = true;
        client.get('/landmarks')
            .then((res) => {
                if (isMounted) {
                    setLandmarks(res.data || []);
                    setLoading(false);
                }
            })
            .catch((err) => {
                if (isMounted) {
                    console.error('Error fetching landmarks:', err);
                    setErrorMsg('Failed to load landmarks.');
                    setLoading(false);
                }
            });
        return () => { isMounted = false; };
    }, []);

    const resetForm = () => {
        setFormData({
            name: '',
            hindi_name: '',
            category: 'campus',
            short_description: '',
            short_description_hi: '',
            full_description: '',
            architectural_significance: '',
            cosmology_reference: '',
            image_url: '',
            image_alt_en: '',
            image_alt_hi: '',
            image_credit: '',
            location: 'Hastinapur, Uttar Pradesh',
            status: 'published',
            tour_enabled: true,
            tour_zone: 'Sacred Temples',
            map_x: 50,
            map_y: 50,
            video_id: '',
            source_attribution: '',
            verified_notes: '',
            display_order: landmarks.length + 1,
            is_featured: true,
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
            name: item.name || '',
            hindi_name: item.hindi_name || '',
            category: item.category || 'campus',
            short_description: item.short_description || '',
            short_description_hi: item.short_description_hi || '',
            full_description: item.full_description || '',
            architectural_significance: item.architectural_significance || '',
            cosmology_reference: item.cosmology_reference || '',
            image_url: item.image_url || '',
            image_alt_en: item.image_alt_en || '',
            image_alt_hi: item.image_alt_hi || '',
            image_credit: item.image_credit || '',
            location: item.location || 'Hastinapur, Uttar Pradesh',
            status: item.status || 'published',
            tour_enabled: item.tour_enabled !== false,
            tour_zone: item.tour_zone || 'Sacred Temples',
            map_x: item.map_x ?? 50,
            map_y: item.map_y ?? 50,
            video_id: item.video_id || '',
            source_attribution: item.source_attribution || '',
            verified_notes: item.verified_notes || '',
            display_order: item.display_order ?? 0,
            is_featured: Boolean(item.is_featured),
        });
        setErrorMsg(null);
        setIsModalOpen(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this landmark?')) return;
        try {
            await client.delete(`/landmarks/${id}`);
            setActionMsg('Landmark deleted successfully.');
            setTimeout(() => setActionMsg(null), 3000);
            fetchLandmarks();
        } catch (err) {
            console.error('Error deleting landmark:', err);
            setErrorMsg(err.response?.data?.message || 'Failed to delete landmark.');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMsg(null);
        const payload = {
            ...formData,
            map_x: formData.map_x === '' ? null : Number(formData.map_x),
            map_y: formData.map_y === '' ? null : Number(formData.map_y),
            display_order: Number(formData.display_order) || 0,
        };
        try {
            if (editingItem) {
                await client.put(`/landmarks/${editingItem.id}`, payload);
                setActionMsg('Landmark & Virtual Tour stop updated successfully!');
            } else {
                await client.post('/landmarks', payload);
                setActionMsg('Landmark & Virtual Tour stop created successfully!');
            }
            setTimeout(() => setActionMsg(null), 3000);
            setIsModalOpen(false);
            fetchLandmarks();
        } catch (err) {
            console.error('Error saving landmark:', err);
            setErrorMsg(err.response?.data?.message || 'Failed to save landmark.');
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/5 p-6 rounded-2xl border border-white/10">
                <div>
                    <h2 className="text-2xl font-bold flex items-center gap-3 text-white">
                        <MapPin className="text-amber-400" /> Jambudweep Landmarks & Virtual Tour Stops
                    </h2>
                    <p className="text-white/60 text-sm mt-1">
                        Manage architectural landmarks, coordinates, verified photo provenance, and guided Virtual Tour stops.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={handleOpenAdd}
                    className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white px-5 py-2.5 rounded-xl font-semibold shadow-lg transition"
                >
                    <Plus size={18} /> Add Landmark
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
                <div className="p-12 text-center text-white/50">Loading landmarks...</div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {landmarks.map((item) => (
                        <div
                            key={item.id}
                            className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-white/20 transition"
                        >
                            <div>
                                {item.image_url && (
                                    <div className="aspect-video bg-black/50 overflow-hidden relative">
                                        <img
                                            src={item.image_url}
                                            alt={item.name}
                                            className="w-full h-full object-cover"
                                        />
                                        {item.tour_enabled && (
                                            <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500 text-black text-[10px] font-bold">
                                                <Compass size={11} /> Tour Active
                                            </span>
                                        )}
                                    </div>
                                )}
                                <div className="p-5 space-y-2">
                                    <div className="flex items-start justify-between gap-2">
                                        <h3 className="font-bold text-lg text-white leading-snug">{item.name}</h3>
                                        {item.hindi_name && (
                                            <span className="text-xs text-amber-400 shrink-0">
                                                {item.hindi_name}
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-xs text-white/60 line-clamp-2">
                                        {item.short_description}
                                    </p>
                                    {item.tour_zone && (
                                        <span className="inline-block text-[11px] bg-white/10 text-white/70 px-2.5 py-0.5 rounded">
                                            {item.tour_zone}
                                            {item.map_x !== null && item.map_y !== null ? ` (${item.map_x}%, ${item.map_y}%)` : ''}
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div className="p-4 border-t border-white/10 flex justify-between items-center">
                                <span className="text-xs font-mono text-white/40">Order: {item.display_order}</span>
                                <div className="flex gap-2">
                                    <button
                                        type="button"
                                        onClick={() => handleEdit(item)}
                                        className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition"
                                    >
                                        <Edit2 size={15} />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => handleDelete(item.id)}
                                        className="p-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition"
                                    >
                                        <Trash2 size={15} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {isModalOpen && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
                    <div className="bg-[#141414] border border-white/15 rounded-2xl w-full max-w-2xl p-6 space-y-4 my-8 shadow-2xl max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center border-b border-white/10 pb-4">
                            <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                <MapPin className="text-amber-400" size={20} />
                                {editingItem ? 'Edit Landmark & Tour Stop' : 'Add Landmark & Tour Stop'}
                            </h3>
                            <button
                                type="button"
                                onClick={() => setIsModalOpen(false)}
                                className="text-white/50 hover:text-white"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4 text-sm">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-white/70 uppercase mb-1">
                                        Name (English) *
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-amber-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-white/70 uppercase mb-1">
                                        Name (Hindi)
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.hindi_name}
                                        onChange={(e) => setFormData({ ...formData, hindi_name: e.target.value })}
                                        placeholder="उदा. सुमेरु पर्वत"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-amber-500"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-white/70 uppercase mb-1">
                                        Tour Zone
                                    </label>
                                    <select
                                        value={formData.tour_zone}
                                        onChange={(e) => setFormData({ ...formData, tour_zone: e.target.value })}
                                        className="w-full bg-[#1c1c1c] border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                                    >
                                        <option value="Core Mandala">Core Mandala</option>
                                        <option value="Sacred Temples">Sacred Temples</option>
                                        <option value="Water Channels">Water Channels</option>
                                        <option value="Research & Memorials">Research & Memorials</option>
                                        <option value="Hastinapur Sacred Heritage">Hastinapur Sacred Heritage</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-white/70 uppercase mb-1">
                                        Map Pin X (0–100%)
                                    </label>
                                    <input
                                        type="number"
                                        step="0.5"
                                        min="0"
                                        max="100"
                                        value={formData.map_x}
                                        onChange={(e) => setFormData({ ...formData, map_x: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-white/70 uppercase mb-1">
                                        Map Pin Y (0–100%)
                                    </label>
                                    <input
                                        type="number"
                                        step="0.5"
                                        min="0"
                                        max="100"
                                        value={formData.map_y}
                                        onChange={(e) => setFormData({ ...formData, map_y: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-white/70 uppercase mb-1">
                                        Verified Photo URL
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.image_url}
                                        onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                                        placeholder="/assets/images/heritage/..."
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-amber-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-white/70 uppercase mb-1">
                                        Heritage Slider Category
                                    </label>
                                    <select
                                        value={formData.category}
                                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                                    >
                                        <option value="campus" className="bg-[#18181b]">Category A — Jambudweep Campus</option>
                                        <option value="hastinapur" className="bg-[#18181b]">Category B — Other Hastinapur Tirths</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-white/70 uppercase mb-1">
                                        Publication Status
                                    </label>
                                    <select
                                        value={formData.status}
                                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                                    >
                                        <option value="published" className="bg-[#18181b]">Published (Verified Photo)</option>
                                        <option value="pending" className="bg-[#18181b]">Pending Photo Approval</option>
                                        <option value="draft" className="bg-[#18181b]">Draft</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-white/70 uppercase mb-1">
                                        Image Credit
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.image_credit}
                                        onChange={(e) => setFormData({ ...formData, image_credit: e.target.value })}
                                        placeholder="Shri Digambar Jain Trilok Shodh Sansthan"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-white/70 uppercase mb-1">
                                        YouTube Documentary ID (Optional)
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.video_id}
                                        onChange={(e) => setFormData({ ...formData, video_id: e.target.value })}
                                        placeholder="qIw-zXD312M"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-amber-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-white/70 uppercase mb-1">
                                    Short Description *
                                </label>
                                <textarea
                                    required
                                    rows="2"
                                    value={formData.short_description}
                                    onChange={(e) => setFormData({ ...formData, short_description: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-amber-500"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-white/70 uppercase mb-1">
                                    Full Heritage Description
                                </label>
                                <textarea
                                    rows="3"
                                    value={formData.full_description}
                                    onChange={(e) => setFormData({ ...formData, full_description: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-amber-500"
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-white/70 uppercase mb-1">
                                        Architectural Significance
                                    </label>
                                    <textarea
                                        rows="2"
                                        value={formData.architectural_significance}
                                        onChange={(e) => setFormData({ ...formData, architectural_significance: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-amber-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-white/70 uppercase mb-1">
                                        Cosmology Reference
                                    </label>
                                    <textarea
                                        rows="2"
                                        value={formData.cosmology_reference}
                                        onChange={(e) => setFormData({ ...formData, cosmology_reference: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-amber-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-white/70 uppercase mb-1">
                                    Source Attribution & Verification Note
                                </label>
                                <input
                                    type="text"
                                    value={formData.source_attribution}
                                    onChange={(e) => setFormData({ ...formData, source_attribution: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-amber-500"
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
                                <div>
                                    <label className="block text-xs font-semibold text-white/70 uppercase mb-1">
                                        Display Order
                                    </label>
                                    <input
                                        type="number"
                                        value={formData.display_order}
                                        onChange={(e) => setFormData({ ...formData, display_order: parseInt(e.target.value, 10) || 0 })}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-amber-500"
                                    />
                                </div>
                                <label className="flex items-center gap-2 cursor-pointer pt-4">
                                    <input
                                        type="checkbox"
                                        checked={formData.tour_enabled}
                                        onChange={(e) => setFormData({ ...formData, tour_enabled: e.target.checked })}
                                        className="rounded bg-white/10 border-white/20 text-amber-500"
                                    />
                                    <span>Include in Virtual Tour</span>
                                </label>
                                <label className="flex items-center gap-2 cursor-pointer pt-4">
                                    <input
                                        type="checkbox"
                                        checked={formData.is_featured}
                                        onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
                                        className="rounded bg-white/10 border-white/20 text-amber-500"
                                    />
                                    <span>Featured on Homepage</span>
                                </label>
                            </div>

                            <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="px-5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/70"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-6 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold shadow-lg"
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
