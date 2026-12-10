import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Expand, X, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import heritage22Data from '../../data/heritage22Data.json';
import { useLanguage } from '../../context/LanguageContext';

export default function CosmicWonders() {
  const { t, lang } = useLanguage();
  const [items, setItems] = useState(heritage22Data);
  const [lightboxItem, setLightboxItem] = useState(null);
  const [activePage, setActivePage] = useState(0);
  const trackRef = useRef(null);
  const totalPages = Math.max(1, Math.ceil(items.length / 3));

  useEffect(() => {
    let active = true;
    axios
      .get('/api/landmarks')
      .then((res) => {
        if (!active || !Array.isArray(res.data) || res.data.length === 0) return;
        const apiBySlug = new Map(res.data.map((row) => [row.slug, row]));
        const merged = heritage22Data.map((base) => {
          const remote = apiBySlug.get(base.slug);
          if (!remote) return base;
          return {
            ...base,
            name_en: remote.name || base.name_en,
            name_hi: remote.hindi_name || base.name_hi,
            description_en: remote.short_description || base.description_en,
            description_hi: remote.short_description_hi || base.description_hi,
            image: remote.image_url || base.image,
            image_alt_en: remote.image_alt_en || base.image_alt_en,
            image_alt_hi: remote.image_alt_hi || base.image_alt_hi,
            image_credit: remote.image_credit || base.image_credit,
            location: remote.location || base.location,
            status: remote.status || base.status,
          };
        });
        setItems(merged);
      })
      .catch(() => {
        // heritage22Data fallback already loaded
      });
    return () => {
      active = false;
    };
  }, []);

  const scrollByPage = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: 'smooth' });
  };

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el || !el.clientWidth) return;
    const maxScroll = Math.max(1, el.scrollWidth - el.clientWidth);
    const ratio = el.scrollLeft / maxScroll;
    setActivePage(Math.min(totalPages - 1, Math.round(ratio * (totalPages - 1))));
  };

  const jumpToPage = (pageIdx) => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const targetLeft = totalPages > 1 ? (maxScroll * pageIdx) / (totalPages - 1) : 0;
    el.scrollTo({ left: targetLeft, behavior: 'smooth' });
  };

  return (
    <section className="py-20 sm:py-24 bg-background overflow-hidden" aria-label="Explore the Wonders of Jambudweep">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Existing Section Header (Bilingual English + Hindi) */}
        <div className="text-center mb-12">
          <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs mb-4 block">
            Spiritual Architecture • आध्यात्मिक वास्तुकला
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-text-main mb-3 font-serif">
            Explore the Wonders of <span className="text-primary">Jambudweep</span>
          </h2>
          <p className="text-xl sm:text-2xl font-bold text-[#70253B] mb-5">
            जम्बूद्वीप एवं हस्तिनापुर की पवित्र जैन विरासत को जानें
          </p>
          <div className="w-24 h-1 bg-secondary mx-auto mb-6" />
          <p className="text-text-muted text-base sm:text-lg max-w-3xl mx-auto">
            Discover the monumental symbols of Jain cosmology and the 22 sacred temples that make Hastinapur a global center for spiritual research and awakening.
          </p>
          <p className="text-sm sm:text-base text-[#5C534A] max-w-3xl mx-auto mt-2">
            हस्तिनापुर के भव्य जैन मंदिरों, पवित्र वास्तुकला और 22 आध्यात्मिक तीर्थ स्थलों की अद्भुत विरासत का अनुभव करें।
          </p>
        </div>

        {/* Slider Controls */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#70253B] bg-[#C39A50]/20 px-3.5 py-1.5 rounded-full">
            {items.length} {t('Sacred Heritage Locations', 'पावन तीर्थ स्थल')}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByPage(-1)}
              className="w-10 h-10 rounded-full border border-[#C39A50]/50 bg-white hover:bg-[#70253B] hover:text-white text-[#70253B] flex items-center justify-center transition shadow-sm"
              aria-label="Previous heritage locations"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={() => scrollByPage(1)}
              className="w-10 h-10 rounded-full border border-[#C39A50]/50 bg-white hover:bg-[#70253B] hover:text-white text-[#70253B] flex items-center justify-center transition shadow-sm"
              aria-label="Next heritage locations"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Single-Line Horizontal Slider for All 22 Images */}
        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 scroll-smooth"
          style={{ scrollbarWidth: 'thin' }}
        >
          {items.map((item, idx) => {
            const isPendingPhoto = item.status === 'pending' || (item.image || '').includes('heritage-photo-pending');

            return (
              <article
                key={item.slug || idx}
                className="snap-start shrink-0 w-[84%] md:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)] bg-white rounded-[18px] border border-[#C39A50]/30 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between overflow-hidden group"
              >
                <div>
                  <div className="relative aspect-video bg-[#F5EFE4] overflow-hidden rounded-t-[18px]">
                    <img
                      src={item.image || '/assets/images/heritage/heritage-photo-pending.webp'}
                      alt={lang === 'hi' && item.image_alt_hi ? item.image_alt_hi : (item.image_alt_en || item.name_en)}
                      width={480}
                      height={270}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#70253B]/90 text-white text-[11px] font-bold">
                      {String(idx + 1).padStart(2, '0')} / {items.length}
                    </span>
                    {isPendingPhoto && (
                      <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-[#F5EFE4]/95 text-[#70253B] text-[10px] font-bold border border-[#C39A50]">
                        {t('Photo Pending Trust Approval', 'चित्र स्वीकृति प्रतीक्षित')}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => setLightboxItem(item)}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/55 hover:bg-[#70253B] text-white flex items-center justify-center transition"
                      aria-label={`View larger image of ${item.name_en}`}
                    >
                      <Expand size={14} />
                    </button>
                  </div>

                  <div className="p-5 sm:p-6">
                    <h3 className="font-serif font-bold text-lg sm:text-xl text-[#1F1A17] leading-snug">
                      {item.name_en}
                    </h3>
                    {item.name_hi && (
                      <p className="text-sm font-semibold text-[#70253B] mt-0.5 mb-2.5">{item.name_hi}</p>
                    )}
                    <p className="text-sm text-[#5C534A] leading-relaxed line-clamp-2">{item.description_en}</p>
                    {item.description_hi && (
                      <p className="text-xs text-[#5C534A]/90 leading-relaxed line-clamp-2 mt-1.5">{item.description_hi}</p>
                    )}
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-[#F5EFE4] flex items-center justify-between">
                  <Link
                    to={`/heritage/${item.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#70253B] hover:text-[#34483D] transition"
                  >
                    <span>{t('Explore More', 'और जानें')}</span>
                    <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* Pagination Dots */}
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Heritage slider pagination">
            {Array.from({ length: totalPages }).map((_, pIdx) => (
              <button
                key={pIdx}
                type="button"
                onClick={() => jumpToPage(pIdx)}
                aria-label={`Go to slide group ${pIdx + 1}`}
                className={`h-2 rounded-full transition-all ${
                  activePage === pIdx ? 'w-7 bg-[#70253B]' : 'w-2 bg-[#C39A50]/45 hover:bg-[#C39A50]'
                }`}
              />
            ))}
          </div>
          <Link to="/jambudweep" className="text-xs sm:text-sm font-bold text-[#70253B] hover:underline">
            {t('Explore All Heritage Sites →', 'सभी तीर्थ स्थल देखें →')}
          </Link>
        </div>
      </div>

      {/* Larger Image Viewer Lightbox */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxItem(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.name_en}
        >
          <div
            className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-[#C39A50]/40"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-[#1c1216]">
              <img
                src={lightboxItem.image}
                alt={lang === 'hi' ? lightboxItem.image_alt_hi : lightboxItem.image_alt_en}
                className="w-full max-h-[68vh] object-contain mx-auto"
              />
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#1F1A17] flex items-center justify-center shadow"
                aria-label="Close image viewer"
              >
                <X size={20} />
              </button>
            </div>
            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-serif text-xl font-bold text-[#70253B]">
                  {lightboxItem.name_en} {lightboxItem.name_hi ? `• ${lightboxItem.name_hi}` : ''}
                </h3>
                <p className="text-xs text-[#5C534A] flex items-center gap-1.5 mt-1">
                  <MapPin size={13} className="text-[#C39A50]" />
                  <span>{lightboxItem.location}</span>
                </p>
              </div>
              <Link
                to={`/heritage/${lightboxItem.slug}`}
                onClick={() => setLightboxItem(null)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#70253B] text-white text-sm font-bold hover:bg-[#591c2e] transition shrink-0"
              >
                <span>{t('Open Detail Page', 'विस्तृत पृष्ठ खोलें')}</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
