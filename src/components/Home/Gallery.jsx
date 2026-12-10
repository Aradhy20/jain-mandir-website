import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, Play } from 'lucide-react';
import axios from 'axios';
import { useLanguage } from '../../context/LanguageContext';

const fallbackGallery = [
  { image_url: '/assets/images/jambudweep-sumeru-parvat-sky.webp', title: 'Mount Sumeru, Jambudweep', media_type: 'image', span: 'md:col-span-2 md:row-span-2' },
  { image_url: '/assets/images/terahdweep-jinalaya-facade.webp', title: 'Terahdweep Jinalaya', media_type: 'image', span: 'md:col-span-1 md:row-span-1' },
  { image_url: '/assets/images/terahdweep-jinalaya-interior.webp', title: 'Sacred Sanctum', media_type: 'image', span: 'md:col-span-1 md:row-span-1' },
  { image_url: '/use-assets/14.jpg', title: 'Jambudweep Campus', media_type: 'image', span: 'md:col-span-1 md:row-span-2' },
  { image_url: '/assets/images/jambudweep-sumeru-parvat-wide.webp', title: 'Cosmological Mandala', media_type: 'image', span: 'md:col-span-2 md:row-span-1' },
  { image_url: '/assets/images/jambudweep-courtyard-gate.webp', title: 'Temple Courtyard', media_type: 'image', span: 'md:col-span-1 md:row-span-1' },
  { image_url: '/use-assets/11.jpg', title: 'Kamal Mandir', media_type: 'image', span: 'md:col-span-1 md:row-span-1' },
  { image_url: '/use-assets/22.jpg', title: 'Ganini Gyanmati Mataji', media_type: 'image', span: 'md:col-span-1 md:row-span-1' },
];

export default function Gallery() {
  const { t } = useLanguage();
  const [items, setItems] = useState(fallbackGallery);
  const [lightboxItem, setLightboxItem] = useState(null);

  useEffect(() => {
    let active = true;
    axios
      .get('/api/gallery')
      .then((res) => {
        if (!active) return;
        const apiItems = Array.isArray(res.data) ? res.data : [];
        if (apiItems.length > 0) {
          const spans = [
            'md:col-span-2 md:row-span-2',
            'md:col-span-1 md:row-span-1',
            'md:col-span-1 md:row-span-1',
            'md:col-span-1 md:row-span-2',
            'md:col-span-2 md:row-span-1',
            'md:col-span-1 md:row-span-1',
            'md:col-span-1 md:row-span-1',
            'md:col-span-1 md:row-span-1',
          ];
          setItems(
            apiItems.slice(0, 8).map((item, idx) => ({
              ...item,
              span: spans[idx % spans.length],
            }))
          );
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="py-20 sm:py-24 bg-background overflow-hidden" aria-label="Divine Glimpses Gallery">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs mb-3 block">
              {t('Visual Journey', 'दर्शन दीर्घा')}
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-text-main mb-4 font-serif italic">
              {t('Divine Glimpses', 'पावन झलकियाँ')}
            </h2>
            <p className="text-text-muted text-base sm:text-lg">
              {t(
                'Click any photograph or short video to enlarge and explore the spiritual serenity of Hastinapur.',
                'किसी भी चित्र या वीडियो को बड़ा करके देखने के लिए क्लिक करें।'
              )}
            </p>
          </div>
          <Link
            to="/gallery"
            className="group flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-sm hover:gap-4 transition-all duration-300"
          >
            <span>{t('Explore All', 'सभी देखें')}</span>
            <span className="text-xl">&rarr;</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[200px] gap-4">
          {items.map((item, index) => {
            const isVideo = item.media_type === 'video' && item.video_url;
            return (
              <button
                key={item.id || index}
                type="button"
                onClick={() => setLightboxItem(item)}
                className={`${item.span || 'md:col-span-1 md:row-span-1'} group relative overflow-hidden rounded-3xl shadow-md hover:shadow-2xl transition-all duration-500 text-left`}
                aria-label={`Open ${item.title || `Gallery item ${index + 1}`}`}
              >
                <img
                  loading="lazy"
                  src={item.image_url}
                  alt={item.alt_text || item.title || `Temple Gallery ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                {isVideo && (
                  <span className="absolute top-3 right-3 w-10 h-10 rounded-full bg-black/70 text-white flex items-center justify-center border border-white/30">
                    <Play size={16} className="ml-0.5" />
                  </span>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                  <span className="text-white font-medium text-sm tracking-wide">
                    {item.title || 'Hastinapur Darshan'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxItem(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="relative max-w-4xl w-full flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              className="self-end mb-3 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center"
              aria-label="Close lightbox"
            >
              <X size={20} />
            </button>
            {lightboxItem.media_type === 'video' && lightboxItem.video_url ? (
              <video
                src={lightboxItem.video_url}
                controls
                autoPlay
                className="max-h-[80vh] max-w-full rounded-2xl shadow-2xl bg-black"
              />
            ) : (
              <img
                src={lightboxItem.image_url}
                alt={lightboxItem.title || 'Jambudweep Darshan'}
                className="max-h-[80vh] max-w-full object-contain rounded-2xl shadow-2xl"
              />
            )}
            {lightboxItem.title && (
              <p className="mt-3 text-white font-serif text-lg">{lightboxItem.title}</p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
