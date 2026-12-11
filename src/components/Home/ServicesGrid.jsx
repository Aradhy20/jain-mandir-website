import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sun, Star, BookOpen, Users } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const services = [
  {
    id: 1,
    title: 'Daily Darshan',
    titleHi: 'नित्य दर्शन एवं पूजन',
    description: 'Experience the divine presence with our peaceful daily viewing sessions of Lord Rishabhdev.',
    descriptionHi: 'भगवान ऋषभदेव एवं जम्बूद्वीप जिनालयों के शांतिपूर्ण नित्य दर्शन एवं पूजन का लाभ प्राप्त करें।',
    icon: <Sun size={32} />,
    image: '/use-assets/11.jpg'
  },
  {
    id: 2,
    title: 'Evening Aarti',
    titleHi: 'संध्या आरती एवं भक्ति',
    description: 'Join us for the mesmerizing evening prayers that illuminate the soul with a thousand lamps.',
    descriptionHi: 'दीपों की पावन ज्योति और भक्तिमय स्तुति के साथ संध्याकालीन आरती में सहभागी बनें।',
    icon: <Star size={32} />,
    image: '/use-assets/23.jpg'
  },
  {
    id: 3,
    title: 'Pathshala',
    titleHi: 'जैन पाठशाला एवं स्वाध्याय',
    description: 'Weekly educational sessions at the Jambudweep Library for the younger generation.',
    descriptionHi: 'नई पीढ़ी के लिए जम्बूद्वीप ग्रंथालय में नियमित धार्मिक शिक्षा एवं स्वाध्याय सत्र।',
    icon: <BookOpen size={32} />,
    image: '/use-assets/library.png'
  },
  {
    id: 4,
    title: 'Community Seva',
    titleHi: 'तीर्थ सेवा एवं प्रवचन',
    description: 'Volunteer programs and spiritual discourses at the Acharya Shantisagar Pravachan Hall.',
    descriptionHi: 'आचार्य शांतिसागर प्रवचन सभागार में आध्यात्मिक प्रवचन एवं श्रद्धालु सेवा कार्यक्रम।',
    icon: <Users size={32} />,
    image: '/use-assets/pravachan_hall.png'
  }
];

export default function ServicesGrid() {
  const { t, isHindi, localizedPath } = useLanguage();
  return (
    <section className="py-16 bg-background bg-dots">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">{t('Our Offerings', 'तीर्थ व्यवस्था एवं सेवाएँ')}</span>
          <h2 className="text-4xl font-bold text-text-main">{t('Temple Services', 'मंदिर एवं तीर्थ सेवाएँ')}</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-surface rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="h-48 overflow-hidden relative">
                <img loading="lazy" 
                  src={service.image} 
                  alt={isHindi ? service.titleHi : service.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white p-3 bg-primary/90 rounded-full">
                  {service.icon}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-text-main mb-3">{isHindi ? service.titleHi : service.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{isHindi ? service.descriptionHi : service.description}</p>
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <Link to={localizedPath('/pilgrim-guide')} className="flex items-center text-primary font-semibold text-sm hover:text-primary-dark transition">
                    {isHindi ? `${service.titleHi} जानें` : `Explore ${service.title}`} <span className="ml-2">→</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
