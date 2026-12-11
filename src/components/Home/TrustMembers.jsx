import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

const members = [
  { id: 1, name: 'Gyanmati Mataji', nameHi: 'गणिनीप्रमुख श्री ज्ञानमती माताजी', role: 'Visionary Founder', roleHi: 'संस्थापिका एवं प्रेरणास्रोत', image: '/jambudweep/gyanmati_mataji.png' },
  { id: 2, name: 'Chandnamati Mataji', nameHi: 'आर्यिका श्री चंदनामती माताजी', role: 'Margdarshika', roleHi: 'संघ की मार्गदर्शिका', image: '/jambudweep/chandnamati_mataji.png' },
  { id: 3, name: 'Ravinkirti Swami Ji', nameHi: 'पीठाधीश स्वस्तिश्री रवीन्द्रकीर्ति स्वामीजी', role: 'Peethadheesh', roleHi: 'पीठाधीश', image: '/jambudweep/ravindrakirti_swami.png' },
  { id: 4, name: 'Muni Moti Sagar Ji', nameHi: 'मुनि श्री मोतीसागर जी महाराज', role: 'First Peethadheesh', roleHi: 'प्रथम पीठाधीश', image: '/jambudweep/motisagar_ji.png' }
];

export default function TrustMembers() {
  const { t, isHindi, localizedPath } = useLanguage();
  return (
    <section className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">{t('Our Guidance', 'पावन मार्गदर्शन')}</span>
          <h2 className="text-4xl font-bold text-text-main mb-4 font-serif italic">{t('Spiritual Leadership', 'आध्यात्मिक नेतृत्व एवं संघ')}</h2>
          <p className="text-text-muted max-w-2xl mx-auto">{t('The dedicated saints and visionaries who have preserved and expanded the legacy of Jambudweep.', 'जम्बूद्वीप तीर्थ की पावन विरासत का संरक्षण एवं विस्तार करने वाले पूज्य संत एवं मार्गदर्शक।')}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {members.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-background rounded-3xl p-6 text-center shadow border border-gray-100 hover:shadow-xl hover:border-primary/30 transition-all group"
            >
              <div className="w-full aspect-[3/4] md:aspect-[4/5] mx-auto rounded-2xl overflow-hidden mb-4 shadow-md">
                <img loading="lazy" 
                  src={member.image} 
                  alt={isHindi ? member.nameHi : member.name} 
                  className="w-full h-full object-cover object-top scale-105 group-hover:scale-110 transition-transform duration-500" 
                />
              </div>
              <h3 className="text-xl font-bold text-text-main">{isHindi ? member.nameHi : member.name}</h3>
              <p className="text-primary text-sm font-medium mt-1 uppercase tracking-widest">{isHindi ? member.roleHi : member.role}</p>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Link to={localizedPath('/leaders')} className="text-primary font-bold hover:underline">{t('Learn more about our leaders →', 'पूज्य संतों एवं नेतृत्व के बारे में जानें →')}</Link>
        </div>
      </div>
    </section>
  );
}
