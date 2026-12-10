import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { X, Calendar, Radio, ArrowRight } from 'lucide-react';
import eventsData from '../../data/eventsData.json';
import { useLanguage } from '../../context/LanguageContext';

export default function EventPopupModal() {
  const { t } = useLanguage();
  const [popupEvent, setPopupEvent] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem('jambudweep_event_popup_dismissed') === '1') {
        return;
      }
    } catch {
      // ignore sessionStorage errors
    }

    const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());

    const fallbackPopup =
      eventsData.festivals.find((f) => f.is_popup && f.poster) ||
      eventsData.festivals.find((f) => f.poster);

    let active = true;
    axios
      .get('/api/events')
      .then((res) => {
        if (!active) return;
        const list = Array.isArray(res.data) ? res.data : [];
        const upcomingWithImage = list.filter((ev) => {
          const endOrStart = (ev.end_date || ev.event_date || '').slice(0, 10);
          return (!endOrStart || endOrStart >= today) && ev.image_url;
        });

        const explicitPopup = upcomingWithImage.find((ev) => Boolean(ev.is_popup));
        const chosen = explicitPopup || upcomingWithImage[0] || null;

        if (chosen) {
          setPopupEvent({
            title: chosen.title,
            dates: chosen.end_date
              ? `${chosen.event_date?.slice(0, 10)} – ${chosen.end_date.slice(0, 10)}`
              : chosen.event_date?.slice(0, 10) || '',
            poster: chosen.image_url,
            live_url: chosen.live_url || 'https://www.youtube.com/@ganinigyanmatimataji/streams',
            description: chosen.description,
          });
          setIsOpen(true);
        } else if (fallbackPopup) {
          setPopupEvent({
            title: t(fallbackPopup.name_en, fallbackPopup.name_hi),
            dates: fallbackPopup.dates,
            poster: fallbackPopup.poster,
            live_url: fallbackPopup.live_url,
            description: t(fallbackPopup.description_en, fallbackPopup.description_hi),
          });
          setIsOpen(true);
        }
      })
      .catch(() => {
        if (active && fallbackPopup) {
          setPopupEvent({
            title: t(fallbackPopup.name_en, fallbackPopup.name_hi),
            dates: fallbackPopup.dates,
            poster: fallbackPopup.poster,
            live_url: fallbackPopup.live_url,
            description: t(fallbackPopup.description_en, fallbackPopup.description_hi),
          });
          setIsOpen(true);
        }
      });

    return () => {
      active = false;
    };
  }, [t]);

  const handleDismiss = useCallback(() => {
    setIsOpen(false);
    try {
      sessionStorage.setItem('jambudweep_event_popup_dismissed', '1');
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') handleDismiss();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, handleDismiss]);

  if (!isOpen || !popupEvent) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={handleDismiss}
      role="dialog"
      aria-modal="true"
      aria-label={popupEvent.title}
    >
      <div
        className="relative w-auto max-w-lg min-w-[300px] sm:min-w-[380px] bg-white rounded-3xl overflow-hidden shadow-2xl border-2 border-[#C89D3C]/60"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleDismiss}
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/95 hover:bg-gray-100 text-text-main shadow-md flex items-center justify-center"
          aria-label="Close event announcement popup"
        >
          <X size={18} />
        </button>

        <div className="bg-[#FBF8F1] flex items-center justify-center p-2 sm:p-3">
          <img
            src={popupEvent.poster}
            alt={popupEvent.title}
            className="w-auto max-w-full max-h-[68vh] object-contain rounded-2xl mx-auto"
          />
        </div>

        <div className="p-4 sm:p-5 space-y-3 border-t border-gray-100">
          {popupEvent.dates && (
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#855B0A]">
              <Calendar size={14} />
              <span>{popupEvent.dates}</span>
            </div>
          )}
          <h2 className="font-serif font-bold text-base sm:text-lg text-text-main leading-snug line-clamp-2">
            {popupEvent.title}
          </h2>
          <div className="flex flex-wrap gap-2 pt-1">
            {popupEvent.live_url && (
              <a
                href={popupEvent.live_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs sm:text-sm font-bold transition"
              >
                <Radio size={15} />
                <span>{t('Live Link', 'लाइव देखें')}</span>
              </a>
            )}
            <Link
              to="/events"
              onClick={handleDismiss}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white text-xs sm:text-sm font-bold transition"
            >
              <span>{t('Event Details', 'विवरण देखें')}</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
