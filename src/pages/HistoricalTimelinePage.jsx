import React from 'react';
import HistoricalTimeline from '../components/Home/HistoricalTimeline';
import { useDocumentMeta } from '../utils/seo';
import { useLanguage } from '../context/LanguageContext';

export default function HistoricalTimelinePage() {
  const { t, lang } = useLanguage();
  useDocumentMeta({
    title: t(
      'History and Spiritual Significance of Hastinapur & Jambudweep',
      'हस्तिनापुर का इतिहास एवं जम्बूद्वीप का ऐतिहासिक विकास'
    ),
    description: t(
      'Chronological timeline of Shri Digambar Jain Atishaya Kshetra Jambudweep and Hastinapur, birthplace of Bhagwan Shantinath, Kunthunath, and Aranath.',
      'सोलहवें तीर्थंकर भगवान शांतिनाथ, कुंथुनाथ एवं अरनाथ की जन्मभूमि हस्तिनापुर तथा जम्बूद्वीप की ऐतिहासिक एवं आध्यात्मिक विकास यात्रा।'
    ),
    canonicalUrl: lang === 'hi'
      ? 'https://jambudweephastinapur.com/hi/hastinapur-ka-itihas'
      : 'https://jambudweephastinapur.com/en/history-of-hastinapur',
    ogImage: 'https://jambudweephastinapur.com/jambudweep/gyanmati_mataji.png',
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://jambudweephastinapur.com/' },
            { '@type': 'ListItem', position: 2, name: 'History', item: 'https://jambudweephastinapur.com/history' },
          ],
        },
        {
          '@type': 'Article',
          headline: 'The Historical Journey of Jambudweep Hastinapur (1965–Present)',
          url: 'https://jambudweephastinapur.com/history',
          image: 'https://jambudweephastinapur.com/jambudweep/gyanmati_mataji.png',
          publisher: {
            '@type': 'Organization',
            name: 'Digambar Jain Trilok Shodh Sansthan',
          },
        },
      ],
    },
  });

  return (
    <div className="bg-background min-h-screen pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold tracking-[0.25em] text-secondary uppercase block">
            Institutional Legacy • हस्तिनापुर जम्बूद्वीप का ऐतिहासिक विकास
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-text-main leading-tight">
            {t('History & Spiritual Significance of Hastinapur', 'हस्तिनापुर का इतिहास एवं जैन धर्म में आध्यात्मिक महत्व')}
          </h1>
          <p className="text-text-muted text-base sm:text-lg leading-relaxed font-light">
            {t(
              'Hastinapur is revered as the birthplace of Bhagwan Shantinath, Bhagwan Kunthunath, and Bhagwan Aranath, as well as the site of Bhagwan Rishabhdev’s first Aahar tradition.',
              'हस्तिनापुर भगवान शांतिनाथ, भगवान कुंथुनाथ और भगवान अरनाथ की जन्मभूमि तथा भगवान ऋषभदेव के प्रथम इक्षुरस आहार की पावन भूमि है।'
            )}
          </p>
          <p className="text-text-muted text-sm md:text-base leading-relaxed bg-white/80 p-5 rounded-2xl border border-gray-100 text-left">
            <strong>ऐतिहासिक पृष्ठभूमि:</strong> १९६५ में श्रवणबेलगोला में पूज्य ज्ञानमती माताजी की ध्यान-प्रेरणा से प्रारंभ होकर १९७२ में दिगम्बर जैन त्रिलोक शोध संस्थान की स्थापना, १९७४ में हस्तिनापुर भूमि क्रय, १९७५ में प्रथम महावीर जिनालय, १९७९ में १०१ फुट सुमेरु पर्वत, १९८२–१९८५ की ज्ञानज्योति रथ यात्रा एवं जिनबिम्ब प्रतिष्ठापना महोत्सव, तथा २००७ में तेरहद्वीप जिनालय प्रतिष्ठा तक की प्रामाणिक विकास यात्रा यहाँ संकलित है।
          </p>
        </div>
      </div>

      <HistoricalTimeline />
    </div>
  );
}
