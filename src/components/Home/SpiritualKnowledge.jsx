import React from 'react';
import { motion } from 'framer-motion';
import { BookMarked, Sun, Globe, Sparkles, Feather, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const pillars = [
  {
    icon: <Feather size={22} className="text-secondary" />,
    title: 'Ahimsa (Non-Violence)',
    description: 'Supreme reverence for all living souls, practicing harmlessness in thought, speech, and action as the foundation of universal peace.',
  },
  {
    icon: <Sparkles size={22} className="text-secondary" />,
    title: 'Anekantavada (Many-Sided Truth)',
    description: 'The profound epistemology acknowledging multiple viewpoints, fostering absolute intellectual tolerance, empathy, and harmony.',
  },
  {
    icon: <Globe size={22} className="text-secondary" />,
    title: 'Cosmology (Karananuyoga)',
    description: 'The scientific, mathematical mapping of the universe — including Jambudweep, Mount Sumeru, and the infinite cycles of cosmic time.',
  },
  {
    icon: <BookMarked size={22} className="text-secondary" />,
    title: 'Scriptural Research (DJICR)',
    description: 'Over 300 authoritative volumes published under Ganini Pramukh Gyanmati Mataji translating ancient Prakrit and Sanskrit texts.',
  },
];

const tirthankaras = [
  {
    name: 'Bhagwan Shantinath',
    title: '16th Tirthankara & 5th Chakravarti',
    description: 'Born in sacred Hastinapur, attained supreme Kevalgyan and set the wheel of universal peace in motion.',
  },
  {
    name: 'Bhagwan Kunthunath',
    title: '17th Tirthankara & 6th Chakravarti',
    description: 'Revered monarch of ancient Hastinapur who renounced royal sovereignty to attain infinite spiritual bliss.',
  },
  {
    name: 'Bhagwan Aranath',
    title: '18th Tirthankara & 7th Chakravarti',
    description: 'Celebrated for supreme austerity, self-conquest, and establishing the fourfold sangha on this holy soil.',
  },
];

export default function SpiritualKnowledge() {
  return (
    <section className="py-24 bg-surface relative overflow-hidden" aria-label="Spiritual Knowledge">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase mb-4">
            <Sun size={14} className="text-secondary" />
            <span>Spiritual Wisdom</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-text-main mb-6 leading-tight">
            The Philosophy of Enlightenment
          </h2>
          <p className="text-text-muted text-base sm:text-lg leading-relaxed font-light">
            Hastinapur is the sacred confluence of royal heritage and supreme asceticism, celebrated across millenia as the birthplace of peace.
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
                  {pillar.title}
                </h3>
                <p className="text-text-muted text-xs sm:text-sm leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Hastinapur Tirthankaras Feature Card */}
        <div className="bg-primary-dark text-white rounded-3xl md:rounded-[3rem] p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-2xl">
          <div className="max-w-3xl mb-12">
            <span className="text-secondary font-bold tracking-[0.2em] uppercase text-xs mb-3 block">Sacred Heritage</span>
            <h3 className="text-2xl sm:text-4xl font-serif font-bold text-white mb-4">
              The Holy Land of Three Tirthankaras
            </h3>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              Hastinapur is honored in Jain history as the holy janmabhumi (birthplace) of three consecutive Tirthankaras, and where Bhagwan Rishabhdev, the first Tirthankara, took his first sugarcane juice ahar after one year of silent penance on Akshaya Tritiya.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tirthankaras.map((t, index) => (
              <div 
                key={index}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/15"
              >
                <div className="w-10 h-10 rounded-full bg-secondary/20 text-secondary flex items-center justify-center font-bold text-sm mb-4 border border-secondary/30">
                  {index + 16}
                </div>
                <h4 className="font-serif font-bold text-xl text-white mb-1">{t.name}</h4>
                <div className="text-xs text-secondary font-semibold mb-3">{t.title}</div>
                <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">{t.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <span className="text-xs sm:text-sm text-gray-300 font-light">
              Explore over 300+ authoritative publications on Jain metaphysics at our campus library.
            </span>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 bg-secondary text-primary-dark px-6 py-3 rounded-full text-xs sm:text-sm font-bold shadow-lg hover:bg-white transition-all shrink-0"
            >
              <span>Explore Institute Research</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
