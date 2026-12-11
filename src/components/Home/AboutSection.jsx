import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';

export default function AboutSection() {
  const { t, isHindi } = useLanguage();
  return (
    <section className="py-24 bg-surface relative overflow-hidden" id="about">
      {/* Decorative texture */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 relative"
          >
            <div className="absolute -inset-4 bg-primary/20 rounded-2xl transform rotate-3 z-0"></div>
            
            <div className="relative z-10 rounded-2xl shadow-2xl overflow-hidden border-4 border-white bg-gray-900">
              <video 
                autoPlay 
                loop 
                muted 
                playsInline
                preload="metadata"
                poster="/use-assets/11.jpg"
                className="w-full h-[500px] object-cover scale-105"
                src="/use-assets/kamal_mandir_2.mp4"
              ></video>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-10 -right-10 hidden md:block z-20"
            >
              <img loading="lazy" 
                src="/use-assets/12.jpg"
                alt="Jambudweep Architecture - Meditation Temple" 
                className="w-64 h-64 rounded-2xl shadow-2xl border-8 border-white object-cover hover:scale-105 transition-transform duration-500" 
              />
            </motion.div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 mt-12 lg:mt-0"
          >
            <span className="text-primary font-bold tracking-[0.2em] uppercase text-xs mb-4 block">{t('World-Class Research Institute', 'विश्व-स्तरीय शोध संस्थान')}</span>
            <h2 className="text-4xl md:text-5xl font-bold text-text-main mb-6 leading-tight font-serif">
              {isHindi ? (
                <>जैन <span className="text-primary">ब्रह्माण्ड विज्ञान एवं शांति</span> का वैश्विक केंद्र</>
              ) : (
                <>A Global Hub for <span className="text-primary">Cosmographic Research</span> &amp; Peace</>
              )}
            </h2>
            <p className="text-text-muted text-lg mb-6 leading-relaxed">
              {isHindi ? (
                <>जम्बूद्वीप केवल एक मंदिर नहीं है—यह <strong className="text-primary-dark">जैन ब्रह्माण्ड विज्ञान (करणानुयोग)</strong> के अध्ययन का विश्व का प्रमुख संस्थान है। ३० एकड़ में फैला यह परिसर प्राचीन शास्त्रीय एवं भौगोलिक ब्रह्माण्ड मॉडल को साकार रूप देता है, जो आध्यात्मिक ज्ञान और आधुनिक वैज्ञानिक जिज्ञासा के बीच एक अद्वितीय सेतु है।</>
              ) : (
                <>Jambudweep is more than a temple—it is the world's premier institute for <strong className="text-primary-dark">Jain Cosmographic Research (Karananuyoga)</strong>. Spreading over 30 acres, this complex brings to life the ancient mathematical and geographical models of the universe, offering a unique bridge between spiritual wisdom and modern scientific inquiry.</>
              )}
            </p>
            <div className="bg-primary/5 border-l-4 border-primary p-6 mb-8 rounded-r-xl shadow-sm">
              <p className="text-primary-dark font-medium italic mb-2">{t('"The Science of the Universe"', '"ब्रह्माण्ड का आध्यात्मिक विज्ञान"')}</p>
              <p className="text-text-main text-sm">
                {isHindi ? (
                  <>परम पूज्य <strong className="text-primary-dark">गणिनीप्रमुख श्री ज्ञानमती माताजी</strong> की पावन प्रेरणा से स्थापित इस संस्थान ने ३०० से अधिक प्रामाणिक ग्रंथों का प्रकाशन किया है, जो मध्यलोक की सटीक संरचना का वर्णन करते हैं।</>
                ) : (
                  <>Established under the guidance of <strong className="text-primary-dark">Ganinipramukh Gyanmati Mataji</strong>, the institute has published over 300 authoritative volumes, documenting the precise physical and spiritual structures of the middle universe (Madhyalok).</>
                )}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-8">
              <div className="flex flex-col gap-2">
                <span className="text-3xl font-bold text-primary">1985</span>
                <span className="text-xs font-bold text-text-muted uppercase tracking-wider">{t('Inauguration of Jambudweep', 'जम्बूद्वीप का भव्य लोकार्पण')}</span>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-3xl font-bold text-primary">{t('101ft', '१०१ फीट')}</span>
                <span className="text-xs font-bold text-text-muted uppercase tracking-wider">{t('Height of Sumeru Parvat', 'सुमेरु पर्वत की ऊँचाई')}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
