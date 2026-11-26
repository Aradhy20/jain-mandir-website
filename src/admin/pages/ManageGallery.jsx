import React, { useState, useEffect } from 'react';
import client from '../api/client';
import { Plus, Edit2, Trash2, X, Image as ImageIcon, CheckCircle, ShieldCheck, ExternalLink, Globe } from 'lucide-react';

const MEDIA_CATEGORIES = [
    'Gyanmati Mataji',
    'Jambudweep',
    'Temple Architecture',
    'Sumeru Parvat',
    'Jain Idols',
    'Religious Events',
    'Pravachan',
    'Gallery',
    'Heritage',
    'Festivals',
];

const ManageGallery = () => {
    const [items, setItems] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        image_url: '',
        category: 'Temple Architecture',
        description: '',
        source_url: '',
        attribution: '',
        license_status: 'DJICR Official Archive',
        alt_text: '',
        is_verified: true,
        is_homepage: false,
    });

    const fetchItems = async () => {
        try {
            const response = await client.get('/gallery');
            setItems(response.data);
        } catch (err) {
            console.error('Error fetching gallery items:', err);
        }
    };

    useEffect(() => {
        fetchItems();
    }, []);

    const handleEdit = (item) => {
        setEditingItem(item);
        setFormData({
            title: item.title || '',
            image_url: item.image_url || '',
            category: item.category || 'Temple Architecture',
            description: item.description || '',
            source_url: item.source_url || '',
            attribution: item.attribution || '',
            license_status: item.license_status || 'DJICR Official Archive',
            alt_text: item.alt_text || item.title || '',
            is_verified: item.is_verified ?? true,
            is_homepage: item.is_homepage ?? false,
        });
        setIsModalOpen(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this image?')) {
            try {
                await client.delete(`/gallery/${id}`);
                fetchItems();
            } catch (err) {
                console.error('Error deleting gallery item:', err);
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingItem) {
                await client.put(`/gallery/${editingItem.id}`, formData);
            } else {
                await client.post('/gallery', formData);
            }
            setIsModalOpen(false);
            setEditingItem(null);
            setFormData({
                title: '',
                image_url: '',
                category: 'Temple Architecture',
                description: '',
                source_url: '',
                attribution: '',
                license_status: 'DJICR Official Archive',
                alt_text: '',
                is_verified: true,
                is_homepage: false,
            });
            fetchItems();
        } catch (err) {
            console.error('Error saving gallery item:', err);
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-3xl font-bold text-white">Media Library & Real Photography CMS</h2>
                    <p className="text-white/40">Manage authentic temple imagery, Gyanmati Mataji archives, attribution, and permissions</p>
                </div>
                <button
                    onClick={() => {
                        setEditingItem(null);
                        setFormData({
                            title: '',
                            image_url: '',
                            category: 'Temple Architecture',
                            description: '',
                            source_url: '',
                            attribution: '',
                            license_status: 'DJICR Official Archive',
                            alt_text: '',
                            is_verified: true,
                            is_homepage: false,
                        });
                        setIsModalOpen(true);
                    }}
                    className="bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-xl flex items-center gap-2 transition-all shadow-lg shadow-primary/20 font-semibold"
                >
                    <Plus size={20} />
                    <span>Add Verified Photo</span>
                </button>
            </div>

            {/* Gallery Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map((item) => (
                    <div key={item.id} className="bg-[#111111] border border-white/10 rounded-2xl overflow-hidden group relative flex flex-col justify-between">
                        <div>
                            <div className="relative h-52 overflow-hidden bg-black/40">
                                <img 
                                    src={item.image_url} 
                                    alt={item.alt_text || item.title} 
                                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                                    onError={(e) => { e.target.src = '/use-assets/11.jpg'; }}
                                />
                                <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 bg-black/70 backdrop-blur-md px-2.5 py-1 rounded-full text-[11px] font-medium text-white border border-white/10">
                                    <ShieldCheck size={13} className="text-emerald-400" />
                                    <span>{item.is_verified ? 'Verified Asset' : 'Pending Review'}</span>
                                </div>
                                <span className="absolute bottom-2.5 right-2.5 text-[10px] font-bold uppercase tracking-wider bg-black/80 backdrop-blur-md text-secondary px-2.5 py-1 rounded-md border border-secondary/30">
                                    {item.category || 'Architecture'}
                                </span>
                            </div>
                            <div className="p-4 space-y-2">
                                <h3 className="font-bold text-white text-base leading-snug line-clamp-1">{item.title || 'Untitled Photo'}</h3>
                                <p className="text-xs text-white/50 line-clamp-2">{item.description || 'No description provided.'}</p>
                                <div className="pt-2 border-t border-white/10 flex flex-col gap-1 text-[11px] text-white/40">
                                    {item.attribution && <div><strong>Attribution:</strong> {item.attribution}</div>}
                                    {item.license_status && <div><strong>License:</strong> {item.license_status}</div>}
                                </div>
                            </div>
                        </div>
                        
                        {/* Overlay Actions */}
                        <div className="p-3 bg-white/[0.02] border-t border-white/5 flex justify-end gap-2">
                            <button
                                onClick={() => handleEdit(item)}
                                className="p-2 bg-white/10 text-white hover:text-secondary hover:bg-white/20 rounded-lg transition-all"
                                title="Edit Photo"
                            >
                                <Edit2 size={16} />
                            </button>
                            <button
                                onClick={() => handleDelete(item.id)}
                                className="p-2 bg-white/10 text-white hover:text-red-400 hover:bg-red-500/20 rounded-lg transition-all"
                                title="Delete Photo"
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>
                    </div>
                ))}
                {items.length === 0 && (
                    <div className="col-span-full py-16 text-center bg-[#111111] border border-dashed border-white/10 rounded-2xl">
                        <ImageIcon size={48} className="mx-auto text-white/10 mb-4" />
                        <p className="text-white/40 text-sm">No verified gallery items found. Click 'Add Verified Photo' to register real photographs.</p>
                    </div>
                )}
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
                    <div className="bg-[#1a1a1a] border border-white/10 rounded-2xl w-full max-w-xl my-8 overflow-hidden shadow-2xl">
                        <div className="flex justify-between items-center p-6 border-b border-white/10">
                            <h3 className="text-xl font-bold text-white">
                                {editingItem ? 'Edit Photo & Metadata' : 'Register Verified Photography'}
                            </h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-white/40 hover:text-white">
                                <X size={24} />
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-xs uppercase font-semibold text-white/60 mb-1.5">Photo Title</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    placeholder="e.g. Sumeru Parvat and Kamal Mandir at Sunset"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs uppercase font-semibold text-white/60 mb-1.5">Category</label>
                                    <select
                                        className="w-full bg-[#242424] border border-white/10 rounded-xl px-3 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                                        value={formData.category}
                                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                    >
                                        {MEDIA_CATEGORIES.map((cat) => (
                                            <option key={cat} value={cat}>{cat}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs uppercase font-semibold text-white/60 mb-1.5">License / Permission Status</label>
                                    <select
                                        className="w-full bg-[#242424] border border-white/10 rounded-xl px-3 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                                        value={formData.license_status}
                                        onChange={(e) => setFormData({ ...formData, license_status: e.target.value })}
                                    >
                                        <option value="DJICR Official Archive">DJICR Official Archive</option>
                                        <option value="Public Domain / CC-BY-SA">Public Domain / CC-BY-SA</option>
                                        <option value="News Press License">News Press License (Amar Ujala / Hindustan)</option>
                                        <option value="Institutional Written Permission">Institutional Written Permission</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs uppercase font-semibold text-white/60 mb-1.5">Image Asset URL / Path</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-primary text-sm font-mono"
                                    value={formData.image_url}
                                    onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                                    placeholder="/use-assets/11.jpg or https://..."
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs uppercase font-semibold text-white/60 mb-1.5">Attribution Credit</label>
                                    <input
                                        type="text"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                                        value={formData.attribution}
                                        onChange={(e) => setFormData({ ...formData, attribution: e.target.value })}
                                        placeholder="e.g. HereNow4U / Hastinapur Tirth Archive"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs uppercase font-semibold text-white/60 mb-1.5">Source URL (Reference)</label>
                                    <input
                                        type="url"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                                        value={formData.source_url}
                                        onChange={(e) => setFormData({ ...formData, source_url: e.target.value })}
                                        placeholder="https://herenow4u.net/..."
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs uppercase font-semibold text-white/60 mb-1.5">Accessible Alt Text</label>
                                <input
                                    type="text"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                                    value={formData.alt_text}
                                    onChange={(e) => setFormData({ ...formData, alt_text: e.target.value })}
                                    placeholder="Descriptive text for visually impaired visitors and SEO"
                                />
                            </div>

                            <div>
                                <label className="block text-xs uppercase font-semibold text-white/60 mb-1.5">Description & Historical Context</label>
                                <textarea
                                    rows="2"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    placeholder="Historical context, location, and date of photograph..."
                                ></textarea>
                            </div>

                            <div className="flex items-center gap-6 pt-2">
                                <label className="flex items-center gap-2 cursor-pointer text-sm text-white/80">
                                    <input 
                                        type="checkbox"
                                        checked={formData.is_verified}
                                        onChange={(e) => setFormData({ ...formData, is_verified: e.target.checked })}
                                        className="w-4 h-4 rounded text-primary focus:ring-primary bg-white/10"
                                    />
                                    <span>Verified Authentic Photo</span>
                                </label>
                                <label className="flex items-center gap-2 cursor-pointer text-sm text-white/80">
                                    <input 
                                        type="checkbox"
                                        checked={formData.is_homepage}
                                        onChange={(e) => setFormData({ ...formData, is_homepage: e.target.checked })}
                                        className="w-4 h-4 rounded text-primary focus:ring-primary bg-white/10"
                                    />
                                    <span>Show in Highlights</span>
                                </label>
                            </div>

                            <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="px-5 py-2.5 text-sm text-white/60 hover:text-white"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="bg-primary hover:bg-primary-dark text-white px-6 py-2.5 rounded-xl font-bold transition-all shadow-lg shadow-primary/20 text-sm"
                                >
                                    {editingItem ? 'Update Photo Record' : 'Save Photo Record'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManageGallery;
