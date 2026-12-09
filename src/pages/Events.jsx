import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Construction, BookOpen, Archive, Radio, MapPin, Maximize2, X } from 'lucide-react';
import axios from 'axios';
import eventsData from '../data/eventsData.json';
import { useDocumentMeta } from '../utils/seo';
import { useLanguage } from '../context/LanguageContext';

export default function Events() {
  const { t } = useLanguage();
  const { festivals, ongoing_projects, past_festivals = [] } = eventsData;
  const [cmsEvents, setCmsEvents] = useState([]);
  const [lightboxImg, setLightboxImg] = useState(null);

  useDocumentMeta({
    title: 'Events & Festivals — Jambudweep Hastinapur',
    description:
      'Check verified Panchkalyanak schedules, live broadcast links, upcoming Jain festivals, and past event poster archives at Jambudweep Hastinapur.',
    canonicalUrl: 'https://jambudweephastinapur.com/events',
  });

  useEffect(() => {
    let active = true;
    axios
      .get('/api/events')
      .then((res) => {
        if (active && Array.isArray(res.data)) {
          setCmsEvents(res.data);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());

  const cmsUpcoming = cmsEvents.filter((ev) => {
    const endOrStart = (ev.end_date || ev.event_date || '').slice(0, 10);
    return !endOrStart || endOrStart >= today;
  });

  const cmsPast = cmsEvents.filter((ev) => {
    const endOrStart = (ev.end_date || ev.event_date || '').slice(0, 10);
    return endOrStart && endOrStart < today;
  });

  // Merge CMS upcoming events with curated sacred calendar (avoiding duplicate titles)
  const cmsTitles = new Set(cmsUpcoming.map((e) => (e.title || '').toLowerCase()));
  const mergedUpcoming = [
    ...cmsUpcoming.map((ev) => ({
      id: `cms-${ev.id}`,
      name_en: ev.title,
      name_hi: ev.title,
      dates: ev.end_date
        ? `${ev.event_date?.slice(0, 10)} – ${ev.end_date.slice(0, 10)}`
        : ev.event_date?.slice(0, 10) || 'Upcoming',
      status: ev.is_popup ? 'Featured Popup • Live' : 'Upcoming',
      poster: ev.image_url || null,
      live_url: ev.live_url || null,
      location: ev.location || null,
      description_en: ev.description,
      description_hi: ev.description,
      is_popup: Boolean(ev.is_popup),
    })),
    ...festivals.filter((f) => !cmsTitles.has((f.name_en || '').toLowerCase())),
  ];

  const mergedPast = [
    ...cmsPast.map((ev) => ({
      id: `cms-past-${ev.id}`,
      name_en: ev.title,
      name_hi: ev.title,
      dates: ev.event_date?.slice(0, 10) || 'Completed',
      status: 'Completed',
      poster: ev.image_url || null,
      description_en: ev.description,
      description_hi: ev.description,
    })),
    ...past_festivals,
  ];

  return (
    <div className="pt-28 pb-24 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-[#855B0A] font-bold tracking-[0.25em] uppercase text-xs mb-3 block">
              {t('Holy Calendar & Live Broadcasts', 'पावन पंचांग एवं लाइव प्रसारण')}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-text-main mb-5 font-serif">
              {t('Events, Mahotsavs & Archives', 'महोत्सव, कार्यक्रम एवं संग्रह')}
            </h1>
            <div className="w-24 h-1 bg-secondary mx-auto mb-5" />
            <p className="text-base sm:text-xl text-text-muted max-w-2xl mx-auto">
              {t(
                'Upcoming Panchkalyanak & Vidhan programs with live links, ongoing Ashram initiatives, and past event poster archives.',
                'आगामी पंचकल्याणक व विधान कार्यक्रम (लाइव लिंक सहित), चल रहे प्रकल्प एवं पूर्व आयोजनों के पोस्टर संग्रह।'
              )}
            </p>
          </motion.div>
        </div>

        {/* 1. Upcoming Events & Live Programs */}
        <section className="mb-20">
          <h2 className="text-2xl sm:text-3xl font-bold text-text-main mb-8 font-serif border-l-4 border-primary pl-5">
            {t('Upcoming Festivals & Live Programs', 'आगामी महोत्सव एवं लाइव कार्यक्रम')}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mergedUpcoming.map((fest, index) => (
              <div
                key={fest.id || index}
                className={`bg-white rounded-3xl overflow-hidden shadow-sm border transition-all hover:shadow-xl flex flex-col justify-between ${
                  fest.is_popup ? 'border-amber-400 ring-2 ring-amber-400/25' : 'border-gray-100'
                }`}
              >
                <div>
                  {fest.poster ? (
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxImg({
                          src: fest.poster,
                          alt: t(fest.name_en, fest.name_hi),
                        })
                      }
                      className="relative w-full h-72 bg-[#FBF8F1] border-b border-gray-100 overflow-hidden group block text-left"
                    >
                      <img
                        src={fest.poster}
                        alt={t(fest.name_en, fest.name_hi)}
                        className="w-full h-full object-contain p-2 group-hover:scale-[1.02] transition-transform duration-300"
                        loading="lazy"
                      />
                      <span className="absolute top-3 right-3 p-1.5 rounded-full bg-white/90 text-text-main shadow-sm">
                        <Maximize2 size={14} />
                      </span>
                      {fest.is_popup && (
                        <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-amber-600 text-white text-[11px] font-bold uppercase tracking-wider shadow">
                          {t('Featured Popup', 'मुख्य आयोजन')}
                        </span>
                      )}
                    </button>
                  ) : (
                    <div className="px-7 pt-7">
                      <div className="bg-primary/10 text-primary w-12 h-12 rounded-2xl flex items-center justify-center border border-primary/20">
                        <Calendar size={22} className="text-[#855B0A]" />
                      </div>
                    </div>
                  )}

                  <div className="p-6 sm:p-7 space-y-3">
                    <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-primary/10 text-primary">
                      {fest.status}
                    </span>

                    <h3 className="text-xl font-bold text-text-main font-serif leading-snug">
                      {t(fest.name_en, fest.name_hi)}
                    </h3>

                    <div className="flex items-center gap-2 text-[#855B0A] font-bold text-xs sm:text-sm">
                      <Clock size={15} className="shrink-0" />
                      <span>{fest.dates}</span>
                    </div>

                    {fest.location && (
                      <div className="flex items-start gap-2 text-text-muted text-xs">
                        <MapPin size={14} className="shrink-0 mt-0.5 text-primary" />
                        <span>{fest.location}</span>
                      </div>
                    )}

                    <p className="text-text-muted text-sm leading-relaxed">
                      {t(fest.description_en, fest.description_hi)}
                    </p>
                  </div>
                </div>

                {fest.live_url && (
                  <div className="px-6 pb-6 pt-2">
                    <a
                      href={fest.live_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-bold transition shadow-sm"
                    >
                      <Radio size={16} />
                      <span>{t('Watch Live / Stream Link', 'लाइव प्रसारण देखें')}</span>
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 2. Ongoing Institutional Projects */}
        <section className="mb-20">
          <h2 className="text-2xl sm:text-3xl font-bold text-text-main mb-8 font-serif border-l-4 border-secondary pl-5 flex items-center gap-3">
            <Construction className="text-[#855B0A]" />
            <span>{t('Ongoing Institutional Projects', 'चल रहे संस्थान प्रकल्प')}</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ongoing_projects.map((proj, idx) => (
              <div
                key={idx}
                className="bg-surface p-8 rounded-3xl border border-primary/10 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-4 gap-3">
                    <div className="p-3 bg-primary/5 rounded-2xl text-primary">
                      <BookOpen size={24} />
                    </div>
                    <span className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                      {proj.status}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-text-main mb-2 font-serif">
                    {t(proj.title_en, proj.title_hi)}
                  </h3>
                  <p className="text-text-muted text-sm sm:text-base leading-relaxed">
                    {t(proj.description_en, proj.description_hi)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Past Events & Saved Posters Archive */}
        {mergedPast.length > 0 && (
          <section>
            <h2 className="text-2xl sm:text-3xl font-bold text-text-muted mb-8 font-serif border-l-4 border-gray-300 pl-5 flex items-center gap-3">
              <Archive className="text-gray-500" />
              <span>{t('Past Events & Poster Archive', 'पूर्व आयोजित महोत्सव एवं पोस्टर संग्रह')}</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mergedPast.map((past, idx) => (
                <div
                  key={past.id || idx}
                  className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm flex flex-col"
                >
                  {past.poster && (
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxImg({
                          src: past.poster,
                          alt: t(past.name_en, past.name_hi),
                        })
                      }
                      className="relative w-full h-64 bg-gray-50 border-b border-gray-100 overflow-hidden group block"
                    >
                      <img
                        src={past.poster}
                        alt={t(past.name_en, past.name_hi)}
                        className="w-full h-full object-contain p-2 group-hover:scale-[1.02] transition-transform"
                        loading="lazy"
                      />
                      <span className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-white/90 text-text-main shadow-sm">
                        <Maximize2 size={13} />
                      </span>
                    </button>
                  )}

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-xs font-bold text-gray-600">{past.dates}</span>
                        <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-600">
                          {past.status}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-text-main font-serif mb-1.5">
                        {t(past.name_en, past.name_hi)}
                      </h3>
                      <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                        {t(past.description_en, past.description_hi)}
                      </p>
                    </div>

                    {Array.isArray(past.extra_posters) && past.extra_posters.length > 0 && (
                      <div className="pt-3 border-t border-gray-100 flex flex-wrap gap-2">
                        {past.extra_posters.map((ep, eIdx) => (
                          <button
                            key={eIdx}
                            type="button"
                            onClick={() =>
                              setLightboxImg({
                                src: ep,
                                alt: `${t(past.name_en, past.name_hi)} — Poster ${eIdx + 2}`,
                              })
                            }
                            className="text-xs font-semibold text-primary hover:underline bg-primary/5 px-2.5 py-1 rounded-lg"
                          >
                            View Poster {eIdx + 2}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Poster Lightbox Modal */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxImg(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImg.alt}
        >
          <div
            className="relative max-w-2xl w-full bg-white rounded-3xl p-3 sm:p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxImg(null)}
              className="absolute top-3 right-3 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-text-main z-10"
              aria-label="Close poster preview"
            >
              <X size={18} />
            </button>
            <img
              src={lightboxImg.src}
              alt={lightboxImg.alt}
              className="w-full max-h-[82vh] object-contain rounded-2xl"
            />
          </div>
        </div>
      )}
    </div>
  );
}
