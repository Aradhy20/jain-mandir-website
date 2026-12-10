import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { MapPin, Phone, ExternalLink, Compass } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentMeta } from '../utils/seo';
import { useRevealOnScroll } from '../utils/motion';

const fallbackSisterSites = [
  {
    id: 1,
    name: 'Shri Digambar Jain Ayodhya Tirth Kshetra',
    name_hi: 'श्री दिगम्बर जैन अयोध्या तीर्थ क्षेत्र',
    slug: 'ayodhya-tirth',
    location: 'Ayodhya, Uttar Pradesh',
    description: 'Eternal birthplace of five Tirthankaras (Rishabhdev, Ajitnath, Abhinandannath, Sumatinath, Anantnath), developed under the inspiration of Ganini Pramukh Shri Gyanmati Mataji.',
    description_hi: 'पाँच तीर्थंकरों की जन्मभूमि शाश्वत तीर्थ अयोध्या, गणिनी प्रमुख श्री ज्ञानमती माताजी की प्रेरणा से विकसित।',
    image_url: '/assets/images/terahdweep-jinalaya-facade.webp',
    contact_phone: '+91-8005191351',
    map_url: 'https://maps.google.com/?q=Shri+Digambar+Jain+Ayodhya+Tirth',
    website_url: 'https://ayodhyajaintirth.com',
  },
  {
    id: 2,
    name: 'Bhagwan Pushpadantnath Janmabhoomi — Kakandi',
    name_hi: 'भगवान पुष्पदंतनाथ जन्मभूमि — काकंदी',
    slug: 'kakandi-tirth',
    location: 'Kakandi (Deoria), Uttar Pradesh',
    description: 'Sacred birthplace of 9th Tirthankara Bhagwan Pushpadantnath, featuring grand Jinalaya and pilgrim Dharamshala.',
    description_hi: 'नवम तीर्थंकर भगवान पुष्पदंतनाथ की जन्मभूमि काकंदी (देवरिया), भव्य जिनमंदिर एवं यात्री निवास।',
    image_url: '/assets/images/jambudweep-courtyard-gate.webp',
    contact_phone: '+91-9451097770',
    map_url: 'https://maps.google.com/?q=Kakandi+Jain+Temple+Deoria',
  },
  {
    id: 3,
    name: 'Mangi-Tungi Siddha Kshetra (108-ft Statue of Ahimsa)',
    name_hi: 'मांगी-तुंगी सिद्ध क्षेत्र (108 फुट अहिंसा प्रतिमा)',
    slug: 'mangi-tungi',
    location: 'Nashik, Maharashtra',
    description: 'Home to the world’s tallest 108-foot monolithic Bhagwan Rishabhdev statue inspired by Ganini Gyanmati Mataji.',
    description_hi: 'गणिनी ज्ञानमती माताजी की प्रेरणा से निर्मित विश्व की सबसे ऊँची 108 फुट भगवान ऋषभदेव प्रतिमा।',
    image_url: '/assets/images/jambudweep-sumeru-parvat-sky.webp',
    contact_phone: '⚠ Verification Pending',
    map_url: 'https://maps.google.com/?q=Mangi+Tungi+Jain+Temple+Maharashtra',
  },
  {
    id: 4,
    name: 'Prayagraj Tirtha Kshetra (Andhava / Jhusi)',
    name_hi: 'प्रयागराज तीर्थ क्षेत्र',
    slug: 'prayagraj-tirth',
    location: 'Prayagraj, Uttar Pradesh',
    description: 'Sacred Jain pilgrimage centre associated with Bhagwan Rishabhdev at Prayagraj.',
    description_hi: 'प्रयागराज में भगवान ऋषभदेव से जुड़ा पावन जैन तीर्थ क्षेत्र।',
    image_url: '/assets/images/terahdweep-jinalaya-interior.webp',
    contact_phone: '⚠ Verification Pending',
    map_url: 'https://maps.google.com/?q=Digambar+Jain+Temple+Prayagraj',
  },
  {
    id: 5,
    name: 'Shirdi Jain Tirth (Shri Mahavir Digambar Jain Mandir)',
    name_hi: 'शिरडी जैन तीर्थ',
    slug: 'shirdi-tirth',
    location: 'Shirdi, Maharashtra',
    description: 'Devotional Jain temple and yatri nivas serving pilgrims visiting Maharashtra.',
    description_hi: 'महाराष्ट्र में यात्रियों की सेवा हेतु समर्पित पावन जैन मंदिर एवं धर्मशाला।',
    image_url: '/assets/images/jambudweep-sumeru-parvat-wide.webp',
    contact_phone: '⚠ Verification Pending',
    map_url: 'https://maps.google.com/?q=Jain+Temple+Shirdi',
  },
  {
    id: 6,
    name: 'Bhaddalpur Jain Tirth',
    name_hi: 'भद्दलपुर जैन तीर्थ',
    slug: 'bhaddalpur-tirth',
    location: 'Bhaddalpur, Bihar',
    description: 'Birthplace of 10th Tirthankara Bhagwan Sheetalanath, preserved under Pujya Mataji’s guidance.',
    description_hi: 'दशम तीर्थंकर भगवान शीतलनाथ की जन्मभूमि भद्दलपुर पावन तीर्थ।',
    image_url: '/assets/images/jambudweep-courtyard-gate.webp',
    contact_phone: '⚠ Verification Pending',
    map_url: 'https://maps.google.com/?q=Bhaddalpur+Jain+Tirth',
  },
];

export default function SisterSites() {
  const { t, lang } = useLanguage();
  const [sites, setSites] = useState(fallbackSisterSites);
  const gridRef = useRef(null);

  useRevealOnScroll(gridRef, { selector: '.sister-card', y: 20, duration: 0.7, stagger: 0.08 });

  useEffect(() => {
    let active = true;
    axios
      .get('/api/sister-sites')
      .then((res) => {
        if (active && Array.isArray(res.data) && res.data.length > 0) {
          setSites(res.data);
        }
      })
      .catch(() => {
        // Fallback already set
      });
    return () => {
      active = false;
    };
  }, []);

  useDocumentMeta({
    title: 'Sister Tirth Sites | Jambudweep Hastinapur',
    description: 'Explore sister Digambar Jain Tirth Kshetras inspired by Ganini Pramukh Shri Gyanmati Mataji across India.',
    canonicalUrl: 'https://jambudweephastinapur.com/sister-sites',
  });

  return (
    <>

      <main className="min-h-screen bg-[#FAF7F2] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase mb-4">
              <Compass size={14} className="text-secondary" />
              <span>{t('Sacred Network', 'पावन तीर्थ श्रृंखला')}</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-text-main mb-4">
              {t('Sister Tirth Sites', 'सहयोगी पावन तीर्थ क्षेत्र')}
            </h1>
            <p className="text-text-muted text-base sm:text-lg leading-relaxed">
              {t(
                'Explore sacred Jain pilgrimage complexes across India inspired and developed under the blessings of Pujya Ganini Pramukh Shri 105 Gyanmati Mataji.',
                'पूज्य गणिनी प्रमुख श्री 105 ज्ञानमती माताजी की मंगल प्रेरणा से देशभर में विकसित पावन जैन तीर्थ क्षेत्र।'
              )}
            </p>
          </div>

          <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {sites.map((site, idx) => (
              <article
                key={site.id || idx}
                className="sister-card bg-white rounded-3xl overflow-hidden border border-border/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-56 bg-gray-900 overflow-hidden">
                    <img
                      src={site.image_url || '/assets/images/jambudweep-courtyard-gate.webp'}
                      alt={site.name}
                      loading="lazy"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                    {site.location && (
                      <span className="absolute bottom-3 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/65 backdrop-blur-md text-amber-200 text-xs font-bold">
                        <MapPin size={12} />
                        {site.location}
                      </span>
                    )}
                  </div>

                  <div className="p-6">
                    <h2 className="font-serif text-xl font-bold text-text-main mb-2 leading-snug">
                      {lang === 'hi' && site.name_hi ? site.name_hi : site.name}
                    </h2>
                    <p className="text-sm text-text-muted leading-relaxed mb-4">
                      {lang === 'hi' && site.description_hi ? site.description_hi : site.description}
                    </p>
                    {site.contact_phone && (
                      <div className="flex items-center gap-2 text-xs font-semibold text-primary">
                        <Phone size={13} />
                        <span>{site.contact_phone}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-gray-100 flex flex-wrap gap-2">
                  {site.map_url && (
                    <a
                      href={site.map_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-primary text-white text-xs font-bold hover:bg-primary-dark transition"
                    >
                      <MapPin size={14} />
                      <span>{t('Get Location', 'लोकेशन देखें')}</span>
                    </a>
                  )}
                  {site.website_url && (
                    <a
                      href={site.website_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-primary/25 text-primary text-xs font-bold hover:bg-primary/5 transition"
                    >
                      <span>{t('Visit Website', 'वेबसाइट')}</span>
                      <ExternalLink size={13} />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
