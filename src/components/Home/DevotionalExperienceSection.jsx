import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Music, BookOpen, Compass, Library } from 'lucide-react';
import axios from 'axios';
import FeaturedDevotionalVideo from './FeaturedDevotionalVideo';
import DevotionalCategoryCard from './DevotionalCategoryCard';
import { useLanguage } from '../../context/LanguageContext';

// Verified default featured video dedicated to Pujya Ganini Pramukh Gyanmati Mataji
const fallbackFeaturedVideo = {
  id: 21,
  video_id: 'RU1OfN4S4tk',
  title: 'Ganini Gyanmati Mata Pe Abhimaan Karo Re',
  title_hi: 'गणिनी ज्ञानमती माता पे अभिमान करो रे (वन्दना करु में गणिनी ज्ञानमती की)',
  youtube_url: 'https://youtu.be/RU1OfN4S4tk',
  description: 'Soul-stirring devotional bhajan in praise of Pujya Ganini Pramukh Shri 105 Gyanmati Mataji, celebrating her ascetic life and spiritual guidance at Jambudweep Hastinapur.',
  category: 'Bhajan',
  singer: 'Mukesh Bagda, Meenu Arora',
  lyricist: 'Not verified',
  composer: 'Not verified',
  dedicated_to: 'Pujya Ganini Pramukh Shri 105 Gyanmati Mataji',
  attribution: 'Yuki Jain Bhajan Katha',
  language: 'Hindi',
  duration: '08:58',
  rights_status: 'youtube_embed_permitted',
  thumbnail_url: 'https://img.youtube.com/vi/RU1OfN4S4tk/hqdefault.jpg',
  is_featured: true,
  is_bhajan_of_the_day: true,
  is_homepage: true,
};

const categoryPathways = [
  {
    id: 'bhajans',
    title: 'Bhajan Collection',
    titleHi: 'जैन भजन एवं स्तवन संग्रह',
    subtitle: 'Devotional Songs',
    badge: '20+ Recorded Bhajans',
    icon: Music,
    description: 'Immerse in soul-stirring Jain devotional bhajans, stutis, and aartis honoring the Tirthankaras and Pujya Gyanmati Mataji.',
    to: '/bhajans',
  },
  {
    id: 'pravachan',
    title: 'Pravachan',
    titleHi: 'मंगल प्रवचन एवं जिनवाणी',
    subtitle: 'Spiritual Teachings',
    badge: 'Agam & Philosophy',
    icon: BookOpen,
    description: 'Listen to authentic spiritual discourses, Agamic explanations, and moral guidance delivered by Pujya Ganini Pramukh Gyanmati Mataji.',
    to: '/bhajans?category=Gyanmati+Mataji+Pravachan',
  },
  {
    id: 'tour',
    title: 'Virtual Tour',
    titleHi: 'जम्बूद्वीप वर्चुअल दर्शन',
    subtitle: 'Explore the Campus',
    badge: 'Sumeru & Temples',
    icon: Compass,
    description: 'Embark on a virtual journey through the 101-ft Mount Sumeru, Kamal Mandir, Dhyan Kendra, and cosmological monuments.',
    to: '/virtual-tour',
  },
  {
    id: 'heritage',
    title: 'Jain Heritage',
    titleHi: 'जैन धरोहर एवं डिजिटल ज्ञान पीठ',
    subtitle: 'Traditions & History',
    badge: 'Library & Scriptures',
    icon: Library,
    description: 'Discover centuries of Jain philosophy, Tirthankara Kalyanaks, sacred Agam texts, and the digital knowledge repository.',
    to: '/jain-library',
  },
];

export default function DevotionalExperienceSection() {
  const { t, isHindi, localizedPath } = useLanguage();
  const [featuredVideo, setFeaturedVideo] = useState(fallbackFeaturedVideo);

  useEffect(() => {
    let isMounted = true;
    const fetchFeatured = async () => {
      try {
        // Try CMS-driven featured devotion or bhajan of the day
        const res = await axios.get('/api/videos/featured-devotion');
        if (isMounted && res.data && res.data.video_id) {
          setFeaturedVideo(res.data);
          return;
        }
      } catch {
        // Fallback to legacy endpoint if route cache is refreshing
        try {
          const fallbackRes = await axios.get('/api/videos/featured-bhajan');
          if (isMounted && fallbackRes.data && fallbackRes.data.video_id) {
            setFeaturedVideo(fallbackRes.data);
          }
        } catch {
          // Keep verified default
        }
      }
    };

    fetchFeatured();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section 
      className="py-20 lg:py-24 bg-background relative overflow-hidden" 
      aria-label="Experience Jain Devotion"
    >
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 lg:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase mb-4"
          >
            <Sparkles size={14} className="text-secondary" />
            <span>{t('Spiritual Experience', 'आध्यात्मिक एवं भक्ति अनुभव')}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-text-main mb-4 leading-tight"
          >
            {t('Experience Jain Devotion', 'जैन भक्ति एवं आराधना का अनुभव करें')}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-text-muted text-base sm:text-lg leading-relaxed font-light"
          >
            {t(
              'Explore devotional music, spiritual teachings, and the timeless heritage of Jain Dharma at Jambudweep, Hastinapur.',
              'जम्बूद्वीप, हस्तिनापुर में भक्ति संगीत, आध्यात्मिक प्रवचन एवं जैन धर्म की शाश्वत विरासत का अनुभव करें।'
            )}
          </motion.p>
        </div>

        {/* 1. Large Featured Devotional Video */}
        <div className="mb-14 lg:mb-16">
          <FeaturedDevotionalVideo video={featuredVideo} />
        </div>

        {/* 2. Four Supporting Devotional Pathways */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="font-serif font-bold text-xl sm:text-2xl text-text-main">
                {t('Spiritual Pathways & Collections', 'भक्ति मार्ग एवं ज्ञान संग्रह')}
              </h3>
              <p className="text-xs sm:text-sm text-text-muted mt-1">
                {t(
                  'Deepen your connection with devotional literature, guided tours, and Gyanmati Mataji’s teachings',
                  'भक्ति साहित्य, वर्चुअल दर्शन एवं पूज्य ज्ञानमती माताजी की शिक्षाओं से जुड़ें'
                )}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categoryPathways.map((card, idx) => (
              <DevotionalCategoryCard
                key={card.id}
                icon={card.icon}
                title={isHindi && card.titleHi ? card.titleHi : card.title}
                titleHi={card.titleHi}
                subtitle={card.subtitle}
                badge={card.badge}
                description={card.description}
                to={localizedPath(card.to)}
                delay={idx * 0.1}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
