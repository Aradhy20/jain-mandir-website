import React from 'react';
import HistoricalTimeline from '../components/Home/HistoricalTimeline';
import { useDocumentMeta } from '../utils/seo';

export default function HistoricalTimelinePage() {
  useDocumentMeta({
    title: 'Historical Milestones of Jambudweep (1974–Present) — Hastinapur',
    description: 'Chronological timeline of Shri Digambar Jain Atishaya Kshetra Jambudweep from Ganini Gyanmati Mataji’s 1974 vow to Mount Sumeru, Kamal Mandir, and global milestones.',
    canonicalUrl: 'https://jambudweephastinapur.com/history',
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
            The Historical Journey of Jambudweep
          </h1>
          <p className="text-text-muted text-base sm:text-lg leading-relaxed font-light">
            Chronological documentation of spiritual vision, monumental architectural construction, and global research accomplishments from 1965 to the modern era.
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
