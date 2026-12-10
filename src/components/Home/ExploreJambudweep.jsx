import React, { useState, useEffect, useRef } from 'react';
import { Compass, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import temples26Data from '../../data/temples26Data.json';
import { useLanguage } from '../../context/LanguageContext';
import { useRevealOnScroll } from '../../utils/motion';

export default function ExploreJambudweep() {
  const { t, lang } = useLanguage();
  const [landmarks, setLandmarks] = useState(temples26Data);
  const sectionRef = useRef(null);
  const sliderRef = useRef(null);

  useRevealOnScroll(sectionRef, { selector: '.temple-slide-card', y: 20, duration: 0.7, stagger: 0.04 });

  useEffect(() => {
    let active = true;
    axios
      .get('/api/landmarks')
      .then((res) => {
        if (!active) return;
        const apiItems = Array.isArray(res.data) ? res.data : [];
        if (apiItems.length >= 26) {
          setLandmarks(apiItems);
        } else if (apiItems.length > 0) {
          // Merge API items with the 26-temple catalog so all 26 temples remain browsable
          const merged = [...apiItems];
          const existingSlugs = new Set(apiItems.map((i) => i.slug));
          temples26Data.forEach((tItem) => {
            if (!existingSlugs.has(tItem.slug)) merged.push(tItem);
          });
          setLandmarks(merged.slice(0, 26));
        }
      })
      .catch(() => {
        // temples26Data fallback already initialized
      });
    return () => {
      active = false;
    };
  }, []);

  const scrollSlider = (dir) => {
    if (!sliderRef.current) return;
    const width = sliderRef.current.clientWidth * 0.85;
    sliderRef.current.scrollBy({ left: dir * width, behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      className="py-20 sm:py-24 bg-background relative overflow-hidden"
      aria-label="Explore 26 Temples of Jambudweep"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase mb-4">
              <Compass size={14} className="text-secondary" />
              <span>{t('26 Sacred Mandaps & Temples', '26 पावन मंदिर एवं मंडप')}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-text-main mb-4 leading-tight">
              {t('Explore the Wonders of Jambudweep', 'जम्बूद्वीप के 26 पावन स्थलों के दर्शन')}
            </h2>
            <p className="text-text-muted text-base sm:text-lg leading-relaxed">
              {t(
                'Swipe through all 26 sacred temples and cosmological mandaps. Click any temple to open its dedicated bilingual guide.',
                'जम्बूद्वीप परिसर के सभी 26 पावन मंदिरों और रचनाओं का परिचय प्राप्त करें — विस्तृत विवरण हेतु किसी भी कार्ड पर क्लिक करें।'
              )}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollSlider(-1)}
              className="w-10 h-10 rounded-full border border-border bg-white hover:bg-primary hover:text-white text-text-main flex items-center justify-center transition shadow-sm"
              aria-label="Previous temples"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={() => scrollSlider(1)}
              className="w-10 h-10 rounded-full border border-border bg-white hover:bg-primary hover:text-white text-text-main flex items-center justify-center transition shadow-sm"
              aria-label="Next temples"
            >
              <ChevronRight size={20} />
            </button>
            <Link
              to="/virtual-tour"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-white hover:bg-primary-dark font-semibold text-sm transition shadow-sm"
            >
              <span>{t('360° Tour', 'वर्चुअल टूर')}</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        {/* 26-Temple Horizontal Slider */}
        <div
          ref={sliderRef}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-6"
          style={{ scrollbarWidth: 'thin' }}
        >
          {landmarks.map((item, index) => {
            const num = String(item.temple_number || index + 1).padStart(2, '0');
            const displayDesc =
              lang === 'hi' && item.short_description_hi ? item.short_description_hi : item.short_description;

            return (
              <Link
                key={item.id || item.slug || index}
                to={`/temples/${item.slug}`}
                className="temple-slide-card snap-start shrink-0 w-[82%] sm:w-[300px] md:w-[310px] bg-surface rounded-3xl overflow-hidden border border-border/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-52 overflow-hidden bg-gray-900">
                    <img
                      src={item.image_url || '/assets/images/jambudweep-sumeru-parvat-sky.webp'}
                      alt={item.name}
                      width={310}
                      height={208}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent pointer-events-none" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 text-primary text-[11px] font-bold shadow">
                      {num} / {landmarks.length}
                    </span>
                    {item.hindi_name && (
                      <span className="absolute bottom-3 left-4 text-xs font-bold text-amber-200 bg-black/65 backdrop-blur-md px-2.5 py-1 rounded-full border border-secondary/30">
                        {item.hindi_name}
                      </span>
                    )}
                  </div>

                  <div className="p-5">
                    <h3 className="font-serif font-bold text-lg text-text-main mb-2 group-hover:text-primary transition-colors leading-snug line-clamp-2">
                      {lang === 'hi' && item.hindi_name ? item.hindi_name : item.name}
                    </h3>
                    <p className="text-text-muted text-xs sm:text-sm line-clamp-3 leading-relaxed">
                      {displayDesc}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-border/50 flex items-center justify-between text-xs font-bold text-primary">
                  <span>{t('Read Temple Guide', 'विस्तृत दर्शन पढ़ें')}</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
