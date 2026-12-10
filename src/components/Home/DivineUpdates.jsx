import React, { useState, useRef } from 'react';
import { Bell, AlertTriangle, Calendar, ChevronRight, ChevronLeft, Radio, X, ExternalLink, MapPin, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAnnouncements } from '../../context/AnnouncementContext';

export default function DivineUpdates() {
  const { announcements, featuredAnnouncement, cardAnnouncements } = useAnnouncements();
  const [showAllModal, setShowAllModal] = useState(false);
  const sliderRef = useRef(null);

  const scrollSlider = (dir) => {
    if (!sliderRef.current) return;
    const width = sliderRef.current.clientWidth * 0.8;
    sliderRef.current.scrollBy({ left: dir * width, behavior: 'smooth' });
  };

  const featured = featuredAnnouncement || announcements[0];
  const secondaryCards = cardAnnouncements.filter((a) => a.id !== featured?.id);

  return (
    <section
      className="bg-[#FAF7F2] border-y border-[#C39A50]/30 py-10 sm:py-12 relative overflow-hidden"
      aria-label="Current Institutional Announcements"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Dedicated Featured Homepage Announcement Card */}
        {featured && (
          <article className="rounded-3xl bg-gradient-to-br from-[#F5EFE4] via-white to-[#F5EFE4] border-2 border-[#C39A50]/50 shadow-md overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-4 bg-[#1c1216] relative min-h-[220px]">
                <img
                  src={featured.image_url || '/assets/images/events/kalpadrum-vidhan-dec-2026-main.webp'}
                  alt={featured.title_hi || featured.title}
                  loading="lazy"
                  className="w-full h-full max-h-[340px] object-cover"
                />
                {featured.is_live && (
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-600 text-white text-xs font-bold uppercase tracking-wider shadow">
                    <Radio size={13} className="animate-pulse" />
                    <span>Live Now • लाइव</span>
                  </span>
                )}
              </div>

              <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#70253B] text-[#FFD966] text-xs font-bold">
                      <Sparkles size={12} />
                      <span>{featured.programme_name || featured.category || 'Current Programme'}</span>
                    </span>
                    {featured.location && (
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#C39A50]/20 text-[#70253B] text-xs font-bold">
                        <MapPin size={12} />
                        <span>{featured.location}</span>
                      </span>
                    )}
                  </div>

                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#70253B] leading-snug">
                    {featured.title_hi || featured.title}
                  </h2>
                  {featured.title && featured.title_hi && (
                    <p className="text-sm font-semibold text-[#34483D]">{featured.title}</p>
                  )}

                  {featured.message_hi && (
                    <div className="space-y-2 text-[#1F1A17] text-base leading-relaxed font-medium">
                      <p>{featured.message_hi}</p>
                      {featured.programme_name && (
                        <p className="text-[#70253B] font-bold">
                          👉 उनके मंगल सान्निध्य में आयोजित वर्तमान कार्यक्रम – {featured.programme_name}
                        </p>
                      )}
                    </div>
                  )}

                  {featured.description && (
                    <p className="text-sm text-[#5C534A] leading-relaxed">{featured.description}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#C39A50]/25">
                  <div className="flex flex-wrap gap-3">
                    {featured.live_url && (
                      <a
                        href={featured.live_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs sm:text-sm font-bold transition shadow-sm"
                      >
                        <Radio size={14} />
                        <span>Join Live • लाइव जुड़ें</span>
                      </a>
                    )}
                    {featured.link_url && (
                      featured.link_url.startsWith('http') ? (
                        <a
                          href={featured.link_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#70253B] hover:bg-[#591c2e] text-white text-xs sm:text-sm font-bold transition shadow-sm"
                        >
                          <span>{featured.link_text || 'Programme Details • कार्यक्रम विवरण'}</span>
                          <ExternalLink size={14} />
                        </a>
                      ) : (
                        <Link
                          to={featured.link_url}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#70253B] hover:bg-[#591c2e] text-white text-xs sm:text-sm font-bold transition shadow-sm"
                        >
                          <span>{featured.link_text || 'Programme Details • कार्यक्रम विवरण'}</span>
                          <ChevronRight size={15} />
                        </Link>
                      )
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowAllModal(true)}
                    className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#70253B] hover:underline"
                  >
                    <span>All Announcements • सभी सूचनाएं ({announcements.length})</span>
                    <ChevronRight size={15} />
                  </button>
                </div>
              </div>
            </div>
          </article>
        )}

        {/* Additional Active Announcements Horizontal Row */}
        {secondaryCards.length > 0 && (
          <div>
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-2.5">
                <Bell size={18} className="text-[#70253B]" />
                <h3 className="font-serif text-xl font-bold text-[#1F1A17]">
                  More Updates from Jambudweep • अन्य पावन सूचनाएं
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollSlider(-1)}
                  className="w-8 h-8 rounded-full border border-[#C39A50]/50 bg-white hover:bg-[#70253B] hover:text-white text-[#70253B] flex items-center justify-center transition"
                  aria-label="Previous announcement"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollSlider(1)}
                  className="w-8 h-8 rounded-full border border-[#C39A50]/50 bg-white hover:bg-[#70253B] hover:text-white text-[#70253B] flex items-center justify-center transition"
                  aria-label="Next announcement"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            <div
              ref={sliderRef}
              className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-3"
              style={{ scrollbarWidth: 'thin' }}
            >
              {secondaryCards.map((item, index) => {
                const isUrgent = item.priority === 'urgent';
                const isHigh = item.priority === 'high';
                const fallbackImages = [
                  '/assets/images/jambudweep-sumeru-parvat-sky.webp',
                  '/assets/images/press-500-granth-digitization.webp',
                  '/assets/images/terahdweep-jinalaya-facade.webp',
                ];
                const cardImage = item.image_url || fallbackImages[index % fallbackImages.length];

                return (
                  <article
                    key={item.id || index}
                    className="snap-start shrink-0 w-[85%] sm:w-[340px] rounded-2xl border border-[#C39A50]/35 overflow-hidden bg-white shadow-sm hover:shadow-md transition flex flex-col"
                  >
                    <div className="relative h-40 bg-[#F5EFE4] overflow-hidden">
                      <img
                        src={cardImage}
                        alt={item.title}
                        loading="lazy"
                        width={340}
                        height={160}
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
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="font-serif font-bold text-[#1F1A17] text-base mb-1.5 line-clamp-2">
                          {item.title_hi || item.title}
                        </h4>
                        <p className="text-[#5C534A] text-xs line-clamp-3 leading-relaxed mb-3">
                          {item.message_hi || item.description}
                        </p>
                      </div>
                      {item.link_url && (
                        <Link to={item.link_url} className="text-xs font-bold text-[#70253B] hover:underline inline-flex items-center gap-1">
                          <span>{item.link_text || 'Details'}</span>
                          <ChevronRight size={13} />
                        </Link>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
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
                <h3 className="font-serif text-2xl font-bold text-[#70253B]">
                  All Announcements &amp; Notices • सभी सूचनाएं
                </h3>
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
                <div key={item.id || idx} className="rounded-2xl border border-[#C39A50]/35 overflow-hidden bg-[#F5EFE4]/50 p-4 space-y-2">
                  <span className="text-[11px] font-bold text-[#70253B] uppercase tracking-wider">
                    {item.category || 'Announcement'}
                  </span>
                  <h4 className="font-serif font-bold text-base text-[#1F1A17]">{item.title_hi || item.title}</h4>
                  {item.message_hi && <p className="text-xs text-[#1F1A17]">{item.message_hi}</p>}
                  <p className="text-xs text-[#5C534A] leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
