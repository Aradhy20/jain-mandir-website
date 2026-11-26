import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import client from '../api/client';
import { 
  Video, 
  Music, 
  Bell, 
  Calendar, 
  Image as ImageIcon, 
  Newspaper, 
  Compass, 
  History, 
  HelpCircle, 
  ArrowRight, 
  PlusCircle, 
  Layers,
  BookOpen 
} from 'lucide-react';

const AdminDashboard = () => {
    const [data, setData] = useState({
        stats: {
            total_videos: 0,
            total_bhajans: 0,
            total_announcements: 0,
            total_events: 0,
            total_gallery: 0,
            total_news: 0,
            total_timeline: 0,
            total_landmarks: 0,
            total_tour_landmarks: 0,
            total_faqs: 0,
            total_library_books: 0,
            total_authorized_pdfs: 0,
        },
        recent_videos: [],
        recent_announcements: [],
        recent_logs: [],
    });
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;
        const fetchDashboardData = async () => {
            try {
                const res = await client.get('/admin/stats');
                if (isMounted && res.data) {
                    setData(res.data);
                }
            } catch (err) {
                console.error('Error fetching admin dashboard stats:', err);
            } finally {
                if (isMounted) setIsLoading(false);
            }
        };

        fetchDashboardData();
        return () => { isMounted = false; };
    }, []);

    const { stats, recent_videos, recent_announcements } = data;

    const statCards = [
        { name: 'YouTube Videos & Bhajans', count: stats.total_videos, icon: <Video className="text-red-400" />, path: '/admin/videos', subtitle: `${stats.total_bhajans} Bhajans` },
        { name: 'Divine Announcements', count: stats.total_announcements, icon: <Bell className="text-amber-400" />, path: '/admin/announcements', subtitle: 'Public Notices' },
        { name: 'Sacred Events', count: stats.total_events, icon: <Calendar className="text-orange-400" />, path: '/admin/events', subtitle: 'Festivals & Pujan' },
        { name: 'Gallery Photographs', count: stats.total_gallery, icon: <ImageIcon className="text-purple-400" />, path: '/admin/gallery', subtitle: 'Campus Photos' },
        { name: 'News & Articles', count: stats.total_news, icon: <Newspaper className="text-emerald-400" />, path: '/admin/news', subtitle: 'Official Releases' },
        { name: 'Jambudweep Landmarks', count: stats.total_landmarks, icon: <Compass className="text-cyan-400" />, path: '/admin/landmarks', subtitle: `${stats.total_tour_landmarks || 0} Virtual Tour Stops` },
        { name: 'Digital Knowledge Library', count: stats.total_library_books, icon: <BookOpen className="text-amber-300" />, path: '/admin/library', subtitle: `${stats.total_authorized_pdfs || 0} Authorized PDFs` },
        { name: 'Historical Timeline', count: stats.total_timeline, icon: <History className="text-yellow-400" />, path: '/admin/timeline', subtitle: '1974 - Present' },
        { name: 'Pilgrim FAQs', count: stats.total_faqs, icon: <HelpCircle className="text-blue-400" />, path: '/admin/faqs', subtitle: 'Visitor Guide' },
    ];

    return (
        <div className="space-y-10">
            <div>
                <span className="text-xs font-bold tracking-widest text-orange-400 uppercase">Administration Center</span>
                <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mt-1">Dashboard Overview</h2>
                <p className="text-white/50 text-sm mt-1">Real-time control over content, devotional videos, and visitor information across Jambudweep Hastinapur.</p>
            </div>

            {/* Quick Actions Bar */}
            <div className="bg-[#111111] border border-white/10 rounded-2xl p-6">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                    <PlusCircle size={16} className="text-orange-400" />
                    <span>Quick Management Actions</span>
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <Link to="/admin/videos" className="p-3.5 bg-white/5 hover:bg-white/10 rounded-xl transition-all border border-white/5 hover:border-orange-500/30 flex items-center gap-3">
                        <Video size={18} className="text-red-400 shrink-0" />
                        <span className="text-xs font-semibold text-white">Add YouTube Video</span>
                    </Link>
                    <Link to="/admin/announcements" className="p-3.5 bg-white/5 hover:bg-white/10 rounded-xl transition-all border border-white/5 hover:border-amber-500/30 flex items-center gap-3">
                        <Bell size={18} className="text-amber-400 shrink-0" />
                        <span className="text-xs font-semibold text-white">Post Notice</span>
                    </Link>
                    <Link to="/admin/events" className="p-3.5 bg-white/5 hover:bg-white/10 rounded-xl transition-all border border-white/5 hover:border-orange-500/30 flex items-center gap-3">
                        <Calendar size={18} className="text-orange-400 shrink-0" />
                        <span className="text-xs font-semibold text-white">Add Event</span>
                    </Link>
                    <Link to="/admin/homepage" className="p-3.5 bg-white/5 hover:bg-white/10 rounded-xl transition-all border border-white/5 hover:border-blue-500/30 flex items-center gap-3">
                        <Layers size={18} className="text-blue-400 shrink-0" />
                        <span className="text-xs font-semibold text-white">Homepage Sections</span>
                    </Link>
                </div>
            </div>

            {/* Stats Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {statCards.map((card) => (
                    <div key={card.name} className="bg-[#111111] border border-white/10 rounded-2xl p-5 hover:border-white/20 transition-all group flex flex-col justify-between">
                        <div>
                            <div className="flex justify-between items-start mb-3">
                                <div className="p-2.5 bg-white/5 rounded-xl group-hover:scale-110 transition-transform">
                                    {card.icon}
                                </div>
                                <span className="text-[10px] text-white/40 font-medium px-2 py-0.5 rounded bg-white/5">
                                    {card.subtitle}
                                </span>
                            </div>
                            <h3 className="text-white/60 text-xs font-medium">{card.name}</h3>
                            <p className="text-2xl font-bold text-white mt-0.5">{card.count}</p>
                        </div>
                        <Link 
                            to={card.path}
                            className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs font-bold text-orange-400/80 group-hover:text-orange-400 transition-colors"
                        >
                            <span>Manage Module</span>
                            <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                ))}
            </div>

            {/* Recents Feeds */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* Recent Videos */}
                <div className="bg-[#111111] border border-white/10 rounded-2xl p-6">
                    <div className="flex items-center justify-between mb-5">
                        <h3 className="text-lg font-bold text-white flex items-center gap-2">
                            <Video size={18} className="text-red-400" />
                            <span>Recent YouTube Recordings</span>
                        </h3>
                        <Link to="/admin/videos" className="text-xs text-orange-400 hover:underline">
                            View All →
                        </Link>
                    </div>

                    <div className="space-y-3">
                        {recent_videos.length === 0 ? (
                            <p className="text-xs text-white/40 py-4 text-center">No videos added yet.</p>
                        ) : (
                            recent_videos.map((v) => (
                                <div key={v.id} className="p-3 bg-white/5 rounded-xl flex items-center justify-between gap-4 border border-white/5">
                                    <div className="min-w-0">
                                        <h4 className="text-sm font-semibold text-white truncate">{v.title}</h4>
                                        <p className="text-xs text-white/40 mt-0.5">{v.category} • {v.duration || 'Video'}</p>
                                    </div>
                                    {v.is_bhajan_of_the_day && (
                                        <span className="shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full bg-secondary/20 text-secondary border border-secondary/30">
                                            Bhajan of Day
                                        </span>
                                    )}
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Recent Announcements */}
                <div className="bg-[#111111] border border-white/10 rounded-2xl p-6">
                    <div className="flex items-center justify-between mb-5">
                        <h3 className="text-lg font-bold text-white flex items-center gap-2">
                            <Bell size={18} className="text-amber-400" />
                            <span>Active Announcements & Notices</span>
                        </h3>
                        <Link to="/admin/announcements" className="text-xs text-orange-400 hover:underline">
                            View All →
                        </Link>
                    </div>

                    <div className="space-y-3">
                        {recent_announcements.length === 0 ? (
                            <p className="text-xs text-white/40 py-4 text-center">No active announcements.</p>
                        ) : (
                            recent_announcements.map((a) => (
                                <div key={a.id} className="p-3 bg-white/5 rounded-xl flex items-center justify-between gap-4 border border-white/5">
                                    <div className="min-w-0">
                                        <h4 className="text-sm font-semibold text-white truncate">{a.title}</h4>
                                        <p className="text-xs text-white/40 mt-0.5 line-clamp-1">{a.description}</p>
                                    </div>
                                    <span className={`shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                                        a.priority === 'urgent' ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-gray-500/20 text-gray-300'
                                    }`}>
                                        {a.priority}
                                    </span>
                                </div>
                            ))
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default AdminDashboard;
