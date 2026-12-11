import React, { useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, PhoneCall, BookOpen, Smartphone } from 'lucide-react';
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
      {/* Top Institutional & Official Connect Bar */}
      <div className="bg-[#F5EFE4] border-b border-[#C39A50]/35 text-[#70253B] text-[11px] font-medium">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between gap-3">
          <div className="hidden md:flex items-center gap-3 min-w-0 truncate">
            <a
              href="https://www.encyclopediaofjainism.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-primary-dark font-semibold transition-colors whitespace-nowrap"
            >
              <BookOpen size={12} className="text-[#C39A50] shrink-0" />
              <span>{t('Encyclopedia of Jainism', 'जैन विश्वकोश (Encyclopedia)')}</span>
            </a>
            <span className="text-[#C39A50]/60">|</span>
            <a
              href="https://play.google.com/store/apps/details?id=com.gyananjali.app&hl=en_IN"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-primary-dark font-semibold transition-colors whitespace-nowrap"
            >
              <Smartphone size={12} className="text-[#C39A50] shrink-0" />
              <span>{t('Gyananjali App', 'ज्ञानांजलि ऐप')}</span>
            </a>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 ml-auto overflow-x-auto no-scrollbar">
            <a
              href="https://www.encyclopediaofjainism.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Encyclopedia of Jainism"
              title="Encyclopedia of Jainism"
              className="md:hidden inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/80 border border-[#C39A50]/40 hover:bg-[#70253B] hover:text-white transition-colors whitespace-nowrap"
            >
              <BookOpen size={11} />
              <span>{t('Encyclopedia', 'विश्वकोश')}</span>
            </a>
            <a
              href="https://play.google.com/store/apps/details?id=com.gyananjali.app&hl=en_IN"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Gyananjali Android App"
              title="Download Gyananjali App on Google Play"
              className="md:hidden inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/80 border border-[#C39A50]/40 hover:bg-[#70253B] hover:text-white transition-colors whitespace-nowrap"
            >
              <Smartphone size={11} />
              <span>{t('Gyananjali App', 'ज्ञानांजलि ऐप')}</span>
            </a>
            <a
              href="https://www.facebook.com/gyanmatimataji"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Official Facebook Page"
              title="Facebook — Ganini Gyanmati Mataji"
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full hover:bg-[#70253B] hover:text-white transition-colors whitespace-nowrap"
            >
              <svg className="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24"><path d="M22.675 0h-21.35C.597 0 0 .597 0 1.326v21.348C0 23.403.597 24 1.326 24h11.495v-9.294H9.691v-3.622h3.13V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116C23.403 24 24 23.403 24 22.674V1.326C24 .597 23.403 0 22.675 0z"/></svg>
              <span className="hidden sm:inline">Facebook</span>
            </a>
            <a
              href="https://www.instagram.com/aaryika__105gyanmati__mataji_"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Official Instagram"
              title="Instagram — Aryika 105 Gyanmati Mataji"
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full hover:bg-[#70253B] hover:text-white transition-colors whitespace-nowrap"
            >
              <svg className="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
              <span className="hidden sm:inline">Instagram</span>
            </a>
            <a
              href="https://www.youtube.com/@ganinigyanmatimataji"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Official YouTube"
              title="YouTube — Ganini Gyanmati Mataji"
              className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full hover:bg-[#70253B] hover:text-white transition-colors whitespace-nowrap"
            >
              <svg className="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              <span className="hidden lg:inline">YouTube</span>
            </a>
            <a
              href="https://whatsapp.com/channel/0029Vb6S9nr5fM5WXz09Uy0p"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Official WhatsApp Channel"
              title="Official WhatsApp Channel"
              className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-emerald-800 hover:bg-emerald-700 hover:text-white transition-colors whitespace-nowrap"
            >
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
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
