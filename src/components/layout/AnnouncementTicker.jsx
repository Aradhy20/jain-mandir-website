import React from 'react';
import { Link } from 'react-router-dom';
import { useAnnouncements } from '../../context/AnnouncementContext';

export default function AnnouncementTicker() {
  const { tickerAnnouncement } = useAnnouncements();

  if (!tickerAnnouncement) return null;

  const baseMessage =
    tickerAnnouncement.message_hi ||
    'जम्बूद्वीप रचना की पावन सम्प्रेरिका परम पूज्य गणिनी प्रमुख श्री ज्ञानमती माताजी ससंघ शाश्वत तीर्थ, अयोध्या में विराजमान हैं।';

  const secondLine = tickerAnnouncement.programme_name
    ? ` 👉 उनके मंगल सान्निध्य में आयोजित वर्तमान कार्यक्रम – ${tickerAnnouncement.programme_name}`
    : '';

  const fullText = `${baseMessage}${secondLine}`;
  const destination = tickerAnnouncement.live_url || tickerAnnouncement.link_url || null;

  const content = (
    <div className="animate-ticker-rtl items-center gap-12 whitespace-nowrap px-4">
      <span
        className="text-xs sm:text-sm font-semibold tracking-wide"
        style={{ fontFamily: 'Mukta, "Noto Sans Devanagari", sans-serif', color: '#FFD966' }}
      >
        {fullText}
      </span>
      <span
        aria-hidden="true"
        className="text-xs sm:text-sm font-semibold tracking-wide"
        style={{ fontFamily: 'Mukta, "Noto Sans Devanagari", sans-serif', color: '#FFD966' }}
      >
        {fullText}
      </span>
    </div>
  );

  return (
    <div
      className="w-full h-[38px] bg-[#70253B] text-[#FFD966] overflow-hidden flex items-center border-b border-[#C39A50]/40"
      role="region"
      aria-label="Current Institutional Announcement"
    >
      {destination ? (
        destination.startsWith('http') ? (
          <a
            href={destination}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full h-full flex items-center hover:opacity-95 focus:outline-none"
          >
            {content}
          </a>
        ) : (
          <Link
            to={destination}
            className="w-full h-full flex items-center hover:opacity-95 focus:outline-none"
          >
            {content}
          </Link>
        )
      ) : (
        <div className="w-full h-full flex items-center">{content}</div>
      )}
    </div>
  );
}
