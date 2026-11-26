import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, PhoneCall } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const links = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Leaders', path: '/leaders' },
  { name: 'Jambudweep', path: '/jambudweep' },
  { name: 'Virtual Tour', path: '/virtual-tour' },
  { name: 'Jain Library', path: '/jain-library' },
  { name: 'Bhajans & Pravachan', path: '/bhajans' },
  { name: 'Events', path: '/events' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'News', path: '/news' },
  { name: 'Contact', path: '/contact' }
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed w-full z-50 transition-all duration-300 glass-morphism shadow-sm" role="banner">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center gap-3" aria-label="Shri Digambar Jain Atishaya Kshetra, Jambudweep Home">
            <img fetchPriority="high" width="48" height="48" src="/use-assets/logo.jpg" alt="Jambudweep Logo" className="h-12 w-12 object-contain bg-white rounded shadow-md border border-primary/20" />
            <div className="flex flex-col">
              <span className="font-serif font-bold text-lg lg:text-xl xl:text-2xl text-primary-dark leading-tight">Shri Digambar Jain</span>
              <span className="text-[10px] lg:text-xs font-medium tracking-[0.1em] text-text-muted">Atishaya Kshetra, Jambudweep</span>
            </div>
          </Link>
          
          <nav className="hidden xl:flex space-x-4 2xl:space-x-5 items-center" aria-label="Main Navigation">
            {links.map((item) => (
              <NavLink 
                key={item.name} 
                to={item.path}
                className={({ isActive }) => 
                  `relative text-xs 2xl:text-sm font-semibold transition-all duration-300 hover:text-primary focus:outline-none group whitespace-nowrap ${isActive ? 'text-primary' : 'text-text-main'}`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.name}
                    <span className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                  </>
                )}
              </NavLink>
            ))}
            <Link to="/donations" className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-full text-xs 2xl:text-sm font-medium transition flex items-center gap-2 shadow-lg hover:shadow-xl hover:-translate-y-0.5 duration-300 whitespace-nowrap" aria-label="Support the Mandir - Donate Now">
              <PhoneCall size={14} /> Donate
            </Link>
          </nav>

          <div className="xl:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="text-text-main hover:text-primary transition focus:outline-none p-2"
              aria-expanded={isOpen}
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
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
                  key={item.name} 
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) => 
                    `block px-3 py-3 rounded-md text-base font-medium ${isActive ? 'bg-primary/10 text-primary' : 'text-text-main hover:bg-gray-50'}`
                  }
                >
                  {item.name}
                </NavLink>
              ))}
              <Link 
                to="/donations" 
                onClick={() => setIsOpen(false)}
                className="block px-3 py-4 text-center bg-primary text-white rounded-xl font-bold mt-4"
              >
                Donate Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
