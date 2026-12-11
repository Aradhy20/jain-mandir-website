import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

export default function Blessing() {
  const { t, localizedPath } = useLanguage();
  return (
    <section className="py-24 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-primary-dark rounded-3xl md:rounded-[4rem] p-6 md:p-12 lg:p-20 relative overflow-hidden shadow-2xl">
          {/* Background Image Overlay */}
          <div className="absolute inset-0 opacity-20 bg-[url('/use-assets/11.jpg')] bg-cover bg-center"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1"
            >
              <span className="text-secondary font-bold tracking-[0.3em] uppercase text-xs mb-4 block">{t('Divine Presence', 'पावन सान्निध्य')}</span>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 font-serif leading-tight">
                {t('"Spreading the Message of Peace & Ahimsa Across the World"', '"विश्व भर में शांति एवं अहिंसा के संदेश का प्रसार"')}
              </h2>
              <p className="text-white/80 text-lg leading-relaxed mb-10 italic">
                {t(
                  'Under the profound guidance of Pujya Ganinipramukh Aryika Shri Gyanmati Mataji, the Digambar Jain Trilok Shodh Sansthan continues its mission of spiritual awakening and the restoration of our sacred heritage.',
                  'परम पूज्य गणिनीप्रमुख आर्यिका श्री ज्ञानमती माताजी के पावन मार्गदर्शन में, दिगम्बर जैन त्रिलोक शोध संस्थान आध्यात्मिक जागरण एवं हमारी पवित्र विरासत के संरक्षण का कार्य निरंतर कर रहा है।'
                )}
              </p>
              <p className="text-secondary/90 text-sm sm:text-base font-serif italic mb-6 border-l-2 border-secondary/60 pl-4">
                {t(
                  '"Rare are the noble souls who forge a new path; walking upon it, countless seekers attain wisdom."',
                  '"नवमार्ग बनाने वाले, होते हैं विरले प्राणी। उस पथ पर चलकर फिर तो, बन जाते कितने ज्ञानी।।'
                )}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-1 bg-secondary"></div>
                  <span className="text-white font-bold tracking-widest uppercase text-xs sm:text-sm">{t('Ganinipramukh Shri Gyanmati Mataji', 'गणिनीप्रमुख श्री ज्ञानमती माताजी')}</span>
                </div>
                <Link
                  to={localizedPath('/gyanmati-mataji#prasangikta')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-secondary text-primary-dark font-bold text-xs sm:text-sm hover:bg-white transition shadow"
                >
                  {t('24 Pillars of Her Works →', 'माताजी के कार्यों की प्रासंगिकता →')}
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2 flex justify-center"
            >
              <div className="relative group">
                <div className="absolute -inset-4 bg-secondary/20 rounded-full blur-2xl group-hover:bg-secondary/40 transition-all duration-700"></div>
                <img loading="lazy" 
                  src="/jambudweep/gyanmati_mataji.png" 
                  alt="Portrait of Pujya Ganinipramukh Aryika Shri Gyanmati Mataji - Spiritual Leader" 
                  className="relative w-80 h-80 md:w-96 md:h-96 rounded-3xl md:rounded-[3rem] object-cover object-top border-8 border-white/10 shadow-2xl group-hover:scale-105 transition-transform duration-500 scale-[0.98]" 
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
