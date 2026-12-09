import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, ArrowRight, Volume2, Square, HelpCircle, BookOpen } from 'lucide-react';
import { EDUCATIONAL_ARTICLES } from '../data/educationalArticles';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentMeta } from '../utils/seo';

export default function ArticleDetail() {
  const { slug } = useParams();
  const { lang, t } = useLanguage();
  const [cmsBlog, setCmsBlog] = useState(null);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const curated = useMemo(
    () => EDUCATIONAL_ARTICLES.find((a) => a.slug === slug) || null,
    [slug]
  );

  useEffect(() => {
    if (curated) return;
    axios
      .get(`/api/blogs/${slug}`)
      .then((res) => setCmsBlog(res.data))
      .catch(() => setCmsBlog(null));
  }, [slug, curated]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [slug]);

  const title = curated
    ? t(curated.title_en, curated.title_hi)
    : cmsBlog?.title || 'Jain Learning Centre';
  const summary = curated
    ? t(curated.summary_en, curated.summary_hi)
    : cmsBlog?.excerpt || '';
  const heroImage = curated
    ? curated.image
    : cmsBlog?.featured_image || '/use-assets/16.jpg';

  const structuredData = useMemo(() => {
    if (!curated) return null;
    const graph = [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://jambudweephastinapur.com/' },
          { '@type': 'ListItem', position: 2, name: 'Jain Learning Centre', item: 'https://jambudweephastinapur.com/learn' },
          { '@type': 'ListItem', position: 3, name: curated.title_en, item: `https://jambudweephastinapur.com/learn/${curated.slug}` },
        ],
      },
      {
        '@type': 'Article',
        headline: curated.title_en,
        description: curated.summary_en,
        image: `https://jambudweephastinapur.com${curated.image}`,
        author: {
          '@type': 'Organization',
          name: 'Digambar Jain Trilok Shodh Sansthan',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Shri Digambar Jain Atishaya Kshetra, Jambudweep',
        },
      },
    ];
    if (curated.faqs && curated.faqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: curated.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q_en,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.a_en,
          },
        })),
      });
    }
    return { '@context': 'https://schema.org', '@graph': graph };
  }, [curated]);

  useDocumentMeta({
    title: `${title} — Jambudweep Hastinapur`,
    description: summary,
    canonicalUrl: `https://jambudweephastinapur.com/learn/${slug}`,
    ogImage: `https://jambudweephastinapur.com${heroImage}`,
    structuredData,
  });

  const handleToggleAudio = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const parts = [title, summary];
    if (curated?.sections) {
      curated.sections.forEach((s) => {
        parts.push(t(s.heading_en, s.heading_hi));
        parts.push(t(s.body_en, s.body_hi));
      });
    }
    const utterance = new SpeechSynthesisUtterance(parts.join('. '));
    utterance.lang = lang === 'hi' ? 'hi-IN' : 'en-IN';
    utterance.rate = 0.95;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.cancel();
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  if (!curated && !cmsBlog) {
    return (
      <div className="pt-36 pb-24 bg-background min-h-screen text-center px-4">
        <h1 className="text-2xl font-serif font-bold text-text-main mb-4">
          {t('Guide Not Found', 'लेख उपलब्ध नहीं है')}
        </h1>
        <Link to="/learn" className="inline-flex items-center gap-2 text-primary font-semibold hover:underline">
          <ArrowLeft size={16} /> {t('Back to Jain Learning Centre', 'ज्ञान केंद्र पर वापस जाएँ')}
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-24 bg-background min-h-screen">
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-text-muted flex items-center gap-2">
          <Link to="/" className="hover:text-primary">{t('Home', 'मुख्य पृष्ठ')}</Link>
          <span>/</span>
          <Link to="/learn" className="hover:text-primary">{t('Jain Learning Centre', 'ज्ञान केंद्र')}</Link>
          <span>/</span>
          <span className="text-primary font-semibold line-clamp-1">{title}</span>
        </nav>

        {/* Header Card */}
        <header className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm">
          <div className="h-64 sm:h-80 overflow-hidden bg-gray-100">
            <img src={heroImage} alt={title} className="w-full h-full object-cover" />
          </div>
          <div className="p-6 sm:p-10 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="px-3.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                {curated ? t(curated.category, curated.category_hi) : cmsBlog?.category || 'Article'}
              </span>
              {typeof window !== 'undefined' && 'speechSynthesis' in window && (
                <button
                  type="button"
                  onClick={handleToggleAudio}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/15 hover:bg-secondary/25 text-primary-dark text-xs font-bold transition"
                >
                  {isSpeaking ? <Square size={13} /> : <Volume2 size={14} />}
                  <span>
                    {isSpeaking
                      ? t('Stop Audio', 'ऑडियो रोकें')
                      : t('Listen to Guide', 'ऑडियो सुनें')}
                  </span>
                </button>
              )}
            </div>

            <h1 className="text-2xl sm:text-4xl font-serif font-bold text-text-main leading-tight">
              {title}
            </h1>
            <p className="text-base sm:text-lg text-text-muted leading-relaxed">
              {summary}
            </p>
            <p className="text-xs text-text-muted pt-2 border-t border-gray-100">
              {t(
                'Reviewed by Digambar Jain Trilok Shodh Sansthan, Jambudweep Hastinapur',
                'दिगम्बर जैन त्रिलोक शोध संस्थान, जम्बूद्वीप हस्तिनापुर द्वारा समीक्षित'
              )}
            </p>
          </div>
        </header>

        {/* Body Sections */}
        {curated?.sections ? (
          <div className="space-y-6">
            {curated.sections.map((sec, i) => (
              <section key={i} className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm space-y-3">
                <h2 className="text-xl sm:text-2xl font-serif font-bold text-text-main">
                  {t(sec.heading_en, sec.heading_hi)}
                </h2>
                <p className="text-text-muted leading-relaxed text-sm sm:text-base">
                  {t(sec.body_en, sec.body_hi)}
                </p>
              </section>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm text-text-muted leading-relaxed whitespace-pre-line">
            {cmsBlog?.content}
          </div>
        )}

        {/* FAQs */}
        {curated?.faqs && curated.faqs.length > 0 && (
          <section className="bg-surface rounded-3xl p-6 sm:p-8 border border-primary/15 space-y-4">
            <h2 className="text-xl font-serif font-bold text-primary-dark flex items-center gap-2">
              <HelpCircle size={20} />
              {t('Frequently Asked Questions', 'अक्सर पूछे जाने वाले प्रश्न')}
            </h2>
            <div className="space-y-4">
              {curated.faqs.map((faq, idx) => (
                <div key={idx} className="bg-white rounded-2xl p-5 border border-gray-100 space-y-1.5">
                  <h3 className="font-bold text-text-main text-sm sm:text-base">
                    {t(faq.q_en, faq.q_hi)}
                  </h3>
                  <p className="text-sm text-text-muted leading-relaxed">
                    {t(faq.a_en, faq.a_hi)}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Related Links */}
        <section className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <Link
            to="/learn"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-gray-200 text-text-main text-sm font-semibold hover:border-primary transition"
          >
            <ArrowLeft size={16} /> {t('All Guides', 'सभी लेख')}
          </Link>
          <div className="flex flex-wrap gap-3">
            {curated?.relatedLinks?.map((rl) => (
              <Link
                key={rl.to}
                to={rl.to}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-white text-sm font-semibold hover:bg-primary-dark transition"
              >
                <BookOpen size={15} />
                <span>{t(rl.label_en, rl.label_hi)}</span>
                <ArrowRight size={15} />
              </Link>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
