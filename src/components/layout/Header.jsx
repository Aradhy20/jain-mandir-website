import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, PhoneCall, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';

const links = [
  { name: 'Home', hi: 'मुख्य पृष्ठ', path: '/' },
  { name: 'About', hi: 'परिचय', path: '/about' },
  { name: 'Leaders', hi: 'संत परिचय', path: '/leaders' },
  { name: 'Jambudweep', hi: 'जम्बूद्वीप', path: '/jambudweep' },
  { name: 'Virtual Tour', hi: 'वर्चुअल दर्शन', path: '/virtual-tour' },
  { name: 'Sister Sites', hi: 'सहयोगी तीर्थ', path: '/sister-sites' },
  { name: 'Learn', hi: 'ज्ञान केंद्र', path: '/learn' },
  { name: 'Jain Library', hi: 'पुस्तकालय', path: '/jain-library' },
  { name: 'Bhajans & Pravachan', hi: 'भजन व प्रवचन', path: '/bhajans' },
  { name: 'Events', hi: 'कार्यक्रम', path: '/events' },
  { name: 'Gallery', hi: 'चित्र दीर्घा', path: '/gallery' },
  { name: 'Contact', hi: 'संपर्क', path: '/contact' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const { lang, toggleLang, t } = useLanguage();

  return (
    <header className="fixed w-full z-50 transition-all duration-300 glass-morphism shadow-sm" role="banner">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20 gap-2">
          <Link to="/" className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1 xl:flex-initial" aria-label="Shri Digambar Jain Atishaya Kshetra, Jambudweep Home">
            <img fetchPriority="high" width="48" height="48" src="/use-assets/logo.jpg" alt="Jambudweep Logo" className="h-10 w-10 sm:h-12 sm:w-12 shrink-0 object-contain bg-white rounded shadow-md border border-primary/20" />
            <div className="flex flex-col min-w-0">
              <span className="font-serif font-bold text-base sm:text-lg lg:text-xl text-primary-dark leading-tight truncate">
                {t('Shri Digambar Jain', 'श्री दिगम्बर जैन')}
              </span>
              <span className="text-[10px] sm:text-xs font-medium tracking-[0.04em] sm:tracking-[0.1em] text-text-muted truncate">
                {t('Atishaya Kshetra, Jambudweep', 'अतिशय क्षेत्र, जम्बूद्वीप')}
              </span>
            </div>
          </Link>
          
          <nav className="hidden xl:flex space-x-3.5 2xl:space-x-4 items-center" aria-label="Main Navigation">
            {links.map((item) => (
              <NavLink 
                key={item.path} 
                to={item.path}
                className={({ isActive }) => 
                  `relative text-xs font-semibold transition-all duration-300 hover:text-primary focus:outline-none group whitespace-nowrap ${isActive ? 'text-primary' : 'text-text-main'}`
                }
              >
                {({ isActive }) => (
                  <>
                    {t(item.name, item.hi)}
                    <span className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                  </>
                )}
              </NavLink>
            ))}

            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-primary/25 bg-white/80 hover:bg-primary/10 text-primary-dark text-xs font-bold transition whitespace-nowrap"
              aria-label={lang === 'hi' ? 'Switch language to English' : 'भाषा हिंदी में बदलें'}
            >
              <Globe size={13} className="text-secondary" />
              <span>{lang === 'hi' ? 'EN' : 'हिंदी'}</span>
            </button>

            <Link to="/donations" className="bg-primary hover:bg-primary-dark text-white px-3.5 py-2 rounded-full text-xs font-medium transition flex items-center gap-1.5 shadow-lg hover:shadow-xl hover:-translate-y-0.5 duration-300 whitespace-nowrap" aria-label="Support the Mandir - Donate Now">
              <PhoneCall size={13} /> {t('Donate', 'दान')}
            </Link>
          </nav>

          <div className="xl:hidden flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex items-center gap-1 px-2.5 py-2 min-h-[40px] rounded-full border border-primary/25 bg-white/90 text-primary-dark text-xs font-bold"
              aria-label={lang === 'hi' ? 'Switch language to English' : 'भाषा हिंदी में बदलें'}
            >
              <Globe size={13} className="text-secondary" />
              <span>{lang === 'hi' ? 'EN' : 'हिंदी'}</span>
            </button>
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="text-text-main hover:text-primary transition focus:outline-none p-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-expanded={isOpen}
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="xl:hidden bg-surface border-t border-gray-100 shadow-xl overflow-y-auto max-h-[calc(100vh-80px)]"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {links.map((item) => (
                <NavLink 
                  key={item.path} 
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) => 
                    `block px-3 py-3 rounded-md text-base font-medium ${isActive ? 'bg-primary/10 text-primary' : 'text-text-main hover:bg-gray-50'}`
                  }
                >
                  {t(item.name, item.hi)}
                </NavLink>
              ))}
              <Link 
                to="/donations" 
                onClick={() => setIsOpen(false)}
                className="block px-3 py-4 text-center bg-primary text-white rounded-xl font-bold mt-4"
              >
                {t('Donate Now', 'दान एवं सेवा')}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
