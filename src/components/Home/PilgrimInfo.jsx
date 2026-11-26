import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Clock, Home, Utensils, ShieldCheck, HelpCircle, ChevronDown, Phone, Bus, Train, Plane } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const fallbackFaqs = [
  {
    id: 1,
    question: 'What are the temple opening and Darshan hours?',
    answer: 'Morning Darshan is from 05:30 AM to 12:00 PM. Evening Darshan is from 02:00 PM to 06:00 PM.',
    category: 'Darshan',
  },
  {
    id: 2,
    question: 'How can I reach Jambudweep Hastinapur from Delhi or Meerut?',
    answer: 'Hastinapur is approximately 110 km northeast of Delhi and 37 km from Meerut City. From Delhi, one can drive via Delhi-Meerut Expressway to Meerut, then take the Mawana-Hastinapur road. Frequent state buses and private taxis operate directly between Meerut and Hastinapur.',
    category: 'Travel',
  },
  {
    id: 3,
    question: 'Are accommodation and Dharamshala facilities available for pilgrims?',
    answer: 'Yes, the Kshetra manages clean, well-maintained Dharamshalas and guest rooms (both AC and Non-AC) equipped with modern sanitation for visiting families, yatris, and spiritual seekers.',
    category: 'Accommodation',
  },
  {
    id: 4,
    question: 'Is pure Jain Bhojanalaya (dining facility) available on site?',
    answer: 'Yes, a consecrated, hygienic Jain Bhojanalaya operates within the premises serving pure, freshly prepared Satvik meals according to strict Jain dietary guidelines during morning and afternoon hours before sunset.',
    category: 'Facilities',
  },
  {
    id: 5,
    question: 'What attire and guidelines are expected from visitors?',
    answer: 'Visitors are requested to maintain traditional decorum and modesty. Leather items, smoking, tobacco, non-vegetarian articles, and footwear are strictly prohibited inside temple precincts. Devotees are encouraged to wear clean, modest clothing suitable for a holy tirth.',
    category: 'Guidelines',
  },
];

export default function PilgrimInfo() {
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
            <span>Yatri & Pilgrim Guidance</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-text-main mb-6 leading-tight">
            Plan Your Pilgrimage to Jambudweep
          </h2>
          <p className="text-text-muted text-base sm:text-lg leading-relaxed font-light">
            Everything you need to know for a peaceful, reverent visit to Shri Digambar Jain Atishaya Kshetra, Hastinapur.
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
                Darshan Timings
              </h3>
              <ul className="space-y-3.5 text-sm">
                <li className="flex justify-between items-center p-3 rounded-xl bg-white border border-border/60">
                  <span className="text-text-muted font-medium">Morning Darshan</span>
                  <span className="font-bold text-text-main">05:30 AM – 12:00 PM</span>
                </li>
                <li className="flex justify-between items-center p-3 rounded-xl bg-white border border-border/60">
                  <span className="text-text-muted font-medium">Evening Darshan</span>
                  <span className="font-bold text-text-main">02:00 PM – 06:00 PM</span>
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-border/60 text-xs text-text-muted">
              Timings may vary slightly during specific festival parvas.
            </div>
          </div>

          {/* Card 2: How to Reach */}
          <div className="bg-surface rounded-3xl p-8 border border-border shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 border border-primary/20">
                <MapPin size={24} className="text-secondary" />
              </div>
              <h3 className="font-serif font-bold text-2xl text-text-main mb-4">
                How to Reach
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm text-text-muted">
                <li className="flex items-start gap-3">
                  <Bus size={18} className="text-primary shrink-0 mt-0.5" />
                  <span><strong>By Road:</strong> 110 km from Delhi via Delhi-Meerut Expressway. 37 km from Meerut via Mawana Road.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Train size={18} className="text-primary shrink-0 mt-0.5" />
                  <span><strong>By Train:</strong> Meerut City Railway Station (MTC) is ~40 km away, connected to major express trains nationwide.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Plane size={18} className="text-primary shrink-0 mt-0.5" />
                  <span><strong>By Air:</strong> Indira Gandhi International Airport (DEL) in Delhi is ~130 km away with road access.</span>
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-border/60">
              <Link to="/contact" className="text-xs font-bold text-primary hover:underline">
                View Detailed Map & Driving Directions →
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
                Facilities & Dining
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm text-text-muted">
                <li className="flex items-start gap-3">
                  <Home size={18} className="text-primary shrink-0 mt-0.5" />
                  <span><strong>Dharamshalas:</strong> Over 200 comfortable AC and Non-AC guest rooms with modern washrooms.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Utensils size={18} className="text-primary shrink-0 mt-0.5" />
                  <span><strong>Satvik Bhojanalaya:</strong> Consecrated Jain meals prepared strictly according to Agamic tenets.</span>
                </li>
                <li className="flex items-start gap-3">
                  <ShieldCheck size={18} className="text-primary shrink-0 mt-0.5" />
                  <span><strong>Dispensary & Care:</strong> First-aid hospital, charitable dispensary, and 24x7 security on premises.</span>
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-border/60">
              <span className="text-xs text-text-muted">Managed by Digambar Jain Trilok Shodh Sansthan.</span>
            </div>
          </div>

        </div>

        {/* FAQs Accordion */}
        <div className="max-w-4xl mx-auto bg-surface rounded-3xl p-8 sm:p-10 border border-border shadow-sm">
          <div className="flex items-center gap-3 mb-8">
            <HelpCircle size={22} className="text-secondary" />
            <h3 className="font-serif font-bold text-2xl text-text-main">Frequently Asked Questions</h3>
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
                    <span>{faq.question}</span>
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
                        {faq.answer}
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
