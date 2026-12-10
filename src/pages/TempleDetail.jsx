import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, ArrowRight, Compass, MapPin } from 'lucide-react';
import temples26Data from '../data/temples26Data.json';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentMeta } from '../utils/seo';

export default function TempleDetail() {
  const { slug } = useParams();
  const { t, lang } = useLanguage();
  const fallbackIndex = temples26Data.findIndex((item) => item.slug === slug);
  const fallbackTemple = fallbackIndex >= 0 ? temples26Data[fallbackIndex] : temples26Data[0];

  const [apiTemple, setApiTemple] = useState(null);
  const temple = apiTemple && apiTemple.slug === slug ? apiTemple : fallbackTemple;

  useEffect(() => {
    let active = true;
    axios
      .get(`/api/landmarks/${slug}`)
      .then((res) => {
        if (active && res.data && res.data.name) {
          setApiTemple(res.data);
        }
      })
      .catch(() => {
        // Fallback already set
      });
    return () => {
      active = false;
    };
  }, [slug]);

  const currentIdx = temples26Data.findIndex((item) => item.slug === slug);
  const prevTemple = currentIdx > 0 ? temples26Data[currentIdx - 1] : null;
  const nextTemple = currentIdx >= 0 && currentIdx < temples26Data.length - 1 ? temples26Data[currentIdx + 1] : null;

  const titleText = lang === 'hi' && temple.hindi_name ? temple.hindi_name : temple.name;
  const shortText =
    lang === 'hi' && temple.short_description_hi ? temple.short_description_hi : temple.short_description;
  const fullText =
    lang === 'hi' && temple.full_description_hi
      ? temple.full_description_hi
      : temple.full_description || shortText;

  useDocumentMeta({
    title: `${temple.name} | Jambudweep Hastinapur`,
    description: temple.short_description,
    canonicalUrl: `https://jambudweephastinapur.com/temples/${temple.slug}`,
  });

  return (
    <>

      <main className="min-h-screen bg-[#FAF7F2] py-12 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/jambudweep"
            className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-primary-dark mb-6"
          >
            <ArrowLeft size={16} />
            <span>{t('Back to Jambudweep Complex', 'जम्बूद्वीप परिसर पर वापस जाएं')}</span>
          </Link>

          <article className="bg-white rounded-3xl overflow-hidden border border-border shadow-md">
            <div className="relative h-72 sm:h-[420px] bg-gray-900">
              <img
                src={temple.image_url || '/assets/images/jambudweep-sumeru-parvat-sky.webp'}
                alt={temple.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-bold text-amber-200 mb-2">
                  <Compass size={13} />
                  <span>
                    {t('Sacred Mandap', 'पावन मंडप')} {temple.temple_number ? `#${temple.temple_number}` : ''}
                  </span>
                </span>
                <h1 className="font-serif text-3xl sm:text-4xl font-bold leading-tight">{titleText}</h1>
                {temple.hindi_name && lang !== 'hi' && (
                  <p className="text-amber-200 text-base font-medium mt-1">{temple.hindi_name}</p>
                )}
              </div>
            </div>

            <div className="p-6 sm:p-10 space-y-6">
              <div className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#C9973E]/30">
                <h2 className="font-serif text-lg font-bold text-primary mb-2">
                  {t('Overview', 'संक्षिप्त परिचय')}
                </h2>
                <p className="text-text-main text-base leading-relaxed">{fullText}</p>
              </div>

              {temple.architectural_significance && (
                <div>
                  <h3 className="font-serif text-lg font-bold text-text-main mb-2">
                    {t('Architectural & Cosmological Significance', 'वास्तुकला एवं शास्त्रीय महत्व')}
                  </h3>
                  <p className="text-text-muted leading-relaxed">{temple.architectural_significance}</p>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-gray-100">
                <Link
                  to="/virtual-tour"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary text-white text-sm font-bold hover:bg-primary-dark transition"
                >
                  <Compass size={16} />
                  <span>{t('Explore in 360° Virtual Tour', '360° वर्चुअल टूर में देखें')}</span>
                </Link>
                <a
                  href="https://maps.google.com/?q=Jambudweep+Hastinapur+Uttar+Pradesh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-primary/30 text-primary text-sm font-bold hover:bg-primary/5 transition"
                >
                  <MapPin size={16} />
                  <span>{t('Get Location on Google Maps', 'गूगल मैप्स लोकेशन')}</span>
                </a>
              </div>
            </div>
          </article>

          {/* Prev / Next Temple Navigation */}
          <div className="mt-8 flex items-center justify-between gap-4">
            {prevTemple ? (
              <Link
                to={`/temples/${prevTemple.slug}`}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white border border-border text-sm font-bold text-text-main hover:border-primary transition"
              >
                <ArrowLeft size={16} />
                <span>{lang === 'hi' ? prevTemple.hindi_name : prevTemple.name}</span>
              </Link>
            ) : (
              <span />
            )}

            {nextTemple && (
              <Link
                to={`/temples/${nextTemple.slug}`}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white border border-border text-sm font-bold text-text-main hover:border-primary transition"
              >
                <span>{lang === 'hi' ? nextTemple.hindi_name : nextTemple.name}</span>
                <ArrowRight size={16} />
              </Link>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
