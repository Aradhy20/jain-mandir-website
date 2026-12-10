import React, { useState, useEffect, useRef } from 'react';
import { Bell, AlertTriangle, Calendar, ChevronRight, ChevronLeft, Radio, X, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useLanguage } from '../../context/LanguageContext';
import { useRevealOnScroll } from '../../utils/motion';

const fallbackAnnouncements = [
  {
    id: 1,
    title: 'श्री कल्पद्रुम आराधना का ऑनलाइन महानुष्ठान (Daily 3:30 PM)',
    description: '3–27 दिसंबर 2026 • प्रतिदिन दोपहर 3:30 बजे पारस चैनल एवं भगवान ऋषभदेव ज़ूम पर। मीटिंग आईडी: 8110081008 | पासवर्ड: 1008।',
    image_url: '/assets/images/events/kalpadrum-aradhana-online-dec-2026.webp',
    priority: 'urgent',
    category: 'Event Update',
    link_url: '/events',
    live_url: 'https://us02web.zoom.us/j/8110081008?pwd=QlEvQXdSakNuYzdiMlZpcGtxNnpVdz09',
    is_live: true,
    link_text: 'Zoom ID: 8110081008 • Pass: 1008',
  },
  {
    id: 2,
    title: 'Updated Mandir Darshan Timings: 06:00 AM – 08:30 PM',
    description: 'Daily Darshan, Abhishek, and evening Aarti across Mount Sumeru, Kamal Mandir, and Terahdweep Jinalaya.',
    image_url: '/assets/images/jambudweep-sumeru-parvat-sky.webp',
    priority: 'high',
    category: 'Notice',
    link_url: '/pilgrim-guide',
    link_text: 'Visitor Guidelines',
  },
  {
    id: 3,
    title: 'Jain Digital Knowledge Library — 350+ Granths Online',
    description: 'Explore bilingual Agam commentaries, Vidhans, and research volumes authored under Pujya Ganini Gyanmati Mataji.',
    image_url: '/assets/images/press-500-granth-digitization.webp',
    priority: 'normal',
    category: 'Announcement',
    link_url: '/jain-library',
    link_text: 'Explore Library',
  },
  {
    id: 4,
    title: 'Terahdweep Jinalaya & Jambudweep Darshan',
    description: 'Experience the sacred architectural wonders of Hastinapur through our interactive 360° Virtual Tour.',
    image_url: '/assets/images/terahdweep-jinalaya-facade.webp',
    priority: 'normal',
    category: 'Announcement',
    link_url: '/virtual-tour',
    link_text: 'Start Tour',
  },
];

export default function DivineUpdates() {
  const { t } = useLanguage();
  const [announcements, setAnnouncements] = useState(fallbackAnnouncements);
  const [showAllModal, setShowAllModal] = useState(false);
  const sectionRef = useRef(null);
  const sliderRef = useRef(null);

  useRevealOnScroll(sectionRef, { selector: '.update-card', y: 18, duration: 0.7, stagger: 0.08 });

  useEffect(() => {
    let active = true;
    axios
      .get('/api/announcements')
      .then((res) => {
        if (!active) return;
        if (Array.isArray(res.data) && res.data.length > 0) {
          setAnnouncements(res.data);
        }
      })
      .catch(() => {
        // fallback already loaded
      });
    return () => {
      active = false;
    };
  }, []);

  const liveAnnouncement = announcements.find((a) => a.is_live && a.live_url) || announcements.find((a) => a.live_url);

  const scrollSlider = (dir) => {
    if (!sliderRef.current) return;
    const width = sliderRef.current.clientWidth * 0.8;
    sliderRef.current.scrollBy({ left: dir * width, behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      className="bg-surface-alt border-y border-border/40 py-10 relative overflow-hidden"
      aria-label="Divine Updates"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Live Broadcast Strip (if active/available) */}
        {liveAnnouncement?.live_url && (
          <div className="mb-6 rounded-2xl bg-gradient-to-r from-[#7A2438] via-[#5E1B2B] to-[#7A2438] text-white p-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-md border border-[#C9973E]/40">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-600 text-white text-xs font-bold uppercase tracking-wider shrink-0">
                <Radio size={13} className="animate-pulse" />
                <span>{t('Live', 'लाइव')}</span>
              </span>
              <div>
                <p className="font-serif font-bold text-sm sm:text-base leading-snug">
                  {liveAnnouncement.title}
                </p>
                <p className="text-xs text-amber-100/90 line-clamp-1">
                  {t('Join Zoom / YouTube Live Darshan & Pravachan', 'ज़ूम / यूट्यूब लाइव दर्शन एवं प्रवचन से जुड़ें')}
                </p>
              </div>
            </div>
            <a
              href={liveAnnouncement.live_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#C9973E] hover:bg-[#b5842e] text-white text-xs sm:text-sm font-bold transition shrink-0"
            >
              <span>{t('Join Live Now', 'लाइव जुड़ें')}</span>
              <ExternalLink size={14} />
            </a>
          </div>
        )}

        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
              <Bell size={20} />
            </div>
            <div>
              <span className="text-xs font-bold tracking-[0.2em] text-[#855B0A] uppercase block">
                {t('Important Notices', 'महत्वपूर्ण सूचनाएं')}
              </span>
              <h2 className="text-2xl font-serif font-bold text-text-main">
                {t('Divine Updates from Jambudweep', 'जम्बूद्वीप से पावन सूचनाएं')}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end md:self-auto">
            <button
              type="button"
              onClick={() => scrollSlider(-1)}
              className="w-9 h-9 rounded-full border border-border bg-white hover:bg-primary hover:text-white text-text-main flex items-center justify-center transition"
              aria-label="Previous announcement"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => scrollSlider(1)}
              className="w-9 h-9 rounded-full border border-border bg-white hover:bg-primary hover:text-white text-text-main flex items-center justify-center transition"
              aria-label="Next announcement"
            >
              <ChevronRight size={18} />
            </button>
            <button
              type="button"
              onClick={() => setShowAllModal(true)}
              className="ml-2 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary/10 hover:bg-primary/15 text-xs sm:text-sm font-bold text-primary transition"
            >
              <span>{t('All Announcements', 'सभी सूचनाएं')}</span>
              <ChevronRight size={15} />
            </button>
          </div>
        </div>

        {/* Horizontal Swipeable Photo Cards */}
        <div
          ref={sliderRef}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 scrollbar-thin"
          style={{ scrollbarWidth: 'thin' }}
        >
          {announcements.map((item, index) => {
            const isUrgent = item.priority === 'urgent';
            const isHigh = item.priority === 'high';
            const fallbackImages = [
              '/assets/images/events/kalpadrum-vidhan-dec-2026-main.webp',
              '/assets/images/jambudweep-sumeru-parvat-sky.webp',
              '/assets/images/press-500-granth-digitization.webp',
              '/assets/images/terahdweep-jinalaya-facade.webp',
            ];
            const cardImage = item.image_url || fallbackImages[index % fallbackImages.length];

            return (
              <article
                key={item.id || index}
                className={`update-card snap-start shrink-0 w-[85%] sm:w-[360px] rounded-2xl border overflow-hidden transition-shadow duration-300 hover:shadow-xl flex flex-col bg-white ${
                  isUrgent
                    ? 'border-red-500/35'
                    : isHigh
                      ? 'border-amber-500/35'
                      : 'border-border/70'
                }`}
              >
                <div className="relative h-44 bg-[#FBF8F1] overflow-hidden">
                  <img
                    src={cardImage}
                    alt={item.title}
                    loading="lazy"
                    width={360}
                    height={176}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/95 text-text-main shadow-sm">
                      <Calendar size={11} />
                      {item.category || 'Update'}
                    </span>
                    {(isUrgent || (isHigh && item.category !== 'Notice')) && (
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full shadow-sm ${
                          isUrgent ? 'bg-red-600 text-white' : 'bg-amber-500 text-white'
                        }`}
                      >
                        <AlertTriangle size={11} />
                        {isUrgent ? 'Urgent' : 'Priority'}
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif font-bold text-text-main text-base mb-2 line-clamp-2 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-text-muted text-xs sm:text-sm line-clamp-3 leading-relaxed mb-4">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-3 border-t border-gray-100">
                    {item.link_url ? (
                      item.link_url.startsWith('http') ? (
                        <a
                          href={item.link_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
                        >
                          <span>{item.link_text || t('Read More', 'अधिक जानें')}</span>
                          <ExternalLink size={13} />
                        </a>
                      ) : (
                        <Link
                          to={item.link_url}
                          className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
                        >
                          <span>{item.link_text || t('Read More', 'अधिक जानें')}</span>
                          <ChevronRight size={14} />
                        </Link>
                      )
                    ) : (
                      <span className="text-xs text-text-muted">{t('Jambudweep Trust', 'जम्बूद्वीप ट्रस्ट')}</span>
                    )}

                    {item.live_url && (
                      <a
                        href={item.live_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-[11px] font-bold transition"
                      >
                        <Radio size={11} />
                        <span>{t('Live', 'लाइव')}</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* All Announcements Modal */}
      {showAllModal && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowAllModal(false)}
          role="dialog"
          aria-modal="true"
          aria-label="All Announcements"
        >
          <div
            className="bg-white rounded-3xl max-w-4xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-6">
              <div>
                <h3 className="font-serif text-2xl font-bold text-text-main">
                  {t('All Announcements & Notices', 'सभी सूचनाएं एवं घोषणाएं')}
                </h3>
                <p className="text-xs text-text-muted">
                  {t('Latest updates first from Shri Digambar Jain Jambudweep', 'श्री दिगम्बर जैन जम्बूद्वीप हस्तिनापुर से नवीनतम सूचनाएं')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAllModal(false)}
                className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
                aria-label="Close all announcements"
              >
                <X size={18} />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {announcements.map((item, idx) => (
                <div key={item.id || idx} className="rounded-2xl border border-border/70 overflow-hidden bg-[#FBF8F1]/60 flex flex-col">
                  {item.image_url && (
                    <img
                      src={item.image_url}
                      alt={item.title}
                      className="w-full h-40 object-cover"
                      loading="lazy"
                    />
                  )}
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[11px] font-bold text-[#855B0A] uppercase tracking-wider">
                        {item.category || 'Announcement'}
                      </span>
                      <h4 className="font-serif font-bold text-base text-text-main mt-1 mb-2">{item.title}</h4>
                      <p className="text-xs text-text-muted leading-relaxed mb-3">{item.description}</p>
                    </div>
                    {item.live_url && (
                      <a
                        href={item.live_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 hover:underline"
                      >
                        <Radio size={13} />
                        <span>{t('Join Live Stream', 'लाइव प्रसारण से जुड़ें')}</span>
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
