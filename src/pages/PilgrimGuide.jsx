import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Clock,
  Home,
  Utensils,
  ShieldCheck,
  HelpCircle,
  ChevronDown,
  Phone,
  Bus,
  Train,
  Plane,
  Compass,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useDocumentMeta } from '../utils/seo';
import { useLanguage } from '../context/LanguageContext';

const fallbackFaqs = [
  {
    id: 1,
    question: 'What are the temple opening and Darshan hours?',
    answer: 'Morning Darshan is from 05:30 AM to 12:00 PM. Evening Darshan is from 02:00 PM to 06:00 PM. Timings remain standard throughout the year with minor variations during major festivals such as Mahavir Jayanti, Akshaya Tritiya, and Diwali.',
    category: 'Darshan',
  },
  {
    id: 2,
    question: 'How can I reach Jambudweep Hastinapur from Delhi or Meerut?',
    answer: 'Hastinapur is approximately 110 km northeast of Delhi and 37 km from Meerut City. From Delhi, one can drive via Delhi-Meerut Expressway (NE-3) to Meerut, then proceed on Meerut-Pauri National Highway / Mawana-Hastinapur road. Frequent state roadways buses and private taxis operate directly between Meerut and Hastinapur.',
    category: 'Travel',
  },
  {
    id: 3,
    question: 'Are accommodation and Dharamshala facilities available for pilgrims?',
    answer: 'Yes, the Sansthan manages multiple clean, well-maintained Dharamshalas and guest houses (both AC and Non-AC rooms) equipped with modern attached bathrooms for visiting families, yatris, and spiritual groups. Advance booking is recommended during major festival periods.',
    category: 'Accommodation',
  },
  {
    id: 4,
    question: 'Is pure Jain Bhojanalaya (dining facility) available on site?',
    answer: 'Yes, a consecrated, hygienic Jain Bhojanalaya operates within the premises serving pure, freshly prepared Satvik meals according to strict Digambar Jain dietary guidelines. Meals are served during daylight hours before sunset and strictly avoid root vegetables, onions, and garlic.',
    category: 'Facilities',
  },
  {
    id: 5,
    question: 'What attire and guidelines are expected from visitors?',
    answer: 'Visitors are requested to maintain traditional decorum and modesty. Leather items, smoking, tobacco, non-vegetarian food, and outside footwear are strictly prohibited inside temple precincts. Devotees are encouraged to wear clean, modest clothing (preferably white or traditional Indian attire) suitable for a holy tirth.',
    category: 'Guidelines',
  },
  {
    id: 6,
    question: 'Can special Pujas, Abhishek, and Vidhans be booked in advance?',
    answer: 'Yes, devotees wishing to perform Jinendra Abhishek, Shanti Dhara, or sponsor a Vidhan may contact the Sansthan administrative office (+91-9520554138, +91-9520554164, +91-9520554171, +91-9520554172) in advance to coordinate scheduling and puja samagri.',
    category: 'Puja',
  },
];

export default function PilgrimGuide() {
  const { t, lang, localizedPath } = useLanguage();
  useDocumentMeta({
    title: t(
      'Pilgrim & Visitor Guide — Shri Digambar Jain Atishaya Kshetra, Jambudweep Hastinapur',
      'हस्तिनापुर यात्रा मार्गदर्शिका — दर्शन समय, आवास एवं मार्ग'
    ),
    description: t(
      'Comprehensive visitor guide for pilgrims to Jambudweep Hastinapur: temple Darshan timings, how to reach from Delhi/Meerut, Dharamshala accommodation, pure Jain Bhojanalaya rules, and visitor FAQs.',
      'जम्बूद्वीप हस्तिनापुर की यात्रा मार्गदर्शिका: दर्शन समय, दिल्ली/मेरठ से मार्ग, धर्मशाला आवास, सात्विक जैन भोजनालय एवं सामान्य प्रश्न।'
    ),
    canonicalUrl: lang === 'hi'
      ? 'https://jambudweephastinapur.com/hi/hastinapur-yatra'
      : 'https://jambudweephastinapur.com/en/plan-your-visit',
    ogImage: 'https://jambudweephastinapur.com/use-assets/11.jpg',
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://jambudweephastinapur.com/' },
            { '@type': 'ListItem', position: 2, name: 'Pilgrim Guide', item: 'https://jambudweephastinapur.com/pilgrim-guide' },
          ],
        },
        {
          '@type': 'PlaceOfWorship',
          name: 'Shri Digambar Jain Atishaya Kshetra, Jambudweep',
          url: 'https://jambudweephastinapur.com/pilgrim-guide',
          telephone: '+91-9520554138',
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Jambudweep, Post Hastinapur',
            addressLocality: 'Hastinapur, Meerut',
            addressRegion: 'Uttar Pradesh',
            postalCode: '250404',
            addressCountry: 'IN',
          },
          openingHoursSpecification: [
            {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
              opens: '05:30',
              closes: '12:00',
            },
            {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
              opens: '14:00',
              closes: '18:00',
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: fallbackFaqs.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: f.answer,
            },
          })),
        },
      ],
    },
  });

  const [faqs, setFaqs] = useState(fallbackFaqs);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const fetchFaqs = async () => {
      try {
        const res = await axios.get('/api/faqs');
        if (Array.isArray(res.data) && res.data.length > 0) {
          setFaqs(res.data);
        }
      } catch (e) {
        // Fallback initialized
      }
    };
    fetchFaqs();
  }, []);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="pt-28 pb-24 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">

        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-text-muted flex items-center gap-2">
          <Link to={localizedPath('/')} className="hover:text-primary">{t('Home', 'मुख्य पृष्ठ')}</Link>
          <span>/</span>
          <span className="text-primary font-semibold">{t('Pilgrim Guide', 'यात्री मार्गदर्शिका')}</span>
        </nav>

        {/* Hero Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase">
            <Compass size={14} className="text-secondary" />
            <span>{t('Official Yatri & Pilgrim Guide', 'आधिकारिक यात्री एवं तीर्थ मार्गदर्शिका')}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-text-main leading-tight">
            {t(
              'Pilgrim’s Complete Guide to Jambudweep Hastinapur',
              'जम्बूद्वीप हस्तिनापुर की संपूर्ण यात्रा मार्गदर्शिका'
            )}
          </h1>
          <p className="text-text-muted text-base sm:text-lg leading-relaxed">
            {t(
              'Essential information on Darshan timings, transport routes, Dharamshala accommodation, pure Jain dining, and sacred conduct for a peaceful, fulfilling pilgrimage.',
              'जम्बूद्वीप हस्तिनापुर की अपनी आध्यात्मिक यात्रा की योजना बनाएँ — दर्शन समय, आवास व्यवस्था, यात्रा मार्ग, भोजन व्यवस्था और आसपास के जैन मंदिरों की जानकारी।'
            )}
          </p>
        </div>

        {/* 3-Column Core Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1: Darshan Timings */}
          <div className="bg-surface rounded-3xl p-8 border border-border shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 border border-primary/20">
                <Clock size={24} className="text-secondary" />
              </div>
              <h2 className="font-serif font-bold text-2xl text-text-main mb-4">
                {t('Darshan Timings', 'दर्शन समय')}
              </h2>
              <ul className="space-y-3.5 text-sm">
                <li className="flex justify-between items-center p-3 rounded-xl bg-white border border-border/60">
                  <span className="text-text-muted font-medium">{t('Morning Darshan', 'प्रातः दर्शन')}</span>
                  <span className="font-bold text-text-main">05:30 AM – 12:00 PM</span>
                </li>
                <li className="flex justify-between items-center p-3 rounded-xl bg-white border border-border/60">
                  <span className="text-text-muted font-medium">{t('Evening Darshan', 'सायंकालीन दर्शन')}</span>
                  <span className="font-bold text-text-main">02:00 PM – 06:00 PM</span>
                </li>
                <li className="flex justify-between items-center p-3 rounded-xl bg-white border border-border/60">
                  <span className="text-text-muted font-medium">{t('Aarti & Bhakti', 'आरती एवं भक्ति')}</span>
                  <span className="font-bold text-primary">{t('06:30 PM (Daily)', 'सायं ६:३० बजे (प्रतिदिन)')}</span>
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-border/60 text-xs text-text-muted">
              {t('Timings remain steady throughout the year; minor extensions occur on major festival parvas.', 'दर्शन समय वर्ष भर नियमित रहता है; प्रमुख पर्वों पर विशेष विस्तार संभव है।')}
            </div>
          </div>

          {/* Card 2: How to Reach */}
          <div className="bg-surface rounded-3xl p-8 border border-border shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 border border-primary/20">
                <MapPin size={24} className="text-secondary" />
              </div>
              <h2 className="font-serif font-bold text-2xl text-text-main mb-4">
                {t('How to Reach', 'यहाँ कैसे पहुँचें')}
              </h2>
              <ul className="space-y-3 text-xs sm:text-sm text-text-muted">
                <li className="flex items-start gap-3">
                  <Bus size={18} className="text-primary shrink-0 mt-0.5" />
                  <span><strong>{t('By Road:', 'सड़क मार्ग:')}</strong> {t('110 km from Delhi via Delhi-Meerut Expressway (NE-3). 37 km from Meerut via Mawana Road.', 'दिल्ली से दिल्ली-मेरठ एक्सप्रेसवे द्वारा ११० किमी तथा मेरठ से मवाना रोड द्वारा ३७ किमी।')}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Train size={18} className="text-primary shrink-0 mt-0.5" />
                  <span><strong>{t('By Rail:', 'रेल मार्ग:')}</strong> {t('Nearest major station is Meerut City (MTC, ~40 km). Direct trains from New Delhi, Mumbai, and Kolkata.', 'निकटतम प्रमुख रेलवे स्टेशन मेरठ सिटी (MTC, ~४० किमी) है।')}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Plane size={18} className="text-primary shrink-0 mt-0.5" />
                  <span><strong>{t('By Air:', 'वायु मार्ग:')}</strong> {t('Indira Gandhi International Airport, New Delhi (~135 km) or Hindon Airport, Ghaziabad (~95 km).', 'इंदिरा गांधी अंतर्राष्ट्रीय हवाई अड्डा, दिल्ली (~१३५ किमी) या हिंडन एयरपोर्ट (~९५ किमी)।')}</span>
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-border/60 flex items-center justify-between">
              <span className="text-xs text-text-muted">{t('Direct Meerut–Hastinapur buses', 'मेरठ से हस्तिनापुर सीधी बस सेवा')}</span>
              <a
                href="https://maps.google.com/?q=Jambudweep+Hastinapur"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
              >
                {t('Open Maps', 'मैप खोलें')} <ExternalLink size={12} />
              </a>
            </div>
          </div>

          {/* Card 3: Accommodation & Dining */}
          <div className="bg-surface rounded-3xl p-8 border border-border shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 border border-primary/20">
                <Home size={24} className="text-secondary" />
              </div>
              <h2 className="font-serif font-bold text-2xl text-text-main mb-4">
                {t('Stay & Satvik Dining', 'आवास एवं सात्विक भोजनालय')}
              </h2>
              <ul className="space-y-3 text-xs sm:text-sm text-text-muted">
                <li className="flex items-start gap-3">
                  <Home size={18} className="text-primary shrink-0 mt-0.5" />
                  <span><strong>{t('Dharamshalas:', 'धर्मशालाएँ:')}</strong> {t('Clean AC and Non-AC guest rooms with attached washrooms managed on site.', 'परिसर में स्वच्छ एसी एवं नॉन-एसी यात्री कक्ष उपलब्ध हैं।')}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Utensils size={18} className="text-primary shrink-0 mt-0.5" />
                  <span><strong>{t('Jain Bhojanalaya:', 'जैन भोजनालय:')}</strong> {t('Consecrated, pure Satvik meals prepared before sunset without root vegetables.', 'सूर्यास्त से पूर्व जैन मर्यादा के अनुसार शुद्ध सात्विक भोजन।')}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone size={18} className="text-primary shrink-0 mt-0.5" />
                  <span><strong>{t('Enquiries:', 'संपर्क:')}</strong> +91-9520554138, +91-9520554164, +91-9520554171, +91-9520554172 / 01233-280184</span>
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-border/60 flex items-center justify-between">
              <span className="text-xs text-text-muted">{t('Prior booking advised for Parvas', 'पर्वों पर पूर्व सूचना अपेक्षित')}</span>
              <Link to={localizedPath('/contact')} className="text-xs font-bold text-primary hover:underline">
                {t('Contact Office →', 'कार्यालय संपर्क →')}
              </Link>
            </div>
          </div>

        </div>

        {/* Detailed Travel Connectivity & Driving Directions */}
        <section className="bg-white rounded-3xl p-8 md:p-12 border border-gray-100 shadow-sm space-y-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-primary">{t('Travel Logistics', 'यात्रा मार्ग विवरण')}</span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-text-main mt-1">
              {t('Detailed Driving & Transit Routes', 'सड़क, रेल एवं वायु मार्ग निर्देश')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-surface border border-border/60 space-y-3">
              <div className="flex items-center gap-2 text-primary font-bold text-base">
                <Bus size={20} />
                <h3>{t('From Delhi & NCR (110 km)', 'दिल्ली एवं एनसीआर से (११० किमी)')}</h3>
              </div>
              <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                {t(
                  'Take the Delhi-Meerut Expressway (NE-3) directly from Akshardham / Sarai Kale Khan to Meerut Bypass (~50 mins). From Meerut, take the Mawana Road (State Highway 119) through Mawana town directly into Hastinapur (~45 mins). Total drive: approx. 2 to 2.5 hours.',
                  'दिल्ली-मेरठ एक्सप्रेसवे (NE-3) द्वारा मेरठ बाईपास होते हुए मवाना रोड (SH-119) से हस्तिनापुर पहुँचा जा सकता है। कुल यात्रा समय लगभग २ से २.५ घंटे।'
                )}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-surface border border-border/60 space-y-3">
              <div className="flex items-center gap-2 text-primary font-bold text-base">
                <Train size={20} />
                <h3>{t('By Train to Meerut City (MTC)', 'मेरठ सिटी रेलवे स्टेशन (MTC)')}</h3>
              </div>
              <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                {t(
                  'Board any mainline express train to Meerut City (MTC) or Meerut Cantt (MUT). From the station, local autorickshaws and app cabs are available to Bhainsali Bus Stand (Meerut), where buses to Hastinapur depart every 15–20 minutes. Taxis can also be hired directly to Jambudweep (~40 km).',
                  'मेरठ सिटी (MTC) या मेरठ कैंट (MUT) स्टेशन उतरकर भैंसाली बस अड्डे से हस्तिनापुर के लिए हर १५-२० मिनट में बसें व सीधे टैक्सी (~४० किमी) उपलब्ध हैं।'
                )}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-surface border border-border/60 space-y-3">
              <div className="flex items-center gap-2 text-primary font-bold text-base">
                <Plane size={20} />
                <h3>{t('From Airports (IGI & Hindon)', 'निकटतम हवाई अड्डे (दिल्ली व हिंडन)')}</h3>
              </div>
              <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                {t(
                  'From IGI Airport (DEL), take the Delhi Airport Express / Metro or hire a pre-paid taxi via Eastern Peripheral Expressway / NE-3 directly to Hastinapur (approx. 3 hours). From Hindon Civil Enclave (HDN), distance is ~95 km via Expressway.',
                  'इंदिरा गांधी अंतर्राष्ट्रीय हवाई अड्डा, दिल्ली (DEL) से एक्सप्रेसवे द्वारा लगभग ३ घंटे तथा हिंडन एयरपोर्ट (HDN) से लगभग ९५ किमी की दूरी है।'
                )}
              </p>
            </div>
          </div>
        </section>

        {/* Sacred Conduct & Yatri Guidelines */}
        <section className="bg-primary-dark text-white rounded-3xl p-8 md:p-12 space-y-6">
          <div className="inline-flex items-center gap-2 text-secondary text-xs font-bold uppercase tracking-widest">
            <ShieldCheck size={16} />
            <span>{t('Sacred Conduct & Temple Decorum', 'तीर्थ मर्यादा एवं नियम')}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold">
            {t('Guidelines for All Pilgrims & Visitors', 'सभी श्रद्धालुओं एवं यात्रियों हेतु दिशानिर्देश')}
          </h2>
          <p className="text-white/80 leading-relaxed text-sm sm:text-base max-w-4xl">
            {t(
              'Shri Digambar Jain Atishaya Kshetra Jambudweep is a venerated pilgrimage center dedicated to profound spiritual austerity and Jinendra devotion. All visitors are warmly requested to honor the sanctity of the tirth:',
              'श्री दिगम्बर जैन अतिशय क्षेत्र जम्बूद्वीप साधना एवं जिनेंद्र भक्ति का परम पावन केंद्र है। सभी आगंतुकों से तीर्थ की पवित्र मर्यादा बनाए रखने का विनम्र अनुरोध है:'
            )}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-white/10 border border-white/15 space-y-2">
              <CheckCircle2 size={20} className="text-secondary" />
              <h3 className="font-bold text-sm">{t('Modest Traditional Dress', 'शालीन एवं पारंपरिक वेशभूषा')}</h3>
              <p className="text-xs text-white/70">{t('Clean, dignified attire covering shoulders and knees; white attire is customary for Jinendra puja and abhishek.', 'स्वच्छ एवं मर्यादित वस्त्र धारण करें; अभिषेक व पूजन हेतु श्वेत वस्त्र अपेक्षित हैं।')}</p>
            </div>
            <div className="p-4 rounded-2xl bg-white/10 border border-white/15 space-y-2">
              <CheckCircle2 size={20} className="text-secondary" />
              <h3 className="font-bold text-sm">{t('Strict Ahimsa Protocols', 'अहिंसा एवं पवित्रता के नियम')}</h3>
              <p className="text-xs text-white/70">{t('Leather shoes, belts, purses, tobacco, paan, alcohol, and non-vegetarian food are strictly prohibited on the entire premises.', 'परिसर में चमड़े की वस्तुएँ, जूते-चप्पल, तंबाकू एवं मांसाहार पूर्णतः वर्जित हैं।')}</p>
            </div>
            <div className="p-4 rounded-2xl bg-white/10 border border-white/15 space-y-2">
              <CheckCircle2 size={20} className="text-secondary" />
              <h3 className="font-bold text-sm">{t('Satvik Bhojan Timing', 'सात्विक भोजन समय')}</h3>
              <p className="text-xs text-white/70">{t('Bhojanalaya operates in accordance with Jain principles; meals are concluded before sunset and contain no root vegetables.', 'भोजनालय जैन सिद्धांतों के अनुसार सूर्यास्त से पूर्व संचालित होता है।')}</p>
            </div>
            <div className="p-4 rounded-2xl bg-white/10 border border-white/15 space-y-2">
              <CheckCircle2 size={20} className="text-secondary" />
              <h3 className="font-bold text-sm">{t('Digital Peace & Decorum', 'शांति एवं अनुशासन')}</h3>
              <p className="text-xs text-white/70">{t("Maintain silence and keep mobile phones on silent mode within inner sanctums and during Pujya Mataji's pravachan.", 'गर्भगृह एवं प्रवचन सभा में शांति बनाए रखें और मोबाइल साइलेंट रखें।')}</p>
            </div>
          </div>
        </section>

        {/* FAQs Accordion */}
        <section className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/15 text-primary text-xs font-bold uppercase tracking-wider">
              <HelpCircle size={14} />
              <span>{t('Frequently Asked Questions', 'अक्सर पूछे जाने वाले प्रश्न')}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-text-main">
              {t('Everything You Need to Know', 'यात्रा संबंधी प्रमुख प्रश्न एवं उत्तर')}
            </h2>
            <p className="text-sm text-text-muted">
              {t('Answers to common queries about visiting, staying, and participating in rituals at Jambudweep Hastinapur.', 'जम्बूद्वीप हस्तिनापुर दर्शन, आवास और पूजन से जुड़े सामान्य प्रश्नों के उत्तर।')}
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq, idx) => (
              <div
                key={faq.id || idx}
                className="bg-white rounded-2xl border border-border/70 overflow-hidden shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full px-6 py-4.5 text-left flex justify-between items-center gap-4 hover:bg-stone-50 transition-colors"
                  aria-expanded={openFaq === idx}
                >
                  <span className="font-serif font-semibold text-text-main text-base sm:text-lg">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={20}
                    className={`text-primary shrink-0 transition-transform duration-200 ${
                      openFaq === idx ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {openFaq === idx && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="px-6 pb-5 text-sm text-text-muted leading-relaxed border-t border-border/40 pt-3"
                    >
                      {faq.answer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </section>

        {/* Call to Action: Plan Visit & Contact */}
        <section className="bg-surface rounded-3xl p-8 md:p-12 border border-primary/20 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-2xl font-serif font-bold text-text-main">
              {t('Need Assistance Planning Your Yatra?', 'यात्रा की योजना में सहायता चाहिए?')}
            </h2>
            <p className="text-sm text-text-muted leading-relaxed">
              {t(
                'Our administrative reception is open daily to help yatris with room reservations, special abhishek timings, and large group visits.',
                'हमारा प्रशासनिक स्वागत कार्यालय आवास, विशेष अभिषेक एवं सामूहिक यात्रा सहायता के लिए प्रतिदिन खुला रहता है।'
              )}
            </p>
          </div>
          <div className="flex flex-wrap gap-4 shrink-0">
            <Link
              to={localizedPath('/contact')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-white font-bold text-sm hover:bg-primary-dark transition-colors shadow-sm"
            >
              <Phone size={16} /> {t('Contact Reception', 'कार्यालय संपर्क')}
            </Link>
            <Link
              to={localizedPath('/virtual-tour')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-border text-text-main font-semibold text-sm hover:border-primary transition-colors"
            >
              <Compass size={16} /> {t('Virtual Tour', 'वर्चुअल दर्शन')}
            </Link>
          </div>
        </section>

      </div>
    </div>
  );
}
