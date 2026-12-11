import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, Archive, Newspaper } from 'lucide-react';
import axios from 'axios';
import { useDocumentMeta } from '../utils/seo';
import { useLanguage } from '../context/LanguageContext';

const archivedNewsItems = [
  {
    id: 'arch-1',
    title: 'New Jambudweep Interactive Model Inaugurated',
    date: 'April 15, 2026',
    excerpt: 'The newly constructed interactive model of Mount Sumeru is now open to the public, offering guided digital tours.',
    image: '/use-assets/11.jpg',
    archived: true,
  },
  {
    id: 'arch-2',
    title: 'Understanding Ahimsa in Modern Life',
    date: 'April 02, 2026',
    excerpt: 'How non-violence translates to our daily digital interactions and food choices in the modern era.',
    image: '/use-assets/16.jpg',
    archived: true,
  },
  {
    id: 'arch-3',
    title: 'The Significance of Fasting (Upvas)',
    date: 'March 28, 2026',
    excerpt: 'Exploring the spiritual and physical benefits of traditional Jain fasting rituals during Paryushan.',
    image: '/use-assets/18.jpg',
    archived: true,
  }
];

const pressArchiveItems = [
  {
    id: 'press-1',
    headline_en: 'Digitization of 500+ Literary Works of Ganini Gyanmati Mataji',
    headline_hi: 'ज्ञानमती माता की पाँच सौ कृतियाँ होंगी डिजिटलाइज़',
    summary_en:
      'Press coverage highlighting the ongoing effort to preserve and digitize hundreds of scriptures, Agam commentaries, and philosophical works authored by Param Pujya Ganini Pramukh Shri 105 Gyanmati Mataji for global scholarly access.',
    image: '/assets/images/press-500-granth-digitization.webp',
    alt: 'Newspaper clipping reporting the digitization of 500 works by Ganini Gyanmati Mataji',
  },
  {
    id: 'press-2',
    headline_en: 'Shatkhandagam: First Scripturally Inscribed Digambar Jain Agam',
    headline_hi: 'षट्खण्डागम पहली बार लिपिबद्ध होने वाला ग्रंथ था',
    summary_en:
      'Archival press feature discussing the foundational Digambar Jain scripture Shatkhandagam—on which Pujya Gyanmati Mataji authored her landmark 16-volume simplified Sanskrit commentary (Syadvad Chandrika).',
    image: '/assets/images/press-shatkhandagam-heritage.webp',
    alt: 'Newspaper clipping on the historical significance of Shatkhandagam scripture',
  },
];

export default function News() {
  const { t, lang } = useLanguage();
  const [cmsNews, setCmsNews] = useState([]);

  useDocumentMeta({
    title: t(
      'Institutional News & Archive — Jambudweep Hastinapur',
      'समाचार एवं प्रेस अभिलेखागार — जम्बूद्वीप हस्तिनापुर'
    ),
    description: t(
      'Read institutional news, Ashram updates, and archived articles on Jain philosophy from Jambudweep Hastinapur.',
      'जम्बूद्वीप हस्तिनापुर से जुड़े नवीनतम समाचार, आश्रम सूचनाएं एवं ऐतिहासिक प्रेस अभिलेख पढ़ें।'
    ),
    canonicalUrl: lang === 'hi'
      ? 'https://jambudweephastinapur.com/hi/samachar'
      : 'https://jambudweephastinapur.com/en/news',
  });

  useEffect(() => {
    let active = true;
    axios.get('/api/news')
      .then((res) => {
        if (active && Array.isArray(res.data) && res.data.length > 0) {
          setCmsNews(res.data);
        }
      })
      .catch(() => {});
    return () => { active = false; };
  }, []);

  const items = cmsNews.length > 0
    ? cmsNews.map((n) => ({
        id: n.id,
        title: n.title,
        date: n.published_at
          ? new Date(n.published_at).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })
          : 'Published',
        excerpt: n.summary || n.content?.slice(0, 160) || '',
        image: n.image_url || '/use-assets/16.jpg',
        archived: false,
      }))
    : archivedNewsItems;

  return (
    <div className="pt-28 pb-20 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-4">
            <Archive size={14} />
            <span>{cmsNews.length > 0 ? t('Ashram Updates', 'आश्रम समाचार') : t('News & Articles Archive', 'समाचार एवं लेख संग्रह')}</span>
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-bold text-primary-dark mb-6 font-serif"
          >
            {t('News & Articles', 'समाचार एवं लेख')} {cmsNews.length === 0 && t('Archive', 'अभिलेखागार')}
          </motion.h1>
          <p className="text-xl text-text-muted max-w-2xl mx-auto">
            {cmsNews.length > 0
              ? t('Institutional updates and articles on Jain philosophy from Jambudweep Hastinapur.', 'जम्बूद्वीप हस्तिनापुर से संस्थान समाचार एवं जैन दर्शन पर लेख।')
              : t('Archived articles and institutional highlights from early 2026 on Jain philosophy and Jambudweep.', 'जैन दर्शन एवं जम्बूद्वीप हस्तिनापुर से संबंधित संकलित लेख व समाचार।')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-surface rounded-2xl shadow-lg border border-gray-100 overflow-hidden flex flex-col h-full group"
            >
              <div className="h-56 overflow-hidden">
                <img
                  loading="lazy"
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4 gap-2">
                  <span className="flex items-center gap-2">
                    <CalendarDays size={16} />
                    {item.date}
                  </span>
                  {item.archived && (
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-600">
                      Archive
                    </span>
                  )}
                </div>
                <h3 className="text-2xl font-bold text-text-main mb-4 group-hover:text-primary transition-colors font-serif">{item.title}</h3>
                <p className="text-text-muted flex-grow leading-relaxed">{item.excerpt}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Press & Newspaper Documentary Archive */}
        <section className="mt-20 pt-14 border-t border-gray-200 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest">
              <Newspaper size={14} />
              <span>{t('Press & Documentary Archive', 'प्रेस एवं समाचार पत्र संग्रह')}</span>
            </div>
            <h2 className="text-2xl md:text-4xl font-serif font-bold text-primary-dark">
              {t('Historical Press Coverage', 'ऐतिहासिक समाचार पत्र एवं प्रेस अभिलेख')}
            </h2>
            <p className="text-sm md:text-base text-text-muted">
              {t(
                'Verified newspaper reports documenting literary digitization, scripture heritage, and institutional milestones—presented with readable summaries alongside archival clippings.',
                'ग्रंथ डिजिटाइजेशन, आगम धरोहर एवं संस्थान के ऐतिहासिक आयोजनों की प्रमुख समाचार रिपोर्टों का संग्रह।'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {pressArchiveItems.map((clip) => (
              <article key={clip.id} className="bg-surface rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
                <div className="p-6 space-y-2 border-b border-gray-100">
                  <p className="text-xs font-bold text-secondary">{clip.headline_hi}</p>
                  <h3 className="text-xl font-serif font-bold text-text-main">{clip.headline_en}</h3>
                  <p className="text-sm text-text-muted leading-relaxed">{clip.summary_en}</p>
                </div>
                <div className="bg-gray-50 p-4 flex-1 flex items-center justify-center">
                  <img
                    src={clip.image}
                    alt={clip.alt}
                    className="w-full max-h-80 object-contain rounded-xl border border-gray-200 bg-white"
                    loading="lazy"
                  />
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
