import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Compass, ArrowLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function NotFound() {
  const { t, localizedPath } = useLanguage();

  return (
    <section className="min-h-[70vh] flex items-center justify-center bg-[#FAF7F2] px-4 py-20">
      <div className="max-w-xl w-full bg-white rounded-3xl border border-[#C39A50]/30 shadow-xl p-8 sm:p-12 text-center">
        <span className="inline-block px-3.5 py-1 rounded-full bg-[#70253B]/10 text-[#70253B] text-xs font-bold tracking-widest uppercase mb-4">
          {t('404 — Page Not Found', '४०४ — पृष्ठ उपलब्ध नहीं है')}
        </span>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#1C1917] mb-4">
          {t('This Sacred Path Could Not Be Found', 'यह पृष्ठ उपलब्ध नहीं हो सका')}
        </h1>
        <p className="text-sm sm:text-base text-[#57534E] leading-relaxed mb-8">
          {t(
            'The page you are looking for may have moved or does not exist. Return to the Jambudweep Hastinapur homepage or explore the Pilgrim Guide.',
            'आप जिस पृष्ठ की खोज कर रहे हैं वह उपलब्ध नहीं है। कृपया मुख्य पृष्ठ पर लौटें या यात्री मार्गदर्शिका देखें।'
          )}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            to={localizedPath('/')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#70253B] text-white text-sm font-semibold hover:bg-[#5A1C2F] transition shadow"
          >
            <Home size={16} />
            <span>{t('Return Home', 'मुख्य पृष्ठ पर जाएँ')}</span>
          </Link>
          <Link
            to={localizedPath('/pilgrim-guide')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#C39A50] text-[#70253B] text-sm font-semibold hover:bg-[#F5EFE4] transition"
          >
            <Compass size={16} />
            <span>{t('Pilgrim Guide', 'यात्री मार्गदर्शिका')}</span>
          </Link>
        </div>
        <div className="mt-6 pt-5 border-t border-gray-100">
          <button
            type="button"
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#70253B] hover:underline"
          >
            <ArrowLeft size={13} />
            <span>{t('Go Back', 'पिछले पृष्ठ पर जाएँ')}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
