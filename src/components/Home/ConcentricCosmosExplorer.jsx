import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Compass, ArrowRight, Share2, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const RINGS = [
  {
    id: 1,
    radius: 36,
    label_en: '1. Mount Sumeru (101 ft)',
    label_hi: '१. सुमेरु पर्वत (१०१ फुट)',
    tag_en: 'Center Axis',
    tag_hi: 'केंद्र बिंदु',
    title_en: 'The Golden Cosmic Axis at the Heart of Jambudweep',
    title_hi: 'जम्बूद्वीप के ठीक केंद्र में स्थित सुमेरु पर्वत',
    fact_en:
      'Completed in 1979, the 101-foot marble Sumeru Parvat marks the exact center of Jambudvipa. Visitors can ascend its inner galleries for a 360° view of the entire cosmological complex.',
    fact_hi:
      '१९७९ में निर्मित १०१ फुट ऊँचा सुमेरु पर्वत जम्बूद्वीप के ठीक केंद्र में स्थित है। यात्री इसकी आंतरिक सीढ़ियों से शीर्ष पर जाकर पूरे परिसर का दर्शन कर सकते हैं।',
    image: '/assets/images/jambudweep-sumeru-parvat-wide.webp',
    link: '/virtual-tour',
    linkLabel_en: 'Explore Mount Sumeru in Virtual Tour',
    linkLabel_hi: 'वर्चुअल टूर में सुमेरु पर्वत देखें',
  },
  {
    id: 2,
    radius: 66,
    label_en: '2. Jambudvipa (250 ft)',
    label_hi: '२. जम्बूद्वीप रचना (२५० फुट)',
    tag_en: 'Inner Mandala',
    tag_hi: 'आंतरिक मंडल',
    title_en: 'From a 1965 Meditation Vision to Living Stone',
    title_hi: '१९६५ की पावन प्रेरणा से साकार ब्रह्मांड स्वरूप',
    fact_en:
      'Inspired by Ganini Gyanmati Mataji’s 1965 meditation at Shravanabelagola and constructed from 1974 onward, this 250-ft circular model translates Tiloyapannatti cosmology into stone and water.',
    fact_hi:
      '१९६५ में श्रवणबेलगोला में गणिनी ज्ञानमती माताजी को प्राप्त प्रेरणा से १९७४ के बाद निर्मित यह २५० फुट गोलाकार परिसर तिलोयपण्णत्ती के शास्त्रों पर आधारित है।',
    image: '/use-assets/22.jpg',
    link: '/jambudweep',
    linkLabel_en: 'Read Jambudweep Cosmology Guide',
    linkLabel_hi: 'जम्बूद्वीप ब्रह्मांड विज्ञान पढ़ें',
  },
  {
    id: 3,
    radius: 96,
    label_en: '3. Seven Regions & Rivers',
    label_hi: '३. सात क्षेत्र एवं नदियाँ',
    tag_en: 'Middle Ring',
    tag_hi: 'मध्य चक्र',
    title_en: 'Six Mountain Ranges & Bharata Kshetra',
    title_hi: 'छह कुलाचल पर्वत व भरत क्षेत्र',
    fact_en:
      'Jambudvipa is divided by six parallel mountain ranges (Himavan, Mahahimavan, Nishadha, Nila, Rukmi, and Shikhari) into seven regions—including Bharata Kshetra, where Tirthankaras attain liberation.',
    fact_hi:
      'जम्बूद्वीप छह कुलाचल पर्वतों द्वारा सात क्षेत्रों (भरत क्षेत्र सहित) में विभाजित है, जहाँ से तीर्थंकर मोक्ष मार्ग का प्रवर्तन करते हैं।',
    image: '/use-assets/14.jpg',
    link: '/learn/what-is-jambudweep-in-jainism',
    linkLabel_en: 'Read "What is Jambudweep?"',
    linkLabel_hi: '"जम्बूद्वीप क्या है?" लेख पढ़ें',
  },
  {
    id: 4,
    radius: 126,
    label_en: '4. Lavana Samudra Moat',
    label_hi: '४. लवण समुद्र (जल परिक्रमा)',
    tag_en: 'Outer Ring',
    tag_hi: 'बाह्य चक्र',
    title_en: 'The Tranquil Salt Ocean Encircling the Continent',
    title_hi: 'जम्बूद्वीप को घेरे हुए शांत जल सरोवर',
    fact_en:
      'Surrounding the circular island is a serene water moat representing Lavana Samudra (the Salt Ocean), complete with traditional Nauka Vihar (boating) pathways around the island.',
    fact_hi:
      'गोलाकार जम्बूद्वीप के चारों ओर शांत जल खाई लवण समुद्र का प्रतीक है, जहाँ श्रद्धालु नौका विहार द्वारा पावन परिक्रमा का अनुभव करते हैं।',
    image: '/assets/images/jambudweep-sumeru-parvat-sky.webp',
    link: '/pilgrim-guide',
    linkLabel_en: 'Plan Your Hastinapur Visit',
    linkLabel_hi: 'हस्तिनापुर यात्रा योजना बनाएँ',
  },
  {
    id: 5,
    radius: 156,
    label_en: '5. Kamal Mandir & Shrines',
    label_hi: '५. कमल मंदिर व तेरहद्वीप',
    tag_en: 'Sacred Shrines',
    tag_hi: 'पावन जिनालय',
    title_en: 'White Marble Lotus Shrine & Terahdweep Jinalaya',
    title_hi: 'श्वेत संगमरमर कमल मंदिर एवं तेरहद्वीप जिनालय',
    fact_en:
      'Beyond the central mandala stand the lotus-shaped Kamal Mandir, the grand Terahdweep Jinalaya (consecrated 2007), the hourglass Teenlok Tower, and the serene Dhyan Mandir.',
    fact_hi:
      'केंद्रीय मंडल के समीप जल में स्थित कमल मंदिर, भव्य तेरहद्वीप जिनालय (२००७), तीन लोक रचना और शांत ध्यान मंदिर स्थित हैं।',
    image: '/assets/images/terahdweep-jinalaya-interior.webp',
    link: '/gallery',
    linkLabel_en: 'Explore Temple Photo Gallery',
    linkLabel_hi: 'मंदिर चित्र दीर्घा देखें',
  },
];

export default function ConcentricCosmosExplorer() {
  const { lang, t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState(1);
  const [explored, setExplored] = useState([1]);

  const activeRing = RINGS.find((r) => r.id === activeId) || RINGS[0];

  const selectRing = (id) => {
    setActiveId(id);
    setExplored((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const shareUrl = `https://wa.me/?text=${encodeURIComponent(
    `${t(activeRing.title_en, activeRing.title_hi)} — ${t(activeRing.fact_en, activeRing.fact_hi)} https://jambudweephastinapur.com/`
  )}`;

  return (
    <section
      aria-label="Interactive Concentric Jambudvipa Explorer"
      className="py-16 sm:py-24 bg-[#FBF8F1] border-y border-[#C89D3C]/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header + Progress Cue */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#855B0A]">
              <Compass size={15} />
              <span>{t('Interactive Jain Cosmology', 'संवादात्मक जैन ब्रह्मांड दर्शन')}</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-text-main leading-tight">
              {t(
                'Explore the 5 Concentric Rings of Jambudweep',
                'जम्बूद्वीप के ५ पावन चक्रों की यात्रा करें'
              )}
            </h2>
            <p className="text-text-muted text-sm sm:text-base leading-relaxed">
              {t(
                'Tap any ring from Mount Sumeru at the center outward to uncover one verified fact at a time.',
                'केंद्र में स्थित सुमेरु पर्वत से बाहर की ओर किसी भी चक्र पर टैप कर एक-एक तथ्य जानें।'
              )}
            </p>
          </div>

          {/* Curiosity Progress Cue */}
          <div className="bg-white rounded-2xl px-5 py-3.5 border border-[#C89D3C]/30 shadow-sm shrink-0">
            <div className="flex items-center justify-between gap-4 text-xs font-bold text-primary-dark mb-1.5">
              <span>
                {lang === 'hi'
                  ? `आपने ५ में से ${explored.length} पावन सोपान देखे`
                  : `You have explored ${explored.length} of 5 sacred rings`}
              </span>
              <span className="text-[#855B0A]">{Math.round((explored.length / 5) * 100)}%</span>
            </div>
            <div className="w-48 sm:w-56 h-2 rounded-full bg-primary/10 overflow-hidden">
              <div
                className="h-full bg-amber-600 rounded-full transition-all duration-500"
                style={{ width: `${(explored.length / 5) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Concentric Mandala + Progressive Fact Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Interactive Concentric Rings SVG + Selector Pills (5 cols) */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-5">
            <div className="relative flex items-center justify-center">
              <svg
                viewBox="0 0 360 360"
                className="w-64 h-64 sm:w-72 sm:h-72 select-none"
                role="img"
                aria-label="Concentric rings of Jambudvipa with Mount Sumeru at center"
              >
                {[...RINGS].reverse().map((ring) => {
                  const isActive = ring.id === activeId;
                  const isVisited = explored.includes(ring.id);
                  return (
                    <circle
                      key={ring.id}
                      cx="180"
                      cy="180"
                      r={ring.radius}
                      onClick={() => selectRing(ring.id)}
                      className="cursor-pointer transition-all duration-300"
                      fill={isActive ? 'rgba(122, 36, 56, 0.14)' : 'rgba(251, 248, 241, 0.65)'}
                      stroke={isActive ? '#D97706' : isVisited ? '#7A2438' : '#C89D3C'}
                      strokeWidth={isActive ? 3.5 : 1.75}
                    />
                  );
                })}
                <text
                  x="180"
                  y="184"
                  textAnchor="middle"
                  className="fill-primary-dark font-serif font-bold text-[12px] pointer-events-none"
                >
                  {t('Sumeru', 'सुमेरु')}
                </text>
              </svg>
            </div>

            <div className="space-y-2">
              {RINGS.map((ring) => {
                const isActive = ring.id === activeId;
                const isVisited = explored.includes(ring.id);
                return (
                  <button
                    key={ring.id}
                    type="button"
                    onClick={() => selectRing(ring.id)}
                    className={`w-full text-left px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition flex items-center justify-between gap-2 ${
                      isActive
                        ? 'bg-primary text-white border-primary shadow-sm'
                        : 'bg-[#FBF8F1] text-text-main border-gray-200 hover:border-primary/40'
                    }`}
                  >
                    <span>{t(ring.label_en, ring.label_hi)}</span>
                    {isVisited && (
                      <CheckCircle2
                        size={15}
                        className={isActive ? 'text-amber-200' : 'text-emerald-700'}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Revealed Fact Card (7 cols) */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeRing.id}
                initial={shouldReduceMotion ? false : { opacity: 0.4, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0.4, y: -8 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-md"
              >
                <div className="h-60 sm:h-72 overflow-hidden bg-gray-100">
                  <img
                    src={activeRing.image}
                    alt={t(activeRing.title_en, activeRing.title_hi)}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 sm:p-8 space-y-4">
                  <span className="inline-block px-3 py-1 rounded-full bg-amber-50 text-[#855B0A] border border-amber-200 text-xs font-bold uppercase tracking-wider">
                    {t(activeRing.tag_en, activeRing.tag_hi)}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-text-main leading-snug">
                    {t(activeRing.title_en, activeRing.title_hi)}
                  </h3>
                  <p className="text-text-muted text-sm sm:text-base leading-relaxed">
                    {t(activeRing.fact_en, activeRing.fact_hi)}
                  </p>

                  <div className="pt-3 flex flex-wrap items-center gap-3">
                    <Link
                      to={activeRing.link}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-600 hover:bg-amber-700 text-white text-sm font-bold transition shadow-sm"
                    >
                      <span>{t(activeRing.linkLabel_en, activeRing.linkLabel_hi)}</span>
                      <ArrowRight size={15} />
                    </Link>
                    <a
                      href={shareUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#FBF8F1] border border-gray-200 hover:border-primary text-text-main text-xs sm:text-sm font-semibold transition"
                    >
                      <Share2 size={14} />
                      <span>{t('Share on WhatsApp', 'व्हाट्सऐप पर साझा करें')}</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
