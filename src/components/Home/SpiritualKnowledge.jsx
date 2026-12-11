import React from 'react';
import { motion } from 'framer-motion';
import { BookMarked, Sun, Globe, Sparkles, Feather, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

const pillars = [
  {
    icon: <Feather size={22} className="text-secondary" />,
    title: 'Ahimsa (Non-Violence)',
    titleHi: 'अहिंसा (परम धर्म)',
    description: 'Supreme reverence for all living souls, practicing harmlessness in thought, speech, and action as the foundation of universal peace.',
    descriptionHi: 'मन, वचन और काया से किसी भी जीव को कष्ट न पहुँचाना तथा समस्त प्राणियों के प्रति करुणा और मैत्री का भाव रखना।',
  },
  {
    icon: <Sparkles size={22} className="text-secondary" />,
    title: 'Anekantavada (Many-Sided Truth)',
    titleHi: 'अनेकान्तवाद (सत्य के विविध पक्ष)',
    description: 'The profound epistemology acknowledging multiple viewpoints, fostering absolute intellectual tolerance, empathy, and harmony.',
    descriptionHi: 'सत्य को विभिन्न दृष्टिकोणों से समझने की महान जैन दृष्टि, जो वैचारिक सहिष्णुता, सद्भाव और संवाद को बढ़ावा देती है।',
  },
  {
    icon: <Globe size={22} className="text-secondary" />,
    title: 'Cosmology (Karananuyoga)',
    titleHi: 'जैन ब्रह्माण्ड विज्ञान (करणानुयोग)',
    description: 'The scientific, mathematical mapping of the universe — including Jambudweep, Mount Sumeru, and the infinite cycles of cosmic time.',
    descriptionHi: 'जम्बूद्वीप, सुमेरु पर्वत और तीन लोक की शास्त्रीय एवं गणितीय संरचना का सूक्ष्म वैज्ञानिक विवेचन।',
  },
  {
    icon: <BookMarked size={22} className="text-secondary" />,
    title: 'Scriptural Research (DJICR)',
    titleHi: 'आगम एवं शास्त्र शोध संस्थान',
    description: 'Over 300 authoritative volumes published under Ganini Pramukh Gyanmati Mataji translating ancient Prakrit and Sanskrit texts.',
    descriptionHi: 'गणिनी प्रमुख श्री ज्ञानमती माताजी के मार्गदर्शन में प्राकृत एवं संस्कृत आगम ग्रंथों पर ३०० से अधिक प्रामाणिक प्रकाशन।',
  },
];

const tirthankaras = [
  {
    name: 'Bhagwan Shantinath',
    nameHi: 'भगवान शांतिनाथ जी',
    title: '16th Tirthankara & 5th Chakravarti',
    titleHi: '१६वें तीर्थंकर एवं ५वें चक्रवर्ती',
    description: 'Born in sacred Hastinapur, attained supreme Kevalgyan and set the wheel of universal peace in motion.',
    descriptionHi: 'पावन हस्तिनापुर की धरा पर अवतरित होकर केवलज्ञान प्राप्त किया और विश्व शांति का मार्ग प्रशस्त किया।',
  },
  {
    name: 'Bhagwan Kunthunath',
    nameHi: 'भगवान कुंथुनाथ जी',
    title: '17th Tirthankara & 6th Chakravarti',
    titleHi: '१७वें तीर्थंकर एवं ६ठें चक्रवर्ती',
    description: 'Revered monarch of ancient Hastinapur who renounced royal sovereignty to attain infinite spiritual bliss.',
    descriptionHi: 'हस्तिनापुर के चक्रवर्ती सम्राट जिन्होंने राजपाट का त्याग कर अनंत आध्यात्मिक आनंद एवं मोक्ष प्राप्त किया।',
  },
  {
    name: 'Bhagwan Aranath',
    nameHi: 'भगवान अरनाथ जी',
    title: '18th Tirthankara & 7th Chakravarti',
    titleHi: '१८वें तीर्थंकर एवं ७वें चक्रवर्ती',
    description: 'Celebrated for supreme austerity, self-conquest, and establishing the fourfold sangha on this holy soil.',
    descriptionHi: 'कठोर तपस्या, आत्म-विजय और इस पवित्र भूमि पर चतुर्विध संघ की स्थापना के लिए वंदनीय।',
  },
];

export default function SpiritualKnowledge() {
  const { t, isHindi, localizedPath } = useLanguage();
  return (
    <section className="py-24 bg-surface relative overflow-hidden" aria-label="Spiritual Knowledge">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase mb-4">
            <Sun size={14} className="text-secondary" />
            <span>{t('Spiritual Wisdom', 'जैन दर्शन एवं अध्यात्म')}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-text-main mb-6 leading-tight">
            {t('The Philosophy of Enlightenment', 'ज्ञान, अहिंसा और सम्यक् दर्शन')}
          </h2>
          <p className="text-text-muted text-base sm:text-lg leading-relaxed font-light">
            {t(
              'Hastinapur is the sacred confluence of royal heritage and supreme asceticism, celebrated across millenia as the birthplace of peace.',
              'हस्तिनापुर राजसी परंपरा और परम त्याग का पावन संगम है, जो सहस्राब्दियों से विश्व शांति की जन्मभूमि के रूप में पूजनीय है।'
            )}
          </p>
        </div>

        {/* 4 Pillars of Knowledge */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-border shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {pillar.icon}
                </div>
                <h3 className="font-serif font-bold text-xl text-text-main mb-3 group-hover:text-primary transition-colors leading-snug">
                  {isHindi ? pillar.titleHi : pillar.title}
                </h3>
                <p className="text-text-muted text-xs sm:text-sm leading-relaxed">
                  {isHindi ? pillar.descriptionHi : pillar.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Hastinapur Tirthankaras Feature Card */}
        <div className="bg-primary-dark text-white rounded-3xl md:rounded-[3rem] p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-2xl">
          <div className="max-w-3xl mb-12">
            <span className="text-amber-200 font-bold tracking-[0.2em] uppercase text-xs mb-3 block">{t('Sacred Heritage', 'पावन तीर्थ धरोहर')}</span>
            <h3 className="text-2xl sm:text-4xl font-serif font-bold text-white mb-4">
              {t('The Holy Land of Three Tirthankaras', 'तीन तीर्थंकरों की पावन जन्मभूमि')}
            </h3>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              {t(
                'Hastinapur is honored in Jain history as the holy janmabhumi (birthplace) of three consecutive Tirthankaras, and where Bhagwan Rishabhdev, the first Tirthankara, took his first sugarcane juice ahar after one year of silent penance on Akshaya Tritiya.',
                'जैन इतिहास में हस्तिनापुर को तीन तीर्थंकरों की पावन जन्मभूमि होने का गौरव प्राप्त है। यहीं प्रथम तीर्थंकर भगवान ऋषभदेव ने एक वर्ष की मौन तपस्या के पश्चात अक्षय तृतीया के दिन प्रथम इक्षुरस आहार ग्रहण किया था।'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tirthankaras.map((tirth, index) => (
              <div 
                key={index}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/15"
              >
                <div className="w-10 h-10 rounded-full bg-amber-200/15 text-amber-200 flex items-center justify-center font-bold text-sm mb-4 border border-amber-200/30">
                  {index + 16}
                </div>
                <h4 className="font-serif font-bold text-xl text-white mb-1">{isHindi ? tirth.nameHi : tirth.name}</h4>
                <div className="text-xs text-amber-200 font-semibold mb-3">{isHindi ? tirth.titleHi : tirth.title}</div>
                <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">{isHindi ? tirth.descriptionHi : tirth.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <span className="text-xs sm:text-sm text-gray-300 font-light">
              {t('Explore over 300+ authoritative publications on Jain metaphysics at our campus library.', 'हमारे परिसर स्थित ग्रंथालय में जैन दर्शन पर ३००+ प्रामाणिक प्रकाशनों का अवलोकन करें।')}
            </span>
            <Link
              to={localizedPath('/about')}
              className="inline-flex items-center gap-2 bg-secondary text-primary-dark px-6 py-3 rounded-full text-xs sm:text-sm font-bold shadow-lg hover:bg-white transition-all shrink-0"
            >
              <span>{t('Explore Institute Research', 'संस्थान शोध एवं परिचय')}</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
