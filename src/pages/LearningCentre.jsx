import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { BookOpen, Search, ArrowRight, Sparkles, Clock } from 'lucide-react';
import { EDUCATIONAL_ARTICLES } from '../data/educationalArticles';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentMeta } from '../utils/seo';

export default function LearningCentre() {
  const { t, lang, localizedPath } = useLanguage();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [cmsBlogs, setCmsBlogs] = useState([]);

  useDocumentMeta({
    title: 'Jain Learning Centre & Educational Guides — Jambudweep Hastinapur',
    description:
      'Explore beginner-friendly bilingual guides on Jain cosmology, Jambudweep, Mount Sumeru, Ganini Gyanmati Mataji, the 24 Tirthankaras, and Hastinapur heritage.',
    canonicalUrl: 'https://jambudweephastinapur.com/learn',
    ogImage: 'https://jambudweephastinapur.com/use-assets/22.jpg',
  });

  useEffect(() => {
    axios
      .get('/api/blogs')
      .then((res) => {
        if (Array.isArray(res.data)) {
          setCmsBlogs(res.data);
        }
      })
      .catch(() => {
        // Curated educational articles always remain available
      });
  }, []);

  const allArticles = useMemo(() => {
    const curatedSlugs = new Set(EDUCATIONAL_ARTICLES.map((a) => a.slug));
    const mappedCms = cmsBlogs
      .filter((b) => b && b.slug && !curatedSlugs.has(b.slug))
      .map((b) => ({
        slug: b.slug,
        category: b.category || 'Heritage',
        category_hi: b.category || 'विरासत',
        readTime: '4 min read',
        image: b.featured_image || '/use-assets/16.jpg',
        title_en: b.title,
        title_hi: b.title,
        summary_en: b.excerpt || '',
        summary_hi: b.excerpt || '',
        isCms: true,
      }));
    return [...EDUCATIONAL_ARTICLES, ...mappedCms];
  }, [cmsBlogs]);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(allArticles.map((a) => a.category).filter(Boolean)))],
    [allArticles]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allArticles.filter((article) => {
      const catMatch = activeCategory === 'All' || article.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        article.title_en.toLowerCase().includes(q) ||
        article.title_hi.toLowerCase().includes(q) ||
        article.summary_en.toLowerCase().includes(q) ||
        article.summary_hi.toLowerCase().includes(q)
      );
    });
  }, [allArticles, activeCategory, search]);

  return (
    <div className="pt-28 pb-24 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <section className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest">
            <Sparkles size={14} className="text-secondary" />
            <span>{t('Jain Learning Centre', 'जैन ज्ञान केंद्र')}</span>
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-text-main leading-tight">
            {t(
              'Discover Jain Cosmology, History & Philosophy',
              'जैन ब्रह्मांड विज्ञान, इतिहास एवं दर्शन को जानें'
            )}
          </h1>
          <p className="text-text-muted text-base sm:text-lg leading-relaxed">
            {t(
              'Clear, researched guides in English and Hindi for curious travelers, students, families, and devotees.',
              'जिज्ञासु यात्रियों, विद्यार्थियों, परिवारों और श्रद्धालुओं के लिए हिंदी और अंग्रेजी में प्रामाणिक एवं सरल मार्गदर्शिकाएँ।'
            )}
          </p>
        </section>

        {/* Search & Category Filter */}
        <section className="bg-white rounded-3xl p-5 sm:p-6 border border-gray-100 shadow-sm space-y-4">
          <div className="relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t(
                'Search topics (e.g., Jambudweep, Sumeru, Gyanmati Mataji, Hastinapur)...',
                'विषय खोजें (जैसे जम्बूद्वीप, सुमेरु पर्वत, ज्ञानमती माताजी, हस्तिनापुर)...'
              )}
              className="w-full pl-11 pr-4 py-3 rounded-2xl border border-gray-200 bg-background/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
              aria-label="Search educational articles"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition ${
                  activeCategory === cat
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-background text-text-main border border-gray-200 hover:border-primary/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Articles Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((article) => (
            <Link
              key={article.slug}
              to={localizedPath(`/learn/${article.slug}`)}
              className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="h-52 overflow-hidden bg-gray-100 relative">
                <img
                  src={article.image}
                  alt={lang === 'hi' ? article.title_hi : article.title_en}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-primary text-[11px] font-bold">
                  {t(article.category, article.category_hi)}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-1.5 text-xs text-text-muted">
                    <Clock size={13} />
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="font-serif font-bold text-xl text-text-main group-hover:text-primary transition-colors leading-snug">
                    {t(article.title_en, article.title_hi)}
                  </h2>
                  <p className="text-sm text-text-muted leading-relaxed line-clamp-3">
                    {t(article.summary_en, article.summary_hi)}
                  </p>
                </div>

                <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-primary">
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen size={14} /> {t('Read Guide', 'पूरा लेख पढ़ें')}
                  </span>
                  <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </section>

        {filtered.length === 0 && (
          <div className="text-center py-12 bg-white rounded-3xl border border-gray-100 text-text-muted text-sm">
            {t('No matching guides found. Try another keyword.', 'कोई मिलान नहीं मिला। कृपया अन्य शब्द खोजें।')}
          </div>
        )}
      </div>
    </div>
  );
}
