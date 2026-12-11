import React, { useState, useEffect } from 'react';
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { 
    LayoutDashboard, 
    Video, 
    Bell, 
    Sliders, 
    MapPin, 
    Clock, 
    HelpCircle, 
    FileText, 
    Image as ImageIcon, 
    Calendar, 
    Newspaper, 
    LogOut, 
    Home,
    BookOpen,
    Users,
    Menu,
    X,
    MessageSquare
} from 'lucide-react';
import client from '../api/client';

const AdminLayout = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [currentUser, setCurrentUser] = useState(() => {
        try {
            const raw = localStorage.getItem('admin_user');
            return raw ? JSON.parse(raw) : null;
        } catch {
            return null;
        }
    });

    useEffect(() => {
        let active = true;
        client.get('/me')
            .then((res) => {
                if (active && res.data) {
                    setCurrentUser(res.data);
                    localStorage.setItem('admin_user', JSON.stringify(res.data));
                }
            })
            .catch(() => {});
        return () => { active = false; };
    }, []);

    const handleLogout = async () => {
        try {
            await client.post('/logout');
        } catch (err) {
            console.error('Error logging out on server:', err);
        } finally {
            localStorage.removeItem('admin_token');
            localStorage.removeItem('admin_user');
            navigate('/admin/login');
        }
    };

    const navItems = [
        { name: 'Dashboard', icon: <LayoutDashboard size={18} />, path: '/admin' },
        { name: 'YouTube & Bhajans', icon: <Video size={18} />, path: '/admin/videos' },
        { name: 'Website Announcements & Notifications', icon: <Bell size={18} />, path: '/admin/announcements' },
        { name: 'Homepage Sections', icon: <Sliders size={18} />, path: '/admin/homepage' },
        { name: 'Landmarks', icon: <MapPin size={18} />, path: '/admin/landmarks' },
        { name: 'Digital Library', icon: <BookOpen size={18} />, path: '/admin/library' },
        { name: 'Timeline', icon: <Clock size={18} />, path: '/admin/timeline' },
        { name: 'FAQs', icon: <HelpCircle size={18} />, path: '/admin/faqs' },
        { name: 'Blogs', icon: <FileText size={18} />, path: '/admin/blogs' },
        { name: 'Gallery', icon: <ImageIcon size={18} />, path: '/admin/gallery' },
        { name: 'Events', icon: <Calendar size={18} />, path: '/admin/events' },
        { name: 'News', icon: <Newspaper size={18} />, path: '/admin/news' },
        { name: 'Visitor Enquiries', icon: <MessageSquare size={18} />, path: '/admin/enquiries' },
        ...(currentUser?.is_super_admin
            ? [{ name: 'Users & Roles', icon: <Users size={18} />, path: '/admin/users' }]
            : []),
    ];

    return (
        <div className="flex flex-col md:flex-row h-screen bg-[#0a0a0a] text-white overflow-hidden">
            {/* Mobile Admin Top Bar */}
            <header className="md:hidden flex items-center justify-between px-4 py-3 bg-[#111111] border-b border-white/10 shrink-0">
                <div>
                    <span className="text-base font-bold bg-gradient-to-r from-amber-400 via-orange-400 to-red-500 bg-clip-text text-transparent">
                        Jambudweep CMS
                    </span>
                </div>
                <button
                    type="button"
                    onClick={() => setMobileMenuOpen((v) => !v)}
                    aria-label="Toggle admin menu"
                    className="p-2 rounded-lg bg-white/5 text-white"
                >
                    {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
            </header>

            {/* Backdrop for Mobile Drawer */}
            {mobileMenuOpen && (
                <div
                    className="fixed inset-0 z-30 bg-black/70 md:hidden"
                    onClick={() => setMobileMenuOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`w-64 bg-[#111111] border-r border-white/10 flex-col shrink-0 ${
                    mobileMenuOpen ? 'flex fixed inset-y-0 left-0 z-40 shadow-2xl' : 'hidden md:flex'
                }`}
            >
                <div className="p-6 border-b border-white/5 flex items-center justify-between">
                    <div>
                        <h1 className="text-xl font-bold bg-gradient-to-r from-amber-400 via-orange-400 to-red-500 bg-clip-text text-transparent">
                            Jambudweep CMS
                        </h1>
                        <p className="text-xs text-white/40 mt-1">Admin Management Portal</p>
                    </div>
                </div>

                <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
                    {navItems.map((item) => {
                        const isActive = location.pathname === item.path;
                        return (
                            <Link
                                key={item.name}
                                to={item.path}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all duration-200 text-sm font-medium ${
                                    isActive
                                        ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                                        : 'text-white/70 hover:bg-white/5 hover:text-white'
                                }`}
                            >
                                <span className={isActive ? 'text-amber-400' : 'text-white/50'}>
                                    {item.icon}
                                </span>
                                <span>{item.name}</span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-white/10 space-y-2">
                    {currentUser && (
                        <div className="px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/5 mb-2">
                            <p className="text-xs font-semibold text-white truncate">{currentUser.name}</p>
                            <p className="text-[11px] text-white/40 truncate">{currentUser.email}</p>
                            <span className="inline-block mt-1 text-[10px] uppercase tracking-wider font-bold text-amber-400">
                                {currentUser.is_super_admin ? 'Super Admin' : (currentUser.role || 'Admin')}
                            </span>
                        </div>
                    )}
                    <Link
                        to="/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all duration-200 hover:bg-white/5 text-white/60 hover:text-white text-sm"
                    >
                        <Home size={18} />
                        <span>View Live Website</span>
                    </Link>
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all duration-200 hover:bg-red-500/10 text-red-400 text-sm"
                    >
                        <LogOut size={18} />
                        <span>Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 min-w-0 overflow-y-auto bg-gradient-to-br from-[#0a0a0a] to-[#141414] p-4 sm:p-6 md:p-8">
                <div className="max-w-7xl mx-auto">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default AdminLayout;
