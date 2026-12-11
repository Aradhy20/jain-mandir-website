import React, { useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, PhoneCall } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { getLocalizedPath } from '../../utils/bilingualRoutes';
import AnnouncementTicker from './AnnouncementTicker';

const links = [
  { name: 'Home', hi: 'मुख्य पृष्ठ', path: '/' },
  { name: 'About', hi: 'परिचय', path: '/about' },
  { name: 'Leaders', hi: 'संत परिचय', path: '/leaders' },
  { name: 'Jambudweep', hi: 'जम्बूद्वीप', path: '/jambudweep' },
  { name: 'Virtual Tour', hi: 'वर्चुअल दर्शन', path: '/virtual-tour' },
  { name: 'Sister Sites', hi: 'सहयोगी तीर्थ', path: '/sister-sites' },
  { name: 'Learn', hi: 'ज्ञान केंद्र', path: '/learn' },
  { name: 'Jain Library', hi: 'पुस्तकालय', path: '/jain-library' },
  { name: 'Bhajans', hi: 'भजन', path: '/bhajans' },
  { name: 'Events', hi: 'कार्यक्रम', path: '/events' },
  { name: 'Gallery', hi: 'चित्र दीर्घा', path: '/gallery' },
  { name: 'Contact', hi: 'संपर्क', path: '/contact' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const { lang, t, localizedPath, rememberLang } = useLanguage();
  const location = useLocation();
  const enHref = getLocalizedPath(location.pathname, 'en');
  const hiHref = getLocalizedPath(location.pathname, 'hi');

  return (
    <header className="fixed top-0 w-full z-50 transition-all duration-300 shadow-sm" role="banner">
      <AnnouncementTicker />
      <div className="glass-morphism">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20 gap-2">
          <Link to={localizedPath('/')} className="flex items-center gap-2 sm:gap-3 min-w-0 shrink-0" aria-label="Shri Digambar Jain Atishaya Kshetra, Jambudweep Home">
            <img fetchPriority="high" width="48" height="48" src="/use-assets/logo.jpg" alt="Jambudweep Logo" className="h-10 w-10 sm:h-12 sm:w-12 shrink-0 object-contain bg-white rounded shadow-md border border-primary/20" />
            <div className="flex flex-col min-w-0">
              <span className="font-serif font-bold text-base sm:text-lg text-primary-dark leading-tight whitespace-nowrap">
                {t('Shri Digambar Jain', 'श्री दिगम्बर जैन')}
              </span>
              <span className="text-[10px] sm:text-xs font-medium tracking-[0.04em] text-text-muted whitespace-nowrap">
                {t('Atishaya Kshetra, Jambudweep', 'अतिशय क्षेत्र, जम्बूद्वीप')}
              </span>
            </div>
          </Link>
          
          <nav className="hidden xl:flex space-x-2.5 2xl:space-x-3 items-center" aria-label="Main Navigation">
            {links.map((item) => (
              <NavLink 
                key={item.path} 
                to={localizedPath(item.path)}
                end={item.path === '/'}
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

            {/* URL-based Bilingual Switcher */}
            <div className="inline-flex items-center rounded-full border border-[#C39A50]/60 bg-white/90 p-0.5 text-[11px] font-bold shrink-0" role="group" aria-label="Language switcher">
              <Link
                to={enHref}
                hrefLang="en-IN"
                onClick={() => rememberLang('en')}
                className={`px-2 py-1 rounded-full transition ${lang === 'en' ? 'bg-[#70253B] text-white' : 'text-[#70253B] hover:bg-[#F5EFE4]'}`}
              >
                EN
              </Link>
              <Link
                to={hiHref}
                hrefLang="hi-IN"
                onClick={() => rememberLang('hi')}
                className={`px-2 py-1 rounded-full transition ${lang === 'hi' ? 'bg-[#70253B] text-white' : 'text-[#70253B] hover:bg-[#F5EFE4]'}`}
              >
                हिंदी
              </Link>
            </div>

            <Link to={localizedPath('/donations')} className="bg-primary hover:bg-primary-dark text-white px-3.5 py-2 rounded-full text-xs font-medium transition flex items-center gap-1.5 shadow-lg hover:shadow-xl hover:-translate-y-0.5 duration-300 whitespace-nowrap" aria-label="Support the Mandir - Donate Now">
              <PhoneCall size={13} /> {t('Donate', 'दान')}
            </Link>
          </nav>

          <div className="xl:hidden flex items-center gap-1.5 shrink-0">
            <div className="inline-flex items-center rounded-full border border-[#C39A50]/60 bg-white/90 p-0.5 text-[11px] font-bold" role="group" aria-label="Mobile language switcher">
              <Link
                to={enHref}
                hrefLang="en-IN"
                onClick={() => rememberLang('en')}
                className={`px-2 py-1 rounded-full ${lang === 'en' ? 'bg-[#70253B] text-white' : 'text-[#70253B]'}`}
              >
                EN
              </Link>
              <Link
                to={hiHref}
                hrefLang="hi-IN"
                onClick={() => rememberLang('hi')}
                className={`px-2 py-1 rounded-full ${lang === 'hi' ? 'bg-[#70253B] text-white' : 'text-[#70253B]'}`}
              >
                हिं
              </Link>
            </div>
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
                  to={localizedPath(item.path)}
                  end={item.path === '/'}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) => 
                    `block px-3 py-3 rounded-md text-base font-medium ${isActive ? 'bg-primary/10 text-primary' : 'text-text-main hover:bg-gray-50'}`
                  }
                >
                  {t(item.name, item.hi)}
                </NavLink>
              ))}
              <Link 
                to={localizedPath('/donations')} 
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
