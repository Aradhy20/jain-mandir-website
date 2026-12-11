import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { History, MapPin, Info } from 'lucide-react';
import axios from 'axios';
import { useLanguage } from '../../context/LanguageContext';

const fallbackMilestones = [
  {
    year: '1965',
    title: 'Cosmological Vision at Shravanabelagola',
    description: 'According to institutional accounts, during Chaturmas meditation at Vindhyagiri (Shravanabelagola), Pujya Ganini Gyanmati Mataji experienced a contemplative vision of Madhyaloka and Terahdweep, inspiring her study of Tiloyapannatti and Triloksar.',
    category: 'Vision',
    image_url: '/use-assets/22.jpg',
  },
  {
    year: '1972',
    title: 'Digambar Jain Trilok Shodh Sansthan Established',
    description: 'Founded under Mataji’s inspiration to promote Jain cosmographical research, publish classical Agam literature, and plan the physical Jambudweep complex.',
    category: 'Institution',
    image_url: '/use-assets/14.jpg',
  },
  {
    year: 'July 1974',
    title: 'Land Acquisition & Campus Initiation at Hastinapur',
    description: 'Land was acquired on Nashiya Marg in Hastinapur (birthplace of three Tirthankaras) to initiate physical construction of the Jambudweep cosmological complex.',
    category: 'Foundation',
    image_url: '/use-assets/15.jpg',
  },
  {
    year: 'February 1975',
    title: 'Initial Jin Mandir & Lord Mahavir Consecration',
    description: 'The first Jin Mandir was constructed and a 10.25-foot Khadgasan idol of Bhagwan Mahavir Swami was consecrated, establishing daily worship on the campus.',
    category: 'Consecration',
    image_url: '/use-assets/11.jpg',
  },
  {
    year: 'April 1979',
    title: 'Completion of the 101-Foot Sumeru Parvat',
    description: 'The monumental 101-foot Mount Sumeru at the center of the Jambudweep circular model was completed according to institutional history.',
    category: 'Architecture',
    image_url: '/use-assets/18.jpg',
  },
  {
    year: 'June 1982',
    title: 'Jambudweep Gyan Jyoti Yatra Flagged Off',
    description: 'The Jambudweep Gyan Jyoti Rath was launched from Delhi on a 1,045-day nationwide journey spreading Jain cosmology and Ahimsa.',
    category: 'National Yatra',
    image_url: '/jambudweep/page_2.png',
  },
  {
    year: '1985 (28 Apr – 2 May)',
    title: 'Jambudweep Jinbimb Pratishthapana Mahotsav',
    description: 'Grand consecration festival in Hastinapur marking the return of the Gyan Jyoti Rath and formal dedication of the Jambudweep complex.',
    category: 'Pratishtha',
    image_url: '/use-assets/16.jpg',
  },
  {
    year: '1990 / 1998*',
    title: 'Kamal Mandir (Lotus Temple) Development',
    description: 'The lotus-shaped shrine housing Bhagwan Mahavir. *Note: Institutional literature cites 1990 for temple conversion/development while some campus summaries cite 1998; awaiting Trustee confirmation.',
    category: 'Architecture',
    image_url: '/use-assets/lotus_temple_wiki.jpeg',
  },
  {
    year: '2007',
    title: 'Terahdweep Jinalaya Pratishtha & Golden Jubilee Chaturmas',
    description: 'Consecration of the Terahdweep Jinalaya representing 13 cosmological islands, alongside the historic 2007 Chaturmas and publication of Mataji’s Shatkhandagam commentary.',
    category: 'Milestone',
    image_url: '/jambudweep/page_11.png',
  },
  {
    year: '2010',
    title: 'Three-Tirthankara Pratishtha at Hastinapur',
    description: 'Major Panchkalyanak Pratishtha honoring the three Hastinapur-born Tirthankaras (Bhagwan Shantinath, Kunthunath, and Aranath) and ongoing campus expansion.',
    category: 'Pratishtha',
    image_url: '/use-assets/13.jpg',
  },
];

const HI_MILESTONES_BY_YEAR = {
  '1965': { title: 'श्रवणबेलगोला में ब्रह्मांड रचना की ध्यान-प्रेरणा', desc: 'श्रवणबेलगोला चातुर्मास में ध्यान-साधना के दौरान पूज्य गणिनी ज्ञानमती माताजी को मध्यलोक एवं तेरहद्वीप रचना की दिव्य प्रेरणा प्राप्त हुई।' },
  '1972': { title: 'दिगम्बर जैन त्रिलोक शोध संस्थान की स्थापना', desc: 'जैन ब्रह्मांड विज्ञान शोध, आगम प्रकाशन एवं जम्बूद्वीप निर्माण हेतु पूज्य माताजी की प्रेरणा से संस्थान की स्थापना।' },
  'July 1974': { title: 'हस्तिनापुर में भूमि क्रय एवं परिसर शिलान्यास', desc: 'तीन तीर्थंकरों की जन्मभूमि हस्तिनापुर में जम्बूद्वीप परिसर के निर्माण हेतु भूमि अधिग्रहण एवं कार्य प्रारंभ।' },
  '1974': { title: 'पूज्य गणिनीप्रमुख ज्ञानमती माताजी का पावन संकल्प', desc: 'पावन सम्मेद शिखरजी एवं श्रवणबेलगोला की ध्यान-प्रेरणा से हस्तिनापुर में शास्त्रीय जम्बूद्वीप मॉडल निर्माण का संकल्प।' },
  'February 1975': { title: 'प्रथम जिन मंदिर एवं भगवान महावीर प्रतिष्ठा', desc: 'प्रथम जिनालय का निर्माण एवं भगवान महावीर स्वामी की १०.२५ फुट खड्गासन प्रतिमा की प्रतिष्ठा।' },
  'April 1979': { title: '१०१ फुट उत्तुंग सुमेरु पर्वत का निर्माण पूर्ण', desc: 'जम्बूद्वीप वृत्ताकार रचना के केंद्र में १०१ फुट ऊँचे सुमेरु पर्वत का भव्य निर्माण पूर्ण हुआ।' },
  'June 1982': { title: 'जम्बूद्वीप ज्ञान ज्योति रथ यात्रा का शुभारंभ', desc: 'दिल्ली से १,०४५ दिवसीय राष्ट्रव्यापी जम्बूद्वीप ज्ञान ज्योति रथ यात्रा का भव्य शुभारंभ।' },
  '1982': { title: 'जम्बूद्वीप ज्ञान ज्योति रथ यात्रा का शुभारंभ', desc: 'अहिंसा एवं जैन ब्रह्मांड ज्ञान के प्रसार हेतु राष्ट्रव्यापी ज्ञान ज्योति रथ यात्रा प्रारंभ हुई।' },
  '1985 (28 Apr – 2 May)': { title: 'जम्बूद्वीप जिनबिम्ब प्रतिष्ठापना महोत्सव', desc: 'हस्तिनापुर में भव्य पंचकल्याणक प्रतिष्ठा एवं जम्बूद्वीप रचना का ऐतिहासिक लोकार्पण।' },
  '1985': { title: 'जम्बूद्वीप का भव्य लोकार्पण एवं जिनबिम्ब प्रतिष्ठा', desc: 'हस्तिनापुर में १०१ फुट सुमेरु पर्वत एवं जम्बूद्वीप परिसर की भव्य प्रतिष्ठा एवं राष्ट्र को समर्पण।' },
  '1990 / 1998*': { title: 'कमल मंदिर (लोटस टेम्पल) का निर्माण एवं विकास', desc: 'भगवान महावीर स्वामी को समर्पित पद्म-आकार का भव्य कमल मंदिर।' },
  '1998': { title: 'भगवान ऋषभदेव समवशरण रथ एवं कमल मंदिर विकास', desc: 'पूज्य माताजी की प्रेरणा से धर्मप्रचार रथ प्रवर्तन एवं परिसर का विस्तार।' },
  '2007': { title: 'तेरहद्वीप जिनालय प्रतिष्ठा एवं स्वर्ण जयंती चातुर्मास', desc: '१३ द्वीपों के प्रतीक तेरहद्वीप जिनालय की प्रतिष्ठा एवं ऐतिहासिक चातुर्मास।' },
  '2010': { title: 'तीन तीर्थंकर त्रिमूर्ति मंदिर प्रतिष्ठा, हस्तिनापुर', desc: 'हस्तिनापुर में जन्मे तीन तीर्थंकरों के सम्मान में भव्य पंचकल्याणक प्रतिष्ठा।' },
};

export default function HistoricalTimeline() {
  const { t, isHindi } = useLanguage();
  const [milestones, setMilestones] = useState(fallbackMilestones);

  useEffect(() => {
    const fetchTimeline = async () => {
      try {
        const res = await axios.get('/api/timeline');
        if (Array.isArray(res.data) && res.data.length > 0) {
          // Filter out non-Hastinapur entries (e.g. Mangi-Tungi 2016) from the campus timeline
          const campusOnly = res.data.filter(
            (m) => !String(m.title || '').toLowerCase().includes('statue of ahimsa')
          );
          if (campusOnly.length > 0) {
            setMilestones(campusOnly);
          }
        }
      } catch {
        // Fallback initialized
      }
    };
    fetchTimeline();
  }, []);

  return (
    <section className="py-24 bg-surface relative overflow-hidden" aria-label="Historical Milestones">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase mb-4">
            <History size={14} className="text-secondary" />
            <span>{t('Chronicles of Faith', 'आस्था एवं इतिहास की गाथा')}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-text-main mb-6 leading-tight">
            {t('Historical Milestones of Jambudweep Hastinapur', 'जम्बूद्वीप हस्तिनापुर के ऐतिहासिक पड़ाव')}
          </h2>
          <p className="text-text-muted text-base sm:text-lg leading-relaxed font-light">
            {t(
              'The documented journey of bringing scriptural cosmography to life at Hastinapur under the visionary guidance of Ganini Pramukh Aryika Shri 105 Gyanmati Mataji.',
              'गणिनी प्रमुख आर्यिका श्री १०५ ज्ञानमती माताजी के पावन मार्गदर्शन में हस्तिनापुर में शास्त्रीय ब्रह्माण्ड रचना को साकार करने की ऐतिहासिक यात्रा।'
            )}
          </p>
        </div>

        {/* Timeline Path */}
        <div className="relative">
          <div className="hidden md:block absolute left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-primary/20 via-secondary/40 to-primary/20 -translate-x-1/2 pointer-events-none" />

          <div className="space-y-12">
            {milestones.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={item.id || index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, delay: Math.min(index * 0.05, 0.3) }}
                  className={`flex flex-col md:flex-row items-center gap-8 ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Content Card */}
                  <div className="w-full md:w-1/2">
                    <div className={`p-8 bg-white rounded-3xl border border-border shadow-sm hover:shadow-xl transition-all duration-300 ${
                      isEven ? 'md:mr-6' : 'md:ml-6'
                    }`}>
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <span className="text-2xl sm:text-3xl font-serif font-bold text-primary tracking-tight">
                          {item.year}
                        </span>
                        <span className="text-xs font-bold px-3 py-1 rounded-full bg-secondary/15 text-secondary border border-secondary/30">
                          {item.category || 'Milestone'}
                        </span>
                      </div>

                      <h3 className="font-serif font-bold text-xl text-text-main mb-3 leading-snug">
                        {(isHindi && (item.title_hi || HI_MILESTONES_BY_YEAR[String(item.year)]?.title)) || item.title}
                      </h3>

                      <p className="text-text-muted text-sm sm:text-base leading-relaxed">
                        {(isHindi && (item.description_hi || HI_MILESTONES_BY_YEAR[String(item.year)]?.desc)) || item.description}
                      </p>
                    </div>
                  </div>

                  {/* Center Dot Indicator */}
                  <div className="hidden md:flex items-center justify-center shrink-0 z-10">
                    <div className="w-10 h-10 rounded-full bg-white border-4 border-primary text-secondary flex items-center justify-center shadow-lg">
                      <div className="w-3 h-3 rounded-full bg-primary" />
                    </div>
                  </div>

                  {/* Image Card */}
                  <div className="w-full md:w-1/2">
                    {item.image_url ? (
                      <div className={`rounded-3xl overflow-hidden shadow-lg border-2 border-white max-h-64 h-64 bg-gray-900 group ${
                        isEven ? 'md:ml-6' : 'md:mr-6'
                      }`}>
                        <img
                          src={item.image_url}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-95 group-hover:opacity-100"
                          loading="lazy"
                        />
                      </div>
                    ) : (
                      <div className="hidden md:block w-full" />
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Separate Callout: Wider Institutional Projects Outside Hastinapur */}
        <div className="mt-20 bg-white rounded-3xl p-8 md:p-10 border border-primary/15 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-4 rounded-2xl overflow-hidden h-52">
            <img
              src="/jambudweep/statue_of_ahimsa_premium.png"
              alt="108-foot Statue of Ahimsa at Mangi-Tungi, Nashik"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="md:col-span-8 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-secondary">
              <MapPin size={14} />
              <span>{t('Wider Institutional Project • Mangi-Tungi, Nashik (Maharashtra)', 'संस्थान की विशाल कीर्ति • मांगी-तुंगी, नासिक (महाराष्ट्र)')}</span>
            </div>
            <h3 className="text-2xl font-serif font-bold text-text-main">
              {t('2016: 108-Foot Statue of Ahimsa (Separate from Hastinapur Campus)', '२०१६: १०८ फुट उत्तुंग अहिंसा मूर्ति (मांगी-तुंगी तीर्थ, महाराष्ट्र)')}
            </h3>
            <p className="text-sm text-text-muted leading-relaxed">
              {t(
                'While not located inside the Hastinapur campus, the 108-foot monolithic idol of Bhagwan Rishabhdev at Mangi-Tungi (Maharashtra) was inspired by Pujya Ganini Gyanmati Mataji and consecrated in 2016, earning a Guinness World Record as the tallest Jain idol.',
                'हस्तिनापुर परिसर से पृथक, महाराष्ट्र के मांगी-तुंगी में स्थित भगवान ऋषभदेव की १०८ फुट उत्तुंग एकाश्म प्रतिमा का निर्माण पूज्य गणिनी ज्ञानमती माताजी की प्रेरणा से हुआ, जिसे २०१६ में विश्व की सबसे ऊँची जैन प्रतिमा के रूप में गिनीज़ वर्ल्ड रिकॉर्ड प्राप्त हुआ।'
              )}
            </p>
            <p className="text-xs text-text-muted flex items-center gap-1.5 pt-1">
              <Info size={13} className="text-primary shrink-0" />
              <span>{t('Timeline dates cross-checked against Encyclopedia of Jainism institutional records.', 'यह ऐतिहासिक तिथियाँ संस्थान के प्रामाणिक अभिलेखों के अनुरूप संकलित हैं।')}</span>
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
