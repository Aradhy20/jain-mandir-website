import React, { useState, useEffect, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import axios from 'axios';
import { X, Calendar, Radio, ArrowRight, MapPin } from 'lucide-react';
import eventsData from '../../data/eventsData.json';
import { useAnnouncements } from '../../context/AnnouncementContext';

function isCampaignDismissed(campaignKey) {
  if (!campaignKey) return false;
  try {
    const raw = localStorage.getItem(`jambudweep_popup_until_${campaignKey}`);
    if (!raw) return false;
    const until = Number(raw);
    return !Number.isNaN(until) && Date.now() < until;
  } catch {
    return false;
  }
}

function dismissCampaign(campaignKey, hours = 24) {
  if (!campaignKey) return;
  try {
    const until = Date.now() + Math.max(1, Number(hours) || 24) * 3600 * 1000;
    localStorage.setItem(`jambudweep_popup_until_${campaignKey}`, String(until));
  } catch {
    // ignore storage quota errors
  }
}

export default function EventPopupModal() {
  const { popupAnnouncement } = useAnnouncements();
  const location = useLocation();
  const [popupEvent, setPopupEvent] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // 1. Check central Announcement CMS popup first (supports urgent priority, frequency, target pages)
    if (popupAnnouncement && popupAnnouncement.display_popup) {
      const targets = Array.isArray(popupAnnouncement.target_pages) ? popupAnnouncement.target_pages : [];
      const matchesPage =
        targets.length === 0 || targets.includes('all') || targets.includes(location.pathname);
      const campaignKey = popupAnnouncement.campaign_key || `ann-${popupAnnouncement.id}`;

      if (matchesPage && !isCampaignDismissed(campaignKey)) {
        setPopupEvent({
          campaignKey,
          frequencyHours: popupAnnouncement.popup_frequency_hours || 24,
          title: popupAnnouncement.title_hi || popupAnnouncement.title,
          subtitle: popupAnnouncement.programme_name || popupAnnouncement.location || '',
          dates:
            popupAnnouncement.start_date && popupAnnouncement.end_date
              ? `${String(popupAnnouncement.start_date).slice(0, 10)} – ${String(popupAnnouncement.end_date).slice(0, 10)}`
              : '',
          poster: popupAnnouncement.image_url || '/assets/images/events/kalpadrum-vidhan-dec-2026-main.webp',
          live_url: popupAnnouncement.live_url || null,
          target_url: popupAnnouncement.link_url || '/events',
          description: popupAnnouncement.message_hi || popupAnnouncement.description,
        });
        setIsOpen(true);
        return;
      }
    }

    // 2. Fallback to active Event popup (/api/events or eventsData.json)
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

        const chosen = upcomingWithImage.find((ev) => Boolean(ev.is_popup)) || upcomingWithImage[0] || null;
        if (chosen) {
          const campaignKey = `event-${chosen.id}-${(chosen.updated_at || '').slice(0, 10)}`;
          if (isCampaignDismissed(campaignKey)) return;
          setPopupEvent({
            campaignKey,
            frequencyHours: 24,
            title: chosen.title,
            subtitle: chosen.location || '',
            dates: chosen.end_date
              ? `${chosen.event_date?.slice(0, 10)} – ${chosen.end_date.slice(0, 10)}`
              : chosen.event_date?.slice(0, 10) || '',
            poster: chosen.image_url,
            live_url: chosen.live_url || null,
            target_url: '/events',
            description: chosen.description,
          });
          setIsOpen(true);
        } else if (fallbackPopup) {
          const campaignKey = `fallback-${fallbackPopup.id}`;
          if (isCampaignDismissed(campaignKey)) return;
          setPopupEvent({
            campaignKey,
            frequencyHours: 24,
            title: fallbackPopup.name_hi || fallbackPopup.name_en,
            subtitle: fallbackPopup.location || '',
            dates: fallbackPopup.dates,
            poster: fallbackPopup.poster,
            live_url: fallbackPopup.live_url || null,
            target_url: '/events',
            description: fallbackPopup.description_en,
          });
          setIsOpen(true);
        }
      })
      .catch(() => {
        if (!active || !fallbackPopup) return;
        const campaignKey = `fallback-${fallbackPopup.id}`;
        if (isCampaignDismissed(campaignKey)) return;
        setPopupEvent({
          campaignKey,
          frequencyHours: 24,
          title: fallbackPopup.name_hi || fallbackPopup.name_en,
          subtitle: fallbackPopup.location || '',
          dates: fallbackPopup.dates,
          poster: fallbackPopup.poster,
          live_url: fallbackPopup.live_url || null,
          target_url: '/events',
          description: fallbackPopup.description_en,
        });
        setIsOpen(true);
      });

    return () => {
      active = false;
    };
  }, [popupAnnouncement, location.pathname]);

  const handleDismiss = useCallback(() => {
    setIsOpen(false);
    if (popupEvent?.campaignKey) {
      dismissCampaign(popupEvent.campaignKey, popupEvent.frequencyHours || 24);
    }
  }, [popupEvent]);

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
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
      onClick={handleDismiss}
      role="dialog"
      aria-modal="true"
      aria-label={popupEvent.title}
    >
      <div
        className="relative w-auto max-w-lg min-w-[290px] sm:min-w-[380px] bg-white rounded-3xl overflow-hidden shadow-2xl border-2 border-[#C39A50]/70"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleDismiss}
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/95 hover:bg-gray-100 text-[#1F1A17] shadow-md flex items-center justify-center"
          aria-label="Close announcement popup"
        >
          <X size={18} />
        </button>

        <div className="bg-[#F5EFE4] flex items-center justify-center p-2 sm:p-3">
          <img
            src={popupEvent.poster}
            alt={popupEvent.title}
            className="w-auto max-w-full max-h-[62vh] object-contain rounded-2xl mx-auto"
          />
        </div>

        <div className="p-4 sm:p-5 space-y-2.5 border-t border-gray-100">
          {popupEvent.dates && (
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#855B0A]">
              <Calendar size={14} />
              <span>{popupEvent.dates}</span>
            </div>
          )}
          <h2 className="font-serif font-bold text-base sm:text-lg text-[#70253B] leading-snug line-clamp-2">
            {popupEvent.title}
          </h2>
          {popupEvent.subtitle && (
            <p className="text-xs text-[#5C534A] flex items-center gap-1">
              <MapPin size={12} className="text-[#C39A50] shrink-0" />
              <span className="line-clamp-1">{popupEvent.subtitle}</span>
            </p>
          )}
          <div className="flex flex-wrap gap-2 pt-1">
            {popupEvent.live_url && (
              <a
                href={popupEvent.live_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs sm:text-sm font-bold transition"
              >
                <Radio size={15} />
                <span>Live Link • लाइव</span>
              </a>
            )}
            <Link
              to={popupEvent.target_url || '/events'}
              onClick={handleDismiss}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#70253B] hover:bg-[#591c2e] text-white text-xs sm:text-sm font-bold transition"
            >
              <span>Details • विवरण</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
