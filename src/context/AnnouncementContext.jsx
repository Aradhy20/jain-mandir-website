import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import axios from 'axios';

const AnnouncementContext = createContext({
  announcements: [],
  tickerAnnouncement: null,
  featuredAnnouncement: null,
  cardAnnouncements: [],
  popupAnnouncement: null,
  loading: false,
});

const DEFAULT_FALLBACK_ANNOUNCEMENT = {
  id: 'default-sangha-sannidhya',
  title: 'Sacred Sangha Sannidhya & Current Programme',
  title_hi: 'पावन सान्निध्य एवं वर्तमान कार्यक्रम',
  description:
    'Param Pujya Ganini Pramukh Shri Gyanmati Mataji Sangha is currently gracing the eternal pilgrimage of Ayodhya.',
  message_hi:
    'जम्बूद्वीप रचना की पावन सम्प्रेरिका परम पूज्य गणिनी प्रमुख श्री ज्ञानमती माताजी ससंघ शाश्वत तीर्थ, अयोध्या में विराजमान हैं।',
  programme_name: 'श्री कल्पद्रुम महामंडल विधान',
  location: 'शाश्वत तीर्थ, अयोध्या (उ.प्र.)',
  image_url: '/assets/images/events/kalpadrum-vidhan-dec-2026-main.webp',
  priority: 'urgent',
  category: 'Announcement',
  link_url: '/events',
  link_text: 'View Programme Details',
  display_ticker: true,
  display_card: true,
  display_popup: false,
  popup_frequency_hours: 24,
  campaign_key: 'default-sangha-sannidhya',
  status: 'published',
};

function isCurrentlyActive(item, todayIso) {
  if (!item) return false;
  if (item.status && item.status !== 'published') return false;
  const start = item.start_date ? String(item.start_date).slice(0, 10) : null;
  const end = item.end_date ? String(item.end_date).slice(0, 10) : null;
  if (start && start > todayIso) return false;
  if (end && end < todayIso) return false;
  return true;
}

export function AnnouncementProvider({ children }) {
  const [rawList, setRawList] = useState([DEFAULT_FALLBACK_ANNOUNCEMENT]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    axios
      .get('/api/announcements')
      .then((res) => {
        if (!active) return;
        const list = Array.isArray(res.data) ? res.data : [];
        if (list.length > 0) {
          setRawList(list);
        }
        setLoading(false);
      })
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const value = useMemo(() => {
    const todayIso = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());
    const activeItems = rawList.filter((item) => isCurrentlyActive(item, todayIso));
    const list = activeItems.length > 0 ? activeItems : [DEFAULT_FALLBACK_ANNOUNCEMENT];

    const tickerAnnouncement = list.find((a) => Boolean(a.display_ticker)) || list[0];
    const cardAnnouncements = list.filter((a) => a.display_card !== false);
    const featuredAnnouncement = cardAnnouncements[0] || list[0];
    const popupAnnouncement = list.find((a) => Boolean(a.display_popup)) || null;

    return {
      announcements: list,
      tickerAnnouncement,
      featuredAnnouncement,
      cardAnnouncements,
      popupAnnouncement,
      loading,
    };
  }, [rawList, loading]);

  return <AnnouncementContext.Provider value={value}>{children}</AnnouncementContext.Provider>;
}

export function useAnnouncements() {
  return useContext(AnnouncementContext);
}
