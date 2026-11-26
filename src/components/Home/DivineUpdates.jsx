import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bell, AlertTriangle, Calendar, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';

// Fallback announcements if backend is unreachable
const fallbackAnnouncements = [
  {
    id: 1,
    title: 'Panchkalyanak Pratishtha Mahotsav & Annual Mahamastakabhisheka',
    description: 'Grand annual celebrations and sacred abhishek of Bhagwan Shantinath, Kunthunath, and Aranath will commence under the auspicious blessings of revered Sangha.',
    priority: 'urgent',
    category: 'Event Update',
    link_url: '/events',
    link_text: 'View Schedule',
  },
  {
    id: 2,
    title: 'Updated Evening Mandir Timings: 02:00 PM to 06:00 PM',
    description: 'Official evening Darshan timings across all temple complexes in Jambudweep are 02:00 PM to 06:00 PM. Evening Aarti is performed at 06:00 PM.',
    priority: 'high',
    category: 'Notice',
    link_url: '/pilgrim-guide',
    link_text: 'Visitor Guidelines',
  },
  {
    id: 3,
    title: 'International Cosmographic Research Seminar at DJICR',
    description: 'Scholars and researchers gather for the annual seminar on Karananuyoga (Jain Mathematics and Geography) hosted at DJICR Hastinapur.',
    priority: 'normal',
    category: 'Announcement',
    link_url: '/about',
    link_text: 'Learn More',
  }
];

export default function DivineUpdates() {
  const [announcements, setAnnouncements] = useState(fallbackAnnouncements);

  useEffect(() => {
    const fetchAnnouncements = async () => {
      try {
        const res = await axios.get('/api/announcements');
        if (Array.isArray(res.data) && res.data.length > 0) {
          setAnnouncements(res.data);
        }
      } catch (e) {
        // Fallback already pre-populated
      }
    };
    fetchAnnouncements();
  }, []);

  return (
    <section className="bg-surface-alt border-y border-border/40 py-8 relative overflow-hidden" aria-label="Divine Updates">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
              <Bell size={20} className="animate-pulse" />
            </div>
            <div>
              <span className="text-xs font-bold tracking-[0.2em] text-secondary uppercase block">Important Notices</span>
              <h2 className="text-2xl font-serif font-bold text-text-main">Divine Updates from Jambudweep</h2>
            </div>
          </div>
          <Link 
            to="/news" 
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark transition-colors group"
          >
            <span>All Announcements</span>
            <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Announcements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {announcements.slice(0, 3).map((item, index) => {
            const isUrgent = item.priority === 'urgent';
            const isHigh = item.priority === 'high';

            return (
              <motion.div
                key={item.id || index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`p-5 rounded-2xl border transition-all duration-300 hover:shadow-lg flex flex-col justify-between ${
                  isUrgent 
                    ? 'bg-red-500/[0.04] border-red-500/25 hover:border-red-500/40' 
                    : isHigh
                      ? 'bg-amber-500/[0.04] border-amber-500/25 hover:border-amber-500/40'
                      : 'bg-white border-border/60 hover:border-primary/30'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-700">
                      <Calendar size={12} />
                      {item.category || 'Update'}
                    </span>
                    {(isUrgent || isHigh) && (
                      <span className={`inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full ${
                        isUrgent ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-800'
                      }`}>
                        <AlertTriangle size={12} />
                        {isUrgent ? 'Urgent' : 'Notice'}
                      </span>
                    )}
                  </div>
                  <h3 className="font-serif font-bold text-text-main text-base mb-2 line-clamp-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-text-muted text-xs sm:text-sm line-clamp-3 leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>
                
                {item.link_url && (
                  <Link
                    to={item.link_url}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-primary-dark transition-colors mt-auto pt-2 border-t border-border/40"
                  >
                    <span>{item.link_text || 'Read Details'}</span>
                    <ChevronRight size={14} />
                  </Link>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
