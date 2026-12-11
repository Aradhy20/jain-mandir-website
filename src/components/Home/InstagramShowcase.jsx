import React from 'react';
import { ExternalLink } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const InstagramIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={`${className} fill-current shrink-0`} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
  </svg>
);

const INSTAGRAM_URL = 'https://www.instagram.com/aaryika__105gyanmati__mataji_';

const officialHighlights = [
  {
    id: 'ig-1',
    image: '/assets/images/gyanmati-mataji-campus-walk.webp',
    captionEn: 'Pujya Ganini Pramukh Shri 105 Gyanmati Mataji & Sangh',
    captionHi: 'परम पूज्य गणिनी प्रमुख श्री १०५ ज्ञानमती माताजी ससंघ',
  },
  {
    id: 'ig-2',
    image: '/assets/images/jambudweep-sumeru-parvat-wide.webp',
    captionEn: '101-ft Mount Sumeru & Jambudweep Cosmology Complex',
    captionHi: '१०१ फुट उत्तुंग सुमेरु पर्वत एवं जम्बूद्वीप परिसर',
  },
  {
    id: 'ig-3',
    image: '/assets/images/heritage/kamal-mandir-hastinapur.webp',
    captionEn: 'Sacred Kamal Mandir & Evening Aarti Darshan',
    captionHi: 'पावन कमल मंदिर एवं संध्याकालीन आरती दर्शन',
  },
  {
    id: 'ig-4',
    image: '/assets/images/terahdweep-jinalaya-facade.webp',
    captionEn: 'Terahdweep Jinalaya & Daily Spiritual Programmes',
    captionHi: 'तेरहद्वीप जिनालय एवं नित्य आध्यात्मिक आयोजन',
  },
];

export default function InstagramShowcase() {
  const { t, isHindi } = useLanguage();

  return (
    <section
      className="py-20 bg-[#F5EFE4] border-y border-[#C39A50]/25 overflow-hidden"
      aria-label="Official Instagram Highlights"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#70253B]/10 border border-[#70253B]/20 text-[#70253B] text-xs font-bold uppercase tracking-widest mb-3">
              <InstagramIcon className="w-3.5 h-3.5 text-[#C39A50]" />
              <span>{t('Official Social Connect', 'आधिकारिक सोशल कनेक्ट')}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1C1917] mb-2">
              {t('Follow Sacred Moments on Instagram', 'इंस्टाग्राम पर पावन झलकियाँ देखें')}
            </h2>
            <p className="text-sm sm:text-base text-[#57534E]">
              {t(
                'Stay connected with daily darshan, spiritual teachings, and festival updates from @aaryika__105gyanmati__mataji_.',
                '@aaryika__105gyanmati__mataji_ के आधिकारिक इंस्टाग्राम से नित्य दर्शन, प्रवचन एवं पर्व सूचनाएँ प्राप्त करें।'
              )}
            </p>
          </div>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#70253B] hover:bg-[#5A1C2F] text-white text-sm font-semibold shadow-md transition shrink-0 self-start md:self-auto"
          >
            <InstagramIcon className="w-4 h-4" />
            <span>{t('Visit Instagram', 'इंस्टाग्राम देखें')}</span>
            <ExternalLink size={14} />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {officialHighlights.map((item) => (
            <a
              key={item.id}
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl overflow-hidden bg-white border border-[#C39A50]/25 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden bg-neutral-900 relative">
                <img
                  src={item.image}
                  alt={isHindi ? item.captionHi : item.captionEn}
                  loading="lazy"
                  width="400"
                  height="300"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/55 backdrop-blur-sm text-white flex items-center justify-center">
                  <InstagramIcon className="w-3.5 h-3.5" />
                </div>
              </div>
              <div className="p-4 flex-1 flex items-center justify-between gap-2">
                <p className="text-xs sm:text-sm font-medium text-[#1C1917] line-clamp-2">
                  {isHindi ? item.captionHi : item.captionEn}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
