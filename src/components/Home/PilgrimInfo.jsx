import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Clock, Home, Utensils, ShieldCheck, HelpCircle, ChevronDown, Phone, Bus, Train, Plane } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useLanguage } from '../../context/LanguageContext';

const fallbackFaqs = [
  {
    id: 1,
    question: 'What are the temple opening and Darshan hours?',
    questionHi: 'मंदिर खुलने एवं दर्शन का समय क्या है?',
    answer: 'Morning Darshan is from 05:30 AM to 12:00 PM. Evening Darshan is from 02:00 PM to 06:00 PM.',
    answerHi: 'प्रातः दर्शन का समय सुबह ५:३० से दोपहर १२:०० बजे तक तथा सायं दर्शन का समय दोपहर २:०० से शाम ६:०० बजे तक है।',
    category: 'Darshan',
  },
  {
    id: 2,
    question: 'How can I reach Jambudweep Hastinapur from Delhi or Meerut?',
    questionHi: 'दिल्ली या मेरठ से जम्बूद्वीप हस्तिनापुर कैसे पहुँचें?',
    answer: 'Hastinapur is approximately 110 km northeast of Delhi and 37 km from Meerut City. From Delhi, one can drive via Delhi-Meerut Expressway to Meerut, then take the Mawana-Hastinapur road. Frequent state buses and private taxis operate directly between Meerut and Hastinapur.',
    answerHi: 'हस्तिनापुर दिल्ली से लगभग ११० किमी उत्तर-पूर्व और मेरठ शहर से ३७ किमी दूर है। दिल्ली से दिल्ली-मेरठ एक्सप्रेसवे द्वारा मेरठ पहुँचकर मवाना-हस्तिनापुर मार्ग से आया जा सकता है। मेरठ से नियमित बसें एवं टैक्सियाँ उपलब्ध हैं।',
    category: 'Travel',
  },
  {
    id: 3,
    question: 'Are accommodation and Dharamshala facilities available for pilgrims?',
    questionHi: 'क्या यात्रियों के लिए धर्मशाला एवं आवास की सुविधा उपलब्ध है?',
    answer: 'Yes, the Kshetra manages clean, well-maintained Dharamshalas and guest rooms (both AC and Non-AC) equipped with modern sanitation for visiting families, yatris, and spiritual seekers.',
    answerHi: 'हाँ, तीर्थ क्षेत्र परिसर में परिवारों एवं श्रद्धालुओं के लिए स्वच्छ एवं सुसज्जित एसी व नॉन-एसी धर्मशाला कक्ष उपलब्ध हैं।',
    category: 'Accommodation',
  },
  {
    id: 4,
    question: 'Is pure Jain Bhojanalaya (dining facility) available on site?',
    questionHi: 'क्या परिसर में शुद्ध जैन भोजनालय की व्यवस्था है?',
    answer: 'Yes, a consecrated, hygienic Jain Bhojanalaya operates within the premises serving pure, freshly prepared Satvik meals according to strict Jain dietary guidelines during morning and afternoon hours before sunset.',
    answerHi: 'हाँ, परिसर में शुद्ध एवं सात्विक जैन भोजनालय संचालित है, जहाँ सूर्यास्त से पूर्व जैन मर्यादा के अनुसार ताजा शुद्ध भोजन उपलब्ध रहता है।',
    category: 'Facilities',
  },
  {
    id: 5,
    question: 'What attire and guidelines are expected from visitors?',
    questionHi: 'तीर्थ दर्शन के लिए वेशभूषा एवं मर्यादा के क्या नियम हैं?',
    answer: 'Visitors are requested to maintain traditional decorum and modesty. Leather items, smoking, tobacco, non-vegetarian articles, and footwear are strictly prohibited inside temple precincts. Devotees are encouraged to wear clean, modest clothing suitable for a holy tirth.',
    answerHi: 'श्रद्धालुओं से मर्यादित एवं शालीन भारतीय वेशभूषा धारण करने का अनुरोध है। मंदिर परिसर के भीतर चमड़े की वस्तुएँ, जूते-चप्पल, तंबाकू एवं मांसाहार पूर्णतः वर्जित हैं।',
    category: 'Guidelines',
  },
];

export default function PilgrimInfo() {
  const { t, isHindi, localizedPath } = useLanguage();
  const [faqs, setFaqs] = useState(fallbackFaqs);
  const [openFaq, setOpenFaq] = useState(null);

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
    <section className="py-24 bg-background relative overflow-hidden" aria-label="Pilgrim Information">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase mb-4">
            <MapPin size={14} className="text-secondary" />
            <span>{t('Yatri & Pilgrim Guidance', 'यात्री एवं तीर्थ मार्गदर्शन')}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-text-main mb-6 leading-tight">
            {t('Plan Your Pilgrimage to Jambudweep', 'जम्बूद्वीप तीर्थ यात्रा की योजना बनाएँ')}
          </h2>
          <p className="text-text-muted text-base sm:text-lg leading-relaxed font-light">
            {t(
              'Everything you need to know for a peaceful, reverent visit to Shri Digambar Jain Atishaya Kshetra, Hastinapur.',
              'श्री दिगम्बर जैन अतिशय क्षेत्र जम्बूद्वीप, हस्तिनापुर की शांतिपूर्ण एवं भक्तिमय यात्रा के लिए आवश्यक संपूर्ण जानकारी।'
            )}
          </p>
        </div>

        {/* 3-Column Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          
          {/* Card 1: Darshan & Aarti Timings */}
          <div className="bg-surface rounded-3xl p-8 border border-border shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 border border-primary/20">
                <Clock size={24} className="text-secondary" />
              </div>
              <h3 className="font-serif font-bold text-2xl text-text-main mb-4">
                {t('Darshan Timings', 'दर्शन का समय')}
              </h3>
              <ul className="space-y-3.5 text-sm">
                <li className="flex justify-between items-center p-3 rounded-xl bg-white border border-border/60">
                  <span className="text-text-muted font-medium">{t('Morning Darshan', 'प्रातः दर्शन')}</span>
                  <span className="font-bold text-text-main">{t('05:30 AM – 12:00 PM', 'प्रातः ५:३० – दोपहर १२:००')}</span>
                </li>
                <li className="flex justify-between items-center p-3 rounded-xl bg-white border border-border/60">
                  <span className="text-text-muted font-medium">{t('Evening Darshan', 'सायं दर्शन')}</span>
                  <span className="font-bold text-text-main">{t('02:00 PM – 06:00 PM', 'दोपहर २:०० – सायं ६:००')}</span>
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-border/60 text-xs text-text-muted">
              {t('Timings may vary slightly during specific festival parvas.', 'विशेष पर्वों एवं महोत्सवों के समय दर्शन समय में आंशिक परिवर्तन संभव है।')}
            </div>
          </div>

          {/* Card 2: How to Reach */}
          <div className="bg-surface rounded-3xl p-8 border border-border shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 border border-primary/20">
                <MapPin size={24} className="text-secondary" />
              </div>
              <h3 className="font-serif font-bold text-2xl text-text-main mb-4">
                {t('How to Reach', 'यहाँ कैसे पहुँचें')}
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm text-text-muted">
                <li className="flex items-start gap-3">
                  <Bus size={18} className="text-primary shrink-0 mt-0.5" />
                  <span><strong>{t('By Road:', 'सड़क मार्ग:')}</strong> {t('110 km from Delhi via Delhi-Meerut Expressway. 37 km from Meerut via Mawana Road.', 'दिल्ली से दिल्ली-मेरठ एक्सप्रेसवे द्वारा ११० किमी तथा मेरठ से मवाना मार्ग द्वारा ३७ किमी।')}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Train size={18} className="text-primary shrink-0 mt-0.5" />
                  <span><strong>{t('By Train:', 'रेल मार्ग:')}</strong> {t('Meerut City Railway Station (MTC) is ~40 km away, connected to major express trains nationwide.', 'निकटतम रेलवे स्टेशन मेरठ सिटी (MTC) लगभग ४० किमी दूर है।')}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Plane size={18} className="text-primary shrink-0 mt-0.5" />
                  <span><strong>{t('By Air:', 'वायु मार्ग:')}</strong> {t('Indira Gandhi International Airport (DEL) in Delhi is ~130 km away with road access.', 'दिल्ली का इंदिरा गांधी अंतर्राष्ट्रीय हवाई अड्डा (DEL) लगभग १३० किमी दूर है।')}</span>
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-border/60">
              <Link to={localizedPath('/contact')} className="text-xs font-bold text-primary hover:underline">
                {t('View Detailed Map & Driving Directions →', 'विस्तृत मानचित्र एवं दिशा-निर्देश देखें →')}
              </Link>
            </div>
          </div>

          {/* Card 3: Pilgrim Facilities */}
          <div className="bg-surface rounded-3xl p-8 border border-border shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 border border-primary/20">
                <Home size={24} className="text-secondary" />
              </div>
              <h3 className="font-serif font-bold text-2xl text-text-main mb-4">
                {t('Facilities & Dining', 'आवास एवं भोजन सुविधा')}
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm text-text-muted">
                <li className="flex items-start gap-3">
                  <Home size={18} className="text-primary shrink-0 mt-0.5" />
                  <span><strong>{t('Dharamshalas:', 'धर्मशाला:')}</strong> {t('Over 200 comfortable AC and Non-AC guest rooms with modern washrooms.', '२०० से अधिक स्वच्छ एवं सुसज्जित एसी व नॉन-एसी यात्री कक्ष।')}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Utensils size={18} className="text-primary shrink-0 mt-0.5" />
                  <span><strong>{t('Satvik Bhojanalaya:', 'सात्विक भोजनालय:')}</strong> {t('Consecrated Jain meals prepared strictly according to Agamic tenets.', 'जैन आगम मर्यादा के अनुसार निर्मित शुद्ध सात्विक भोजन।')}</span>
                </li>
                <li className="flex items-start gap-3">
                  <ShieldCheck size={18} className="text-primary shrink-0 mt-0.5" />
                  <span><strong>{t('Dispensary & Care:', 'चिकित्सा एवं सुरक्षा:')}</strong> {t('First-aid hospital, charitable dispensary, and 24x7 security on premises.', 'प्राथमिक चिकित्सा केंद्र, धर्मार्थ औषधालय एवं २४ घंटे सुरक्षा व्यवस्था।')}</span>
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-border/60">
              <span className="text-xs text-text-muted">{t('Managed by Digambar Jain Trilok Shodh Sansthan.', 'दिगम्बर जैन त्रिलोक शोध संस्थान द्वारा संचालित।')}</span>
            </div>
          </div>

        </div>

        {/* FAQs Accordion */}
        <div className="max-w-4xl mx-auto bg-surface rounded-3xl p-8 sm:p-10 border border-border shadow-sm">
          <div className="flex items-center gap-3 mb-8">
            <HelpCircle size={22} className="text-secondary" />
            <h3 className="font-serif font-bold text-2xl text-text-main">{t('Frequently Asked Questions', 'अक्सर पूछे जाने वाले प्रश्न (FAQ)')}</h3>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                    <div
                      key={faq.id || idx}
                      className="rounded-2xl border border-border/80 bg-white overflow-hidden transition-all duration-200"
                    >
                      <button
                        onClick={() => toggleFaq(idx)}
                        className="w-full text-left px-6 py-4 flex items-center justify-between gap-4 font-serif font-semibold text-text-main hover:text-primary transition-colors text-base"
                        aria-expanded={isOpen}
                      >
                        <span>
                          {isHindi
                            ? (faq.questionHi || fallbackFaqs.find((f) => f.id === faq.id || f.question === faq.question)?.questionHi || faq.question)
                            : faq.question}
                        </span>
                        <ChevronDown size={18} className={`text-text-muted shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                      </button>
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="px-6 pb-5 pt-1 text-text-muted text-sm leading-relaxed border-t border-border/40"
                          >
                            {isHindi
                              ? (faq.answerHi || fallbackFaqs.find((f) => f.id === faq.id || f.question === faq.question)?.answerHi || faq.answer)
                              : faq.answer}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
