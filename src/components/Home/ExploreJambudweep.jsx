import React from 'react';
import { Compass, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

const campusHighlights = [
  {
    name: 'Mount Sumeru (Sumeru Parvat)',
    hindi_name: 'सुमेरु पर्वत',
    slug: 'sumeru-parvat',
    short_description: 'The 101-foot central cosmic axis of Jambudweep, replicating the golden mountain at the heart of the universe.',
    image_url: '/assets/images/heritage/sumeru-parvat-hastinapur.webp',
  },
  {
    name: 'Kamal Mandir (Lotus Temple)',
    hindi_name: 'कमल मंदिर',
    slug: 'kamal-mandir',
    short_description: 'A serene temple built in the form of a blooming white lotus rising gracefully above clear waters.',
    image_url: '/assets/images/heritage/kamal-mandir-hastinapur.webp',
  },
  {
    name: 'Dhyan Mandir (Meditation Center)',
    hindi_name: 'ध्यान मंदिर',
    slug: 'dhyan-mandir',
    short_description: 'A tranquil sanctuary dedicated to deep self-reflection, contemplation, and scriptural study.',
    image_url: '/use-assets/dhyan_mandir.jpg',
  },
  {
    name: 'Nauka Vihar & Lavana Ocean Channel',
    hindi_name: 'नौका विहार',
    slug: 'nauka-vihar',
    short_description: 'A circular canal representing the Lavana Samudra enclosing Jambudweep, offering peaceful boat rides.',
    image_url: '/use-assets/nauka_vihar_clean.png',
  },
];

export default function ExploreJambudweep() {
  const { t, lang } = useLanguage();

  return (
    <section className="py-24 bg-background relative overflow-hidden" aria-label="Explore Jambudweep">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase mb-4">
              <Compass size={14} className="text-secondary" />
              <span>{t('Architectural Heritage', 'स्थापत्य विरासत')}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-text-main mb-4 leading-tight">
              {t('Explore the Sacred Jambudweep Complex', 'पावन जम्बूद्वीप परिसर के दर्शन करें')}
            </h2>
            <p className="text-text-muted text-base sm:text-lg leading-relaxed">
              {t(
                'Step into a living three-dimensional manifestation of Jain cosmology, bringing ancient scriptures into physical reality.',
                'प्राचीन जैन शास्त्रों पर आधारित त्रिआयामी जम्बूद्वीप रचना का प्रत्यक्ष अनुभव करें।'
              )}
            </p>
          </div>

          <Link
            to="/virtual-tour"
            className="inline-flex items-center gap-2 text-primary hover:text-primary-dark font-semibold text-base transition-colors group shrink-0"
          >
            <span>{t('Virtual Campus Tour', 'वर्चुअल परिसर दर्शन')}</span>
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {campusHighlights.map((item) => (
            <div
              key={item.slug}
              className="bg-surface rounded-3xl overflow-hidden border border-border/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-56 overflow-hidden bg-gray-900">
                  <img
                    src={item.image_url}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                  <span className="absolute bottom-3 left-4 text-xs font-bold text-secondary bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-secondary/30">
                    {item.hindi_name}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-serif font-bold text-xl text-text-main mb-2 group-hover:text-primary transition-colors leading-snug">
                    {lang === 'hi' ? item.hindi_name : item.name}
                  </h3>
                  <p className="text-text-muted text-xs sm:text-sm leading-relaxed">
                    {item.short_description}
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6 pt-2">
                <Link
                  to={`/heritage/${item.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                >
                  <span>{t('View Details', 'विवरण देखें')}</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
