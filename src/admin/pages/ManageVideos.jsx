import React, { useState, useEffect, useMemo } from 'react';
import client from '../api/client';
import { 
    Plus, 
    Edit2, 
    Trash2, 
    X, 
    Star, 
    Video, 
    Play, 
    ExternalLink, 
    CheckCircle, 
    AlertCircle, 
    Home, 
    Eye, 
    EyeOff, 
    Search,
    User,
    Tv,
    Wand2,
    ShieldCheck,
    ShieldAlert
} from 'lucide-react';
import { extractYouTubeId, getYouTubeThumbnailUrl, getYouTubeEmbedUrl } from '../../utils/youtube';
import ChannelManagementPanel from '../components/ChannelManagementPanel';

const CATEGORIES = [
    { value: 'Bhajan', label: 'Bhajan (भजन संग्रह)' },
    { value: 'Jain Bhajan', label: 'Jain Bhajan (जैन भजन)' },
    { value: 'Bhajans Dedicated to Gyanmati Mataji', label: 'Bhajans Dedicated to Gyanmati Mataji' },
    { value: 'Songs Written by Aryika Chandnamati Mataji', label: 'Songs Written by Aryika Chandnamati Mataji' },
    { value: 'Gyanmati Mataji — Pravachan & Recitations', label: 'Gyanmati Mataji — Pravachan & Recitations' },
    { value: 'Pravachan', label: 'Pravachan (प्रवचन)' },
    { value: 'Gyanmati Mataji Pravachan', label: 'Gyanmati Mataji Pravachan (माताजी प्रवचन)' },
    { value: 'Virtual Tour', label: 'Virtual Tour (वर्चुअल दर्शन)' },
    { value: 'Jain Heritage', label: 'Jain Heritage (जैन धरोहर)' },
    { value: 'Religious Ceremony', label: 'Religious Ceremony (धार्मिक अनुष्ठान)' },
    { value: 'Educational Video', label: 'Educational Video (शैक्षणिक वीडियो)' },
    { value: 'Jain Stuti & Aarti', label: 'Jain Stuti & Aarti' },
    { value: 'Jambudweep and Hastinapur Devotional Songs', label: 'Jambudweep & Hastinapur Devotional Songs' },
    { value: 'General Jain Bhajans', label: 'General Jain Bhajans' },
    { value: 'Jambudweep & Hastinapur', label: 'Jambudweep & Hastinapur (हस्तिनापुर कार्यक्रम)' },
    { value: 'Jambudweep Hastinapur Events', label: 'Jambudweep Hastinapur Events' },
    { value: 'Jain Philosophy', label: 'Jain Philosophy (जैन दर्शन)' },
    { value: 'Jain Dharm and Jain Philosophy', label: 'Jain Dharm and Jain Philosophy' },
    { value: 'Special Religious Programmes', label: 'Special Religious Programmes (धार्मिक उत्सव)' },
    { value: 'Jain Stavan', label: 'Jain Stavan (जैन स्तवन)' },
    { value: 'Jain Aarti', label: 'Jain Aarti (जैन आरती)' },
    { value: 'Jambudweep History', label: 'Jambudweep History (इतिहास व वृत्तचित्र)' },
    { value: 'Terahdweep and Jain Cosmology', label: 'Jain Cosmology (भूगोल व त्रिलोक)' },
    { value: 'Temple Darshan', label: 'Temple Darshan (मंदिर दर्शन)' },
    { value: 'Gyananjali Mahotsav', label: 'Gyananjali Mahotsav (ज्ञानांजलि महोत्सव)' },
    { value: 'Bhajan by Gyanmati Mataji', label: 'Bhajan by Gyanmati Mataji' },
    { value: 'Institutional Videos', label: 'Institutional Videos' },
    { value: 'Other Channel Videos', label: 'Other Channel Videos' },
];

export default function ManageVideos() {
    const [activeSection, setActiveSection] = useState('library');
    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [statusFilter, setStatusFilter] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingVideo, setEditingVideo] = useState(null);
    const [actionMsg, setActionMsg] = useState(null);
    const [errorMsg, setErrorMsg] = useState(null);
    const [showPlayerPreview, setShowPlayerPreview] = useState(false);
    const [lookingUp, setLookingUp] = useState(false);

    const [formData, setFormData] = useState({
        title: '',
        title_hi: '',
        youtube_url: '',
        source_url: '',
        category: 'Gyanmati Mataji Pravachan',
        performer: '',
        singer: '',
        lyricist: '',
        composer: '',
        dedicated_to: '',
        language: 'Hindi',
        attribution: '',
        attribution_status: 'verified',
        rights_status: 'youtube_embed_permitted',
        description: '',
        duration: '',
        display_order: 0,
        is_homepage: true,
        is_featured: false,
        is_bhajan_of_the_day: false,
        is_verified: true,
        status: 'published',
    });

    const fetchVideos = async () => {
        try {
            const res = await client.get('/videos');
            const data = Array.isArray(res.data) ? res.data : (res.data?.data || []);
            setVideos(data);
        } catch (err) {
            console.error('Error fetching videos:', err);
            setErrorMsg('Failed to load devotional videos from server.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        let isMounted = true;
        client.get('/videos')
            .then((res) => {
                if (isMounted) {
                    const data = Array.isArray(res.data) ? res.data : (res.data?.data || []);
                    setVideos(data);
                    setLoading(false);
                }
            })
            .catch((err) => {
                if (isMounted) {
                    console.error('Error fetching videos:', err);
                    setErrorMsg('Failed to load videos from server.');
                    setLoading(false);
                }
            });
        return () => { isMounted = false; };
    }, []);

    const resetForm = () => {
        setFormData({
            title: '',
            youtube_url: '',
            source_url: '',
            category: 'Gyanmati Mataji Pravachan',
            performer: '',
            attribution: '',
            description: '',
            duration: '',
            display_order: videos.length + 1,
            is_homepage: true,
            is_featured: false,
            is_bhajan_of_the_day: false,
            is_verified: true,
            status: 'published',
        });
        setEditingVideo(null);
        setErrorMsg(null);
        setShowPlayerPreview(false);
    };

    const handleOpenAddModal = () => {
        resetForm();
        setIsModalOpen(true);
    };

    const handleEdit = (vid) => {
        setEditingVideo(vid);
        setFormData({
            title: vid.title || '',
            youtube_url: vid.youtube_url || (vid.video_id ? `https://www.youtube.com/watch?v=${vid.video_id}` : ''),
            source_url: vid.source_url || vid.youtube_url || '',
            category: vid.category || 'Gyanmati Mataji Pravachan',
            performer: vid.performer || '',
            attribution: vid.attribution || '',
            description: vid.description || '',
            duration: vid.duration || '',
            display_order: vid.display_order ?? 0,
            is_homepage: Boolean(vid.is_homepage),
            is_featured: Boolean(vid.is_featured),
            is_bhajan_of_the_day: Boolean(vid.is_bhajan_of_the_day),
            is_verified: vid.is_verified !== undefined ? Boolean(vid.is_verified) : true,
            status: vid.status || 'published',
        });
        setErrorMsg(null);
        setShowPlayerPreview(false);
        setIsModalOpen(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to permanently delete this video?')) return;
        try {
            await client.delete(`/videos/${id}`);
            setActionMsg('Video removed successfully.');
            setTimeout(() => setActionMsg(null), 3000);
            fetchVideos();
        } catch (err) {
            console.error('Error deleting video:', err);
            setErrorMsg('Failed to delete video.');
        }
    };

    const handleSetBhajanOfTheDay = async (id) => {
        try {
            await client.post(`/videos/${id}/bhajan-of-the-day`);
            setActionMsg('Featured Homepage Devotion updated successfully!');
            setTimeout(() => setActionMsg(null), 3000);
            fetchVideos();
        } catch (err) {
            console.error('Error setting Featured Devotion:', err);
            setErrorMsg('Failed to set as Featured Devotion.');
        }
    };

    const handleToggleStatus = async (id) => {
        try {
            const res = await client.post(`/videos/${id}/toggle-status`);
            setActionMsg(res.data?.message || 'Status updated successfully!');
            setTimeout(() => setActionMsg(null), 3000);
            fetchVideos();
        } catch (err) {
            console.error('Error toggling status:', err);
            setErrorMsg('Failed to update status.');
        }
    };

    const handleToggleHomepage = async (id) => {
        try {
            const res = await client.post(`/videos/${id}/toggle-homepage`);
            setActionMsg(res.data?.message || 'Homepage visibility updated!');
            setTimeout(() => setActionMsg(null), 3000);
            fetchVideos();
        } catch (err) {
            console.error('Error toggling homepage visibility:', err);
            setErrorMsg('Failed to update homepage visibility.');
        }
    };

    const handleToggleFeatured = async (id) => {
        try {
            const res = await client.post(`/videos/${id}/toggle-featured`);
            setActionMsg(res.data?.message || 'Featured status updated!');
            setTimeout(() => setActionMsg(null), 3000);
            fetchVideos();
        } catch (err) {
            console.error('Error toggling featured status:', err);
            setErrorMsg(err.response?.data?.message || 'Failed to update featured flag.');
        }
    };

    const handleToggleVerified = async (id) => {
        try {
            const res = await client.post(`/videos/${id}/toggle-verified`);
            setActionMsg(res.data?.message || 'Verification status updated!');
            setTimeout(() => setActionMsg(null), 3000);
            fetchVideos();
        } catch (err) {
            console.error('Error toggling verification:', err);
            setErrorMsg('Failed to update verification status.');
        }
    };

    const handleLookupMetadata = async () => {
        if (!formData.youtube_url.trim()) return;
        setLookingUp(true);
        setErrorMsg(null);
        try {
            const res = await client.post('/videos/lookup-metadata', { youtube_url: formData.youtube_url });
            if (res.data?.success && res.data?.data) {
                const meta = res.data.data;
                setFormData((prev) => ({
                    ...prev,
                    title: prev.title || meta.title || '',
                    attribution: prev.attribution || meta.author_name || '',
                    performer: prev.performer || meta.author_name || '',
                    description: prev.description || meta.description || '',
                    duration: prev.duration || meta.duration || '',
                    source_url: prev.source_url || meta.source_url || prev.youtube_url,
                    is_verified: true,
                }));
                if (meta.already_exists && !editingVideo) {
                    setErrorMsg(`Note: Video ID ${meta.video_id} is already in your library.`);
                } else {
                    setActionMsg(`Fetched verified metadata for "${meta.title}"`);
                    setTimeout(() => setActionMsg(null), 4000);
                }
            } else {
                setErrorMsg(res.data?.message || 'Metadata could not be fetched automatically. Saved as unverified draft if submitted.');
                setFormData((prev) => ({ ...prev, is_verified: false, status: 'draft', is_featured: false, is_homepage: false }));
            }
        } catch (err) {
            setErrorMsg(err.response?.data?.message || 'YouTube metadata lookup failed.');
        } finally {
            setLookingUp(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMsg(null);

        const extractedId = extractYouTubeId(formData.youtube_url);
        if (!extractedId) {
            setErrorMsg('Please enter a valid YouTube URL (e.g. https://www.youtube.com/watch?v=... or https://youtu.be/...)');
            return;
        }

        try {
            if (editingVideo) {
                await client.put(`/videos/${editingVideo.id}`, formData);
                setActionMsg('Video details updated successfully!');
            } else {
                await client.post('/videos', formData);
                setActionMsg('New video published successfully!');
            }
            setTimeout(() => setActionMsg(null), 3000);
            setIsModalOpen(false);
            fetchVideos();
        } catch (err) {
            console.error('Error saving video:', err);
            const msg = err.response?.data?.message || (err.response?.data?.errors ? Object.values(err.response.data.errors).flat().join(', ') : 'Failed to save video.');
            setErrorMsg(msg);
        }
    };

    // Live preview ID detection
    const liveVideoId = extractYouTubeId(formData.youtube_url);

    const filteredVideos = useMemo(() => {
        return videos.filter((v) => {
            const matchesCat = selectedCategory === 'all' || v.category === selectedCategory;
            const matchesStatus = statusFilter === 'all' || v.status === statusFilter;
            const term = searchTerm.toLowerCase();
            const matchesSearch = 
                !searchTerm || 
                v.title?.toLowerCase().includes(term) ||
                v.performer?.toLowerCase().includes(term) ||
                v.attribution?.toLowerCase().includes(term) ||
                v.description?.toLowerCase().includes(term);
            return matchesCat && matchesStatus && matchesSearch;
        });
    }, [videos, selectedCategory, statusFilter, searchTerm]);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 bg-white/5 p-6 rounded-2xl border border-white/10">
                <div>
                    <h2 className="text-2xl font-bold flex items-center gap-3">
                        <Video className="text-amber-400" /> YouTube Videos &amp; Channel Integration
                    </h2>
                    <p className="text-white/60 text-sm mt-1">
                        Manage devotional bhajans, verified metadata lookups, and Pujya Gyanmati Mataji&apos;s YouTube channel RSS feed.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    <div className="inline-flex bg-black/40 p-1 rounded-xl border border-white/10">
                        <button
                            type="button"
                            onClick={() => setActiveSection('library')}
                            className={`px-4 py-2 rounded-lg text-xs font-semibold transition ${
                                activeSection === 'library' ? 'bg-amber-500 text-black shadow' : 'text-white/70 hover:text-white'
                            }`}
                        >
                            Video Library ({videos.length})
                        </button>
                        <button
                            type="button"
                            onClick={() => setActiveSection('channel')}
                            className={`px-4 py-2 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${
                                activeSection === 'channel' ? 'bg-amber-500 text-black shadow' : 'text-white/70 hover:text-white'
                            }`}
                        >
                            <Tv size={14} />
                            Gyanmati Mataji Channel
                        </button>
                    </div>

                    <button
                        onClick={handleOpenAddModal}
                        className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white px-5 py-2.5 rounded-xl font-semibold shadow-lg hover:shadow-orange-500/20 transition-all duration-300"
                    >
                        <Plus size={18} /> Add New Video
                    </button>
                </div>
            </div>

            {activeSection === 'channel' ? (
                <ChannelManagementPanel
                    categories={CATEGORIES}
                    libraryVideos={videos}
                    onVideoImported={fetchVideos}
                />
            ) : (
                <>

            {/* Notifications */}
            {actionMsg && (
                <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-xl text-sm flex items-center gap-2">
                    <CheckCircle size={16} /> {actionMsg}
                </div>
            )}
            {errorMsg && (
                <div className="p-4 bg-rose-500/10 border border-rose-500/30 text-rose-400 rounded-xl text-sm flex items-center gap-2">
                    <AlertCircle size={16} /> {errorMsg}
                </div>
            )}

            {/* Toolbar: Search & Status Filters */}
            <div className="flex flex-col md:flex-row items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10">
                <div className="relative flex-1 w-full">
                    <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40" />
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search by title, artist, channel, or keywords..."
                        className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-white text-sm placeholder:text-white/40 focus:outline-none focus:border-amber-500"
                    />
                </div>

                <div className="flex items-center gap-2 w-full md:w-auto">
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-xs font-semibold uppercase tracking-wider focus:outline-none focus:border-amber-500"
                    >
                        <option value="all" className="bg-[#1a1a1a]">All Status</option>
                        <option value="published" className="bg-[#1a1a1a]">Published Only</option>
                        <option value="draft" className="bg-[#1a1a1a]">Drafts Only</option>
                    </select>

                    <span className="text-xs text-white/50 whitespace-nowrap">
                        Showing <strong>{filteredVideos.length}</strong> of {videos.length}
                    </span>
                </div>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap gap-2 border-b border-white/10 pb-4">
                <button
                    onClick={() => setSelectedCategory('all')}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition ${
                        selectedCategory === 'all'
                            ? 'bg-amber-500 text-black shadow-md'
                            : 'bg-white/5 text-white/70 hover:bg-white/10'
                    }`}
                >
                    All ({videos.length})
                </button>
                {CATEGORIES.map((cat) => {
                    const count = videos.filter((v) => v.category === cat.value).length;
                    return (
                        <button
                            key={cat.value}
                            onClick={() => setSelectedCategory(cat.value)}
                            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold tracking-wider transition ${
                                selectedCategory === cat.value
                                    ? 'bg-amber-500 text-black shadow-md'
                                    : 'bg-white/5 text-white/70 hover:bg-white/10'
                            }`}
                        >
                            {cat.label} ({count})
                        </button>
                    );
                })}
            </div>

            {/* Videos Grid */}
            {loading ? (
                <div className="p-12 text-center text-white/50">Loading devotional recordings...</div>
            ) : filteredVideos.length === 0 ? (
                <div className="p-12 text-center text-white/40 bg-white/5 rounded-2xl border border-white/10">
                    No videos found matching your filter. Click &quot;Add New Video&quot; above to create one.
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredVideos.map((vid) => (
                        <div
                            key={vid.id}
                            className={`bg-white/5 rounded-2xl border transition-all duration-300 overflow-hidden flex flex-col justify-between ${
                                vid.is_bhajan_of_the_day
                                    ? 'border-amber-500/70 shadow-lg shadow-amber-500/10'
                                    : vid.status === 'draft'
                                    ? 'border-white/10 opacity-70 bg-black/40'
                                    : 'border-white/10 hover:border-white/20'
                            }`}
                        >
                            {/* Card Media Preview */}
                            <div>
                                <div className="relative aspect-video bg-black/60 overflow-hidden group">
                                    <img
                                        src={vid.thumbnail_url || getYouTubeThumbnailUrl(vid.video_id)}
                                        alt={vid.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        loading="lazy"
                                    />
                                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                                        <div className="w-12 h-12 rounded-full bg-amber-500/90 text-black flex items-center justify-center shadow-lg">
                                            <Play size={20} className="ml-0.5 fill-black" />
                                        </div>
                                    </div>

                                    {/* Badges Overlay */}
                                    <div className="absolute top-2 left-2 flex gap-1.5 flex-wrap">
                                        <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-black/75 text-amber-300">
                                            {vid.category}
                                        </span>
                                        {vid.is_bhajan_of_the_day && (
                                            <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-amber-500 text-black flex items-center gap-1 shadow">
                                                <Star size={11} className="fill-black" /> Bhajan of the Day
                                            </span>
                                        )}
                                        {vid.status === 'draft' ? (
                                            <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-rose-500/80 text-white">
                                                Draft / Hidden
                                            </span>
                                        ) : (
                                            <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-500/80 text-white">
                                                Published
                                            </span>
                                        )}
                                    </div>

                                    {vid.duration && (
                                        <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded text-xs bg-black/80 text-white font-mono">
                                            {vid.duration}
                                        </span>
                                    )}
                                </div>

                                {/* Body Information */}
                                <div className="p-5 space-y-3">
                                    <h3 className="font-bold text-base text-white line-clamp-2 leading-snug">
                                        {vid.title}
                                    </h3>

                                    {vid.performer && (
                                        <div className="flex items-center gap-1.5 text-xs text-amber-400 font-medium">
                                            <User size={13} className="shrink-0" />
                                            <span className="truncate"><strong>Artist:</strong> {vid.performer}</span>
                                        </div>
                                    )}

                                    {vid.attribution && (
                                        <div className="flex items-center gap-1.5 text-xs text-white/60">
                                            <Tv size={13} className="shrink-0 text-white/40" />
                                            <span className="truncate"><strong>Channel:</strong> {vid.attribution}</span>
                                        </div>
                                    )}

                                    {vid.description && (
                                        <p className="text-xs text-white/50 line-clamp-2 leading-relaxed">
                                            {vid.description}
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Card Footer Actions */}
                            <div className="p-4 border-t border-white/10 space-y-3 bg-black/20">
                                {/* Quick Toggles Row */}
                                <div className="flex items-center justify-between text-xs text-white/60 gap-1 flex-wrap">
                                    <button
                                        onClick={() => handleToggleStatus(vid.id)}
                                        className={`px-2 py-1 rounded-md text-[11px] font-semibold flex items-center gap-1 transition ${
                                            vid.status === 'published'
                                                ? 'bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20'
                                                : 'bg-rose-500/10 text-rose-400 hover:bg-rose-500/20'
                                        }`}
                                        title="Click to Publish/Unpublish"
                                    >
                                        {vid.status === 'published' ? <Eye size={12} /> : <EyeOff size={12} />}
                                        {vid.status === 'published' ? 'Published' : 'Draft'}
                                    </button>

                                    <button
                                        onClick={() => handleToggleHomepage(vid.id)}
                                        className={`px-2 py-1 rounded-md text-[11px] font-semibold flex items-center gap-1 transition ${
                                            vid.is_homepage
                                                ? 'bg-blue-500/15 text-blue-400 hover:bg-blue-500/25'
                                                : 'bg-white/5 text-white/40 hover:bg-white/10'
                                        }`}
                                        title="Toggle Homepage Visibility"
                                    >
                                        <Home size={12} />
                                        {vid.is_homepage ? 'On Home' : 'Not on Home'}
                                    </button>

                                    <button
                                        onClick={() => handleToggleFeatured(vid.id)}
                                        className={`px-2 py-1 rounded-md text-[11px] font-semibold flex items-center gap-1 transition ${
                                            vid.is_featured
                                                ? 'bg-amber-500/15 text-amber-400 hover:bg-amber-500/25'
                                                : 'bg-white/5 text-white/40 hover:bg-white/10'
                                        }`}
                                        title="Toggle Featured Flag"
                                    >
                                        <Star size={12} />
                                        {vid.is_featured ? 'Featured' : 'Standard'}
                                    </button>

                                    <button
                                        onClick={() => handleToggleVerified(vid.id)}
                                        className={`px-2 py-1 rounded-md text-[11px] font-semibold flex items-center gap-1 transition ${
                                            vid.is_verified !== false
                                                ? 'bg-teal-500/15 text-teal-300 hover:bg-teal-500/25'
                                                : 'bg-rose-500/15 text-rose-300 hover:bg-rose-500/25'
                                        }`}
                                        title="Toggle Content Relevance Verification"
                                    >
                                        {vid.is_verified !== false ? <ShieldCheck size={12} /> : <ShieldAlert size={12} />}
                                        {vid.is_verified !== false ? 'Verified' : 'Unverified'}
                                    </button>
                                </div>

                                {/* Primary Action Buttons */}
                                <div className="flex items-center justify-between pt-1 border-t border-white/5">
                                    <div className="flex items-center gap-2">
                                        {!vid.is_bhajan_of_the_day && (
                                            <button
                                                onClick={() => handleSetBhajanOfTheDay(vid.id)}
                                                className="px-2.5 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-amber-400 text-xs font-semibold flex items-center gap-1 transition"
                                                title="Feature this video on Homepage as the primary devotional video"
                                            >
                                                <Star size={12} /> Set as Homepage Feature
                                            </button>
                                        )}
                                        {vid.video_id && (
                                            <a
                                                href={`https://www.youtube.com/watch?v=${vid.video_id}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                title="Open on YouTube"
                                                className="p-1.5 rounded-lg text-white/40 hover:text-white transition"
                                            >
                                                <ExternalLink size={15} />
                                            </a>
                                        )}
                                    </div>

                                    <div className="flex items-center gap-1.5">
                                        <button
                                            onClick={() => handleEdit(vid)}
                                            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition"
                                            title="Edit Video"
                                        >
                                            <Edit2 size={15} />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(vid.id)}
                                            className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition"
                                            title="Delete Video"
                                        >
                                            <Trash2 size={15} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
                </>
            )}

            {/* Modal: Add or Edit Video */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
                    <div className="bg-[#141414] border border-white/15 rounded-2xl w-full max-w-2xl p-6 space-y-5 my-8 shadow-2xl">
                        <div className="flex justify-between items-center border-b border-white/10 pb-4">
                            <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                <Video className="text-amber-400" size={20} />
                                {editingVideo ? 'Edit Devotional Video' : 'Add Devotional Video'}
                            </h3>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="text-white/50 hover:text-white transition"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* YouTube URL input with auto-detection & metadata lookup */}
                            <div>
                                <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-1">
                                    YouTube URL (watch, youtu.be, shorts, or embed) *
                                </label>
                                <div className="flex flex-col sm:flex-row gap-2">
                                    <input
                                        type="text"
                                        required
                                        value={formData.youtube_url}
                                        onChange={(e) => setFormData({ ...formData, youtube_url: e.target.value })}
                                        placeholder="https://youtu.be/iKkcjN7Lass"
                                        className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-amber-500 font-mono"
                                    />
                                    <button
                                        type="button"
                                        onClick={handleLookupMetadata}
                                        disabled={lookingUp || !formData.youtube_url.trim()}
                                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 text-xs font-semibold whitespace-nowrap transition disabled:opacity-50"
                                    >
                                        <Wand2 size={14} className={lookingUp ? 'animate-spin' : ''} />
                                        <span>{lookingUp ? 'Looking up...' : 'Fetch Metadata'}</span>
                                    </button>
                                </div>

                                {/* Auto-extracted ID banner & preview */}
                                {liveVideoId ? (
                                    <div className="mt-2 p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl flex items-center justify-between gap-4">
                                        <div className="flex items-center gap-3">
                                            <img
                                                src={getYouTubeThumbnailUrl(liveVideoId, 'mqdefault')}
                                                alt="Preview"
                                                className="w-16 h-10 object-cover rounded shadow"
                                            />
                                            <div>
                                                <span className="text-xs text-emerald-400 font-semibold block">
                                                    Valid YouTube ID Detected
                                                </span>
                                                <span className="text-xs text-white/60 font-mono">
                                                    ID: {liveVideoId}
                                                </span>
                                            </div>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => setShowPlayerPreview(!showPlayerPreview)}
                                            className="px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 text-xs font-semibold transition"
                                        >
                                            {showPlayerPreview ? 'Hide Player Preview' : 'Test Player Preview'}
                                        </button>
                                    </div>
                                ) : (
                                    formData.youtube_url.trim().length > 0 && (
                                        <div className="mt-2 p-2.5 bg-rose-500/10 border border-rose-500/30 rounded-xl text-xs text-rose-400 flex items-center gap-2">
                                            <AlertCircle size={14} />
                                            <span>Invalid YouTube URL. Please provide a valid youtube.com or youtu.be link.</span>
                                        </div>
                                    )
                                )}

                                {/* Interactive Player Preview */}
                                {showPlayerPreview && liveVideoId && (
                                    <div className="mt-3 aspect-video rounded-xl overflow-hidden border border-white/15 bg-black">
                                        <iframe
                                            src={getYouTubeEmbedUrl(liveVideoId, false, true)}
                                            title="YouTube Video Preview"
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                            allowFullScreen
                                            className="w-full h-full border-0"
                                        />
                                    </div>
                                )}
                            </div>

                            {/* Title & Hindi Title */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-1">
                                        Video / Song Title *
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.title}
                                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                        placeholder="e.g. Namokar Mahamantra"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-amber-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-1">
                                        Hindi Title (हिंदी शीर्षक)
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.title_hi || ''}
                                        onChange={(e) => setFormData({ ...formData, title_hi: e.target.value })}
                                        placeholder="e.g. णमोकार महामंत्र"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-amber-500"
                                    />
                                </div>
                            </div>

                            {/* Category & Status */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-1">
                                        Category *
                                    </label>
                                    <select
                                        value={formData.category}
                                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-amber-500"
                                    >
                                        {CATEGORIES.map((cat) => (
                                            <option key={cat.value} value={cat.value} className="bg-[#1a1a1a]">
                                                {cat.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-1">
                                        Publication Status *
                                    </label>
                                    <select
                                        value={formData.status}
                                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-amber-500"
                                    >
                                        <option value="published" className="bg-[#1a1a1a]">Published (Visible on site)</option>
                                        <option value="draft" className="bg-[#1a1a1a]">Draft (Hidden from public)</option>
                                    </select>
                                </div>
                            </div>

                            {/* Explicit Authorship & Attribution Credits */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-1">
                                        Singer / Performer
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.singer || formData.performer || ''}
                                        onChange={(e) => setFormData({ ...formData, singer: e.target.value, performer: e.target.value })}
                                        placeholder="Explicit singer (do not guess)"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-amber-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-1">
                                        Lyricist / Songwriter
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.lyricist || ''}
                                        onChange={(e) => setFormData({ ...formData, lyricist: e.target.value })}
                                        placeholder="e.g. Aryika Chandnamati Mataji"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-amber-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-1">
                                        Composer
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.composer || ''}
                                        onChange={(e) => setFormData({ ...formData, composer: e.target.value })}
                                        placeholder="Composer (if documented)"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-amber-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-1">
                                        Dedicated To
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.dedicated_to || ''}
                                        onChange={(e) => setFormData({ ...formData, dedicated_to: e.target.value })}
                                        placeholder="e.g. Pujya Ganini Gyanmati Mataji"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-amber-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-1">
                                        Publisher / Channel Attribution
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.attribution}
                                        onChange={(e) => setFormData({ ...formData, attribution: e.target.value })}
                                        placeholder="e.g. JainbhajanbyChandanamatimataji"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-amber-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-1">
                                        Language &amp; Rights Status
                                    </label>
                                    <div className="grid grid-cols-2 gap-2">
                                        <select
                                            value={formData.language || 'Hindi'}
                                            onChange={(e) => setFormData({ ...formData, language: e.target.value })}
                                            className="bg-white/5 border border-white/10 rounded-xl px-2.5 py-2.5 text-white text-xs focus:outline-none focus:border-amber-500"
                                        >
                                            <option value="Hindi" className="bg-[#1a1a1a]">Hindi</option>
                                            <option value="Sanskrit" className="bg-[#1a1a1a]">Sanskrit</option>
                                            <option value="English" className="bg-[#1a1a1a]">English</option>
                                            <option value="Prakrit" className="bg-[#1a1a1a]">Prakrit</option>
                                        </select>
                                        <select
                                            value={formData.rights_status || 'youtube_embed_permitted'}
                                            onChange={(e) => setFormData({ ...formData, rights_status: e.target.value })}
                                            className="bg-white/5 border border-white/10 rounded-xl px-2.5 py-2.5 text-white text-xs focus:outline-none focus:border-amber-500"
                                        >
                                            <option value="youtube_embed_permitted" className="bg-[#1a1a1a]">YT Embed OK</option>
                                            <option value="external_link_only" className="bg-[#1a1a1a]">External Link</option>
                                            <option value="institutional_permission" className="bg-[#1a1a1a]">Institutional</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            {/* Description */}
                            <div>
                                <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-1">
                                    Description
                                </label>
                                <textarea
                                    rows="3"
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    placeholder="Brief spiritual summary or details of the discourse..."
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-amber-500 resize-none"
                                />
                            </div>

                            {/* Duration & Display Order */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-1">
                                        Duration (e.g. 11:45)
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.duration}
                                        onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                                        placeholder="11:45"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-amber-500"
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
                            </div>

                            {/* Visibility & Feature Checkboxes */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 pt-2">
                                <label className="flex items-center gap-2 cursor-pointer text-xs text-teal-300 font-semibold">
                                    <input
                                        type="checkbox"
                                        checked={formData.is_verified}
                                        onChange={(e) => {
                                            const checked = e.target.checked;
                                            setFormData({
                                                ...formData,
                                                is_verified: checked,
                                                is_homepage: checked ? formData.is_homepage : false,
                                                is_featured: checked ? formData.is_featured : false,
                                                status: checked ? formData.status : 'draft',
                                            });
                                        }}
                                        className="rounded bg-white/10 border-white/20 text-teal-400 focus:ring-0"
                                    />
                                    <span>Verified Relevance</span>
                                </label>

                                <label className="flex items-center gap-2 cursor-pointer text-xs text-white/80">
                                    <input
                                        type="checkbox"
                                        checked={formData.is_homepage}
                                        disabled={!formData.is_verified}
                                        onChange={(e) => setFormData({ ...formData, is_homepage: e.target.checked })}
                                        className="rounded bg-white/10 border-white/20 text-amber-500 focus:ring-0"
                                    />
                                    <span>Show on Homepage</span>
                                </label>

                                <label className="flex items-center gap-2 cursor-pointer text-xs text-white/80">
                                    <input
                                        type="checkbox"
                                        checked={formData.is_featured}
                                        disabled={!formData.is_verified}
                                        onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
                                        className="rounded bg-white/10 border-white/20 text-amber-500 focus:ring-0"
                                    />
                                    <span>Mark as Featured</span>
                                </label>

                                <label className="flex items-center gap-2 cursor-pointer text-xs text-amber-400 font-semibold">
                                    <input
                                        type="checkbox"
                                        checked={formData.is_bhajan_of_the_day}
                                        disabled={!formData.is_verified}
                                        onChange={(e) => setFormData({ ...formData, is_bhajan_of_the_day: e.target.checked })}
                                        className="rounded bg-white/10 border-white/20 text-amber-500 focus:ring-0"
                                    />
                                    <span>Bhajan of the Day</span>
                                </label>
                            </div>

                            {/* Modal Actions */}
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
                                    {editingVideo ? 'Update Video' : 'Save & Publish Video'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
