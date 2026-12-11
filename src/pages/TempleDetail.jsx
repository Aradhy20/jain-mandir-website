import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, ArrowRight, Compass, MapPin, ChevronRight } from 'lucide-react';
import heritage22Data from '../data/heritage22Data.json';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentMeta } from '../utils/seo';

export default function TempleDetail() {
  const { slug } = useParams();
  const { t, lang, localizedPath } = useLanguage();
  const fallbackIndex = heritage22Data.findIndex((item) => item.slug === slug);
  const fallbackItem = fallbackIndex >= 0 ? heritage22Data[fallbackIndex] : heritage22Data[0];

  const [apiRecord, setApiRecord] = useState(null);

  useEffect(() => {
    let active = true;
    axios
      .get(`/api/landmarks/${slug}`)
      .then((res) => {
        if (active && res.data && res.data.name) {
          setApiRecord(res.data);
        }
      })
      .catch(() => {
        // fallbackItem handles display
      });
    return () => {
      active = false;
    };
  }, [slug]);

  const remote = apiRecord && apiRecord.slug === slug ? apiRecord : null;
  const item = {
    name_en: remote?.name || fallbackItem.name_en,
    name_hi: remote?.hindi_name || fallbackItem.name_hi,
    slug: remote?.slug || fallbackItem.slug,
    category: remote?.category || fallbackItem.category,
    description_en: remote?.short_description || fallbackItem.description_en,
    description_hi: remote?.short_description_hi || fallbackItem.description_hi,
    full_description: remote?.full_description || null,
    full_description_hi: remote?.full_description_hi || null,
    architectural_significance: remote?.architectural_significance || null,
    image: remote?.image_url || fallbackItem.image,
    image_alt_en: remote?.image_alt_en || fallbackItem.image_alt_en,
    image_alt_hi: remote?.image_alt_hi || fallbackItem.image_alt_hi,
    image_credit: remote?.image_credit || fallbackItem.image_credit,
    location: remote?.location || fallbackItem.location,
  };

  useDocumentMeta({
    title: `${item.name_en} | Jambudweep Hastinapur`,
    description: item.description_en,
    canonicalUrl: `https://jambudweephastinapur.com/heritage/${item.slug}`,
    ogImage: `https://jambudweephastinapur.com${item.image}`,
  });

  const relatedItems = heritage22Data
    .filter((h) => h.category === item.category && h.slug !== item.slug)
    .slice(0, 3);

  const currentIdx = heritage22Data.findIndex((h) => h.slug === item.slug);
  const prevItem = currentIdx > 0 ? heritage22Data[currentIdx - 1] : null;
  const nextItem = currentIdx >= 0 && currentIdx < heritage22Data.length - 1 ? heritage22Data[currentIdx + 1] : null;

  const titlePrimary = lang === 'hi' && item.name_hi ? item.name_hi : item.name_en;

  return (
    <div className="min-h-screen bg-[#F5EFE4] py-12 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-[#5C534A] mb-6 flex-wrap">
          <Link to="/" className="hover:text-[#70253B]">{t('Home', 'मुख्य पृष्ठ')}</Link>
          <ChevronRight size={14} />
          <Link to="/jambudweep" className="hover:text-[#70253B]">{t('Hastinapur Heritage', 'हस्तिनापुर विरासत')}</Link>
          <ChevronRight size={14} />
          <span className="text-[#70253B] font-bold">{titlePrimary}</span>
        </nav>

        <article className="bg-white rounded-[20px] overflow-hidden border border-[#C39A50]/35 shadow-sm">
          <div className="relative aspect-video bg-[#1c1216]">
            <img
              src={item.image}
              alt={lang === 'hi' ? item.image_alt_hi : item.image_alt_en}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#70253B]/90 text-xs font-bold text-[#F5EFE4] mb-2">
                <Compass size={13} className="text-[#C39A50]" />
                <span>
                  {item.category === 'campus'
                    ? t('Jambudweep Campus', 'जम्बूद्वीप परिसर')
                    : t('Hastinapur Pilgrimage Site', 'हस्तिनापुर तीर्थ स्थल')}
                </span>
              </span>
              <h1 className="font-serif text-2xl sm:text-4xl font-bold leading-tight">{titlePrimary}</h1>
              {item.name_hi && (
                <p className="text-[#F5EFE4] text-base sm:text-lg font-medium mt-1">{lang === 'hi' ? item.name_en : item.name_hi}</p>
              )}
            </div>
          </div>

          <div className="p-6 sm:p-10 space-y-6">
            <div className="p-5 rounded-2xl bg-[#F5EFE4]/70 border border-[#C39A50]/30 space-y-3">
              <h2 className="font-serif text-lg font-bold text-[#70253B]">
                Historical &amp; Spiritual Introduction • ऐतिहासिक एवं आध्यात्मिक परिचय
              </h2>
              <p className="text-[#1F1A17] text-base leading-relaxed">{item.full_description || item.description_en}</p>
              {(item.full_description_hi || item.description_hi) && (
                <p className="text-[#3D352E] text-base leading-relaxed pt-2 border-t border-[#C39A50]/20">
                  {item.full_description_hi || item.description_hi}
                </p>
              )}
            </div>

            {item.architectural_significance && (
              <div>
                <h3 className="font-serif text-lg font-bold text-[#70253B] mb-2">
                  {t('Architectural Details', 'वास्तुकला विवरण')}
                </h3>
                <p className="text-[#5C534A] leading-relaxed">{item.architectural_significance}</p>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#F5EFE4]">
              <div className="text-sm text-[#5C534A] flex items-center gap-2">
                <MapPin size={16} className="text-[#70253B]" />
                <span>{item.location}</span>
                {item.image_credit && <span className="text-xs">• {item.image_credit}</span>}
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  to={localizedPath('/virtual-tour')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#70253B] text-white text-sm font-bold hover:bg-[#591c2e] transition"
                >
                  <Compass size={16} />
                  <span>{t('Virtual Tour', 'वर्चुअल दर्शन')}</span>
                </Link>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(item.name_en + ' Hastinapur Uttar Pradesh')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#C39A50] text-[#70253B] text-sm font-bold hover:bg-[#F5EFE4] transition"
                >
                  <MapPin size={16} />
                  <span>{t('Get Location', 'लोकेशन देखें')}</span>
                </a>
              </div>
            </div>
          </div>
        </article>

        {/* Related Heritage Locations */}
        {relatedItems.length > 0 && (
          <section className="mt-12" aria-label="Related Heritage Locations">
            <h2 className="font-serif text-2xl font-bold text-[#70253B] mb-5">
              {t('Related Heritage Locations', 'संबंधित पावन तीर्थ स्थल')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedItems.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/heritage/${rel.slug}`}
                  className="bg-white rounded-[18px] overflow-hidden border border-[#C39A50]/30 shadow-sm hover:shadow-md transition flex flex-col"
                >
                  <img
                    src={rel.image}
                    alt={lang === 'hi' ? rel.image_alt_hi : rel.image_alt_en}
                    loading="lazy"
                    className="w-full aspect-video object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-serif font-bold text-base text-[#1F1A17]">{lang === 'hi' && rel.name_hi ? rel.name_hi : rel.name_en}</h3>
                    <p className="text-xs text-[#70253B] font-semibold mt-0.5">{lang === 'hi' ? rel.name_en : rel.name_hi}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Prev / Next Navigation */}
        <div className="mt-10 flex items-center justify-between gap-4">
          {prevItem ? (
            <Link
              to={`/heritage/${prevItem.slug}`}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white border border-[#C39A50]/40 text-sm font-bold text-[#70253B] hover:bg-[#70253B] hover:text-white transition"
            >
              <ArrowLeft size={16} />
              <span>{lang === 'hi' ? prevItem.name_hi : prevItem.name_en}</span>
            </Link>
          ) : (
            <span />
          )}
          {nextItem && (
            <Link
              to={`/heritage/${nextItem.slug}`}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white border border-[#C39A50]/40 text-sm font-bold text-[#70253B] hover:bg-[#70253B] hover:text-white transition"
            >
              <span>{lang === 'hi' ? nextItem.name_hi : nextItem.name_en}</span>
              <ArrowRight size={16} />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
