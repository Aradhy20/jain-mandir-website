import React, { useState, useEffect, useRef } from 'react';
import { Compass, ArrowRight, ChevronLeft, ChevronRight, Expand, X, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import heritage22Data from '../../data/heritage22Data.json';
import { useLanguage } from '../../context/LanguageContext';

function HeritageCarousel({
  title,
  subtitle,
  badge,
  items,
  categoryKey,
  onOpenLightbox,
}) {
  const { t, lang } = useLanguage();
  const trackRef = useRef(null);
  const [activePage, setActivePage] = useState(0);
  const totalPages = Math.max(1, Math.ceil(items.length / 3));

  const scrollByPage = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const step = el.clientWidth * 0.92;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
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
    <div className="mb-14 last:mb-0" id={`heritage-slider-${categoryKey}`}>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-[#70253B] bg-[#C39A50]/20 px-3 py-1 rounded-full mb-2">
            {badge} • {items.length} {t('Locations', 'स्थल')}
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F1A17]">{title}</h3>
          <p className="text-sm text-[#5C534A] mt-1 max-w-2xl">{subtitle}</p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => scrollByPage(-1)}
            className="w-10 h-10 rounded-full border border-[#C39A50]/50 bg-white hover:bg-[#70253B] hover:text-white text-[#70253B] flex items-center justify-center transition shadow-sm"
            aria-label={`Previous ${title}`}
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            onClick={() => scrollByPage(1)}
            className="w-10 h-10 rounded-full border border-[#C39A50]/50 bg-white hover:bg-[#70253B] hover:text-white text-[#70253B] flex items-center justify-center transition shadow-sm"
            aria-label={`Next ${title}`}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Horizontal Carousel Track: Desktop 3 cards, Tablet 2 cards, Mobile 1 card + peek */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 scroll-smooth"
        style={{ scrollbarWidth: 'thin' }}
      >
        {items.map((item, idx) => {
          const titlePrimary = lang === 'hi' && item.name_hi ? item.name_hi : item.name_en;
          const titleSecondary = lang === 'hi' ? item.name_en : item.name_hi;
          const desc = lang === 'hi' && item.description_hi ? item.description_hi : item.description_en;
          const isPendingPhoto = item.status === 'pending' || (item.image || '').includes('heritage-photo-pending');

          return (
            <article
              key={item.slug || idx}
              className="snap-start shrink-0 w-[84%] md:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)] bg-white rounded-[18px] border border-[#C39A50]/30 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between overflow-hidden group"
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
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent pointer-events-none" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#70253B]/90 text-white text-[11px] font-bold tracking-wide">
                    {categoryKey === 'campus' ? t('Jambudweep Campus', 'जम्बूद्वीप परिसर') : t('Hastinapur Tirth', 'हस्तिनापुर तीर्थ')}
                  </span>
                  {isPendingPhoto && (
                    <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-[#F5EFE4]/95 text-[#70253B] text-[10px] font-bold border border-[#C39A50]">
                      {t('Photo Pending Trust Approval', 'चित्र स्वीकृति प्रतीक्षित')}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(item)}
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/55 hover:bg-[#70253B] text-white flex items-center justify-center transition"
                    aria-label={`View larger image of ${item.name_en}`}
                  >
                    <Expand size={14} />
                  </button>
                </div>

                <div className="p-5 sm:p-6">
                  <h4 className="font-serif font-bold text-lg sm:text-xl text-[#1F1A17] leading-snug">
                    {titlePrimary}
                  </h4>
                  {titleSecondary && (
                    <p className="text-xs font-semibold text-[#70253B] mt-0.5 mb-2.5">{titleSecondary}</p>
                  )}
                  <p className="text-sm text-[#5C534A] leading-relaxed line-clamp-3">{desc}</p>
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
                <span className="text-xs font-semibold text-[#855B0A]">
                  {String(idx + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                </span>
              </div>
            </article>
          );
        })}

        {/* End-of-Slider Explore All Card */}
        <Link
          to="/jambudweep"
          className="snap-start shrink-0 w-[72%] sm:w-[260px] rounded-[18px] bg-[#70253B] text-white p-6 flex flex-col items-center justify-center text-center gap-3 hover:bg-[#591c2e] transition shadow-sm"
        >
          <Compass size={28} className="text-[#C39A50]" />
          <span className="font-serif font-bold text-lg">
            {t('Explore All Heritage Sites →', 'सभी तीर्थ स्थल देखें →')}
          </span>
          <span className="text-xs text-[#F5EFE4]/85">
            {t('Full Hastinapur & Jambudweep Directory', 'जम्बूद्वीप व हस्तिनापुर की संपूर्ण निर्देशिका')}
          </span>
        </Link>
      </div>

      {/* Pagination Dots */}
      <div className="flex items-center justify-between mt-3">
        <div className="flex items-center gap-1.5" role="tablist" aria-label={`${title} pagination`}>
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
        <Link
          to="/jambudweep"
          className="text-xs font-bold text-[#70253B] hover:underline"
        >
          {t('Explore All Heritage Sites →', 'सभी तीर्थ स्थल देखें →')}
        </Link>
      </div>
    </div>
  );
}

export default function ExploreJambudweep() {
  const { t, lang } = useLanguage();
  const [activeTab, setActiveTab] = useState('all');
  const [heritageItems, setHeritageItems] = useState(heritage22Data);
  const [lightboxItem, setLightboxItem] = useState(null);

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
            category: remote.category || base.category,
            description_en: remote.short_description || base.description_en,
            description_hi: remote.short_description_hi || base.description_hi,
            image: remote.image_url || base.image,
            image_alt_en: remote.image_alt_en || base.image_alt_en,
            image_alt_hi: remote.image_alt_hi || base.image_alt_hi,
            image_credit: remote.image_credit || base.image_credit,
            location: remote.location || base.location,
            status: remote.status || base.status,
            display_order: remote.display_order ?? base.display_order,
          };
        });
        setHeritageItems(merged);
      })
      .catch(() => {
        // fallback already loaded
      });
    return () => {
      active = false;
    };
  }, []);

  const campusItems = heritageItems.filter((item) => item.category === 'campus');
  const hastinapurItems = heritageItems.filter((item) => item.category !== 'campus');

  return (
    <section
      className="py-20 sm:py-24 bg-[#F5EFE4] border-y border-[#C39A50]/25 relative overflow-hidden"
      aria-label="Explore the Sacred Heritage of Hastinapur"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="max-w-3xl mb-10">
          <span className="text-xs font-bold tracking-[0.22em] text-[#34483D] uppercase block mb-3">
            JAIN HERITAGE · HASTINAPUR
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#70253B] leading-tight">
            {t(
              'Explore the Sacred Heritage of Hastinapur',
              'हस्तिनापुर की पवित्र जैन विरासत को जानें'
            )}
          </h2>
          <div className="w-24 h-1 bg-[#C39A50] rounded-full my-4" />
          <p className="text-[#5C534A] text-base sm:text-lg leading-relaxed">
            {t(
              'Discover the magnificent temples, sacred architecture and spiritual landmarks of Hastinapur.',
              'हस्तिनापुर के भव्य जैन मंदिरों, पवित्र वास्तुकला और आध्यात्मिक तीर्थ स्थलों की अद्भुत विरासत का अनुभव करें।'
            )}
          </p>
        </div>

        {/* Bilingual Category Navigation */}
        <div className="flex flex-wrap items-center gap-2.5 mb-12" role="tablist" aria-label="Heritage categories">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'all'}
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold transition ${
              activeTab === 'all'
                ? 'bg-[#70253B] text-white shadow-sm'
                : 'bg-white text-[#70253B] border border-[#C39A50]/50 hover:bg-[#70253B]/5'
            }`}
          >
            {t(`All Heritage Sites (${heritageItems.length})`, `सभी तीर्थ स्थल (${heritageItems.length})`)}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'campus'}
            onClick={() => setActiveTab('campus')}
            className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold transition ${
              activeTab === 'campus'
                ? 'bg-[#70253B] text-white shadow-sm'
                : 'bg-white text-[#70253B] border border-[#C39A50]/50 hover:bg-[#70253B]/5'
            }`}
          >
            {t(`Jambudweep Campus (${campusItems.length})`, `जम्बूद्वीप परिसर (${campusItems.length})`)}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'hastinapur'}
            onClick={() => setActiveTab('hastinapur')}
            className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold transition ${
              activeTab === 'hastinapur'
                ? 'bg-[#70253B] text-white shadow-sm'
                : 'bg-white text-[#70253B] border border-[#C39A50]/50 hover:bg-[#70253B]/5'
            }`}
          >
            {t(`Other Jain Tirths in Hastinapur (${hastinapurItems.length})`, `हस्तिनापुर के अन्य जैन तीर्थ (${hastinapurItems.length})`)}
          </button>
        </div>

        {/* SLIDER A: Jambudweep Campus */}
        {(activeTab === 'all' || activeTab === 'campus') && (
          <HeritageCarousel
            title={t('Jambudweep Campus', 'जम्बूद्वीप परिसर')}
            subtitle={t(
              'Sacred cosmological structures and shrines inside the Jambudweep Hastinapur campus.',
              'जम्बूद्वीप हस्तिनापुर परिसर के भीतर स्थित पावन जैन ब्रह्मांडीय रचनाएँ एवं जिनालय।'
            )}
            badge={t('Category A', 'श्रेणी अ')}
            items={campusItems}
            categoryKey="campus"
            onOpenLightbox={setLightboxItem}
          />
        )}

        {/* SLIDER B: Other Jain Temples and Pilgrimage Sites in Hastinapur */}
        {(activeTab === 'all' || activeTab === 'hastinapur') && (
          <HeritageCarousel
            title={t('Other Jain Temples & Pilgrimage Sites in Hastinapur', 'हस्तिनापुर के अन्य जैन मंदिर एवं तीर्थ स्थल')}
            subtitle={t(
              'Historic Digambar & Shwetambar temples, Nasiya shrines, Kailash Parvat, and sacred parikrama sites across Hastinapur.',
              'हस्तिनापुर के ऐतिहासिक दिगम्बर एवं श्वेताम्बर मंदिर, निशिया जी, कैलाश पर्वत और पावन परिक्रमा स्थल।'
            )}
            badge={t('Category B', 'श्रेणी ब')}
            items={hastinapurItems}
            categoryKey="hastinapur"
            onOpenLightbox={setLightboxItem}
          />
        )}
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
                  {lightboxItem.image_credit && <span>• Credit: {lightboxItem.image_credit}</span>}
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
