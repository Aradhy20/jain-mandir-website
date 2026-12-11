import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, ChevronRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function Footer() {
  const { t, localizedPath } = useLanguage();
  return (
    <footer className="relative bg-gradient-to-b from-[#1c1216] via-[#140c10] to-[#0a0507] text-white overflow-hidden border-t-2 border-secondary/40">
      {/* Subtle atmospheric temple backdrop */}
      <div 
        className="absolute inset-0 opacity-15 bg-cover bg-center pointer-events-none mix-blend-luminosity" 
        style={{ backgroundImage: "url('/use-assets/18.jpg')" }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0507] via-transparent to-[#1c1216]/90 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand & Mission */}
          <div className="space-y-6">
            <div className="flex items-center gap-3.5">
              <div className="p-1.5 bg-white/10 backdrop-blur-md rounded-xl border border-secondary/30 shadow-lg shrink-0">
                <img width="42" height="42" src="/use-assets/logo.jpg" alt="Jambudweep Logo" className="h-10 w-10 object-contain rounded" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-2xl tracking-wide text-white drop-shadow">
                  Jambu<span className="text-secondary font-medium">dweep</span>
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-secondary font-semibold">Hastinapur Kshetra</span>
              </div>
            </div>
            <p className="text-gray-300/85 text-sm leading-relaxed">
              {t(
                'Dedicated to preserving the eternal principles of Jainism: Ahimsa (non-violence), Anekantavada (many-sidedness), and Aparigraha (non-attachment). Join us in our spiritual journey.',
                'जैन धर्म के शाश्वत सिद्धांतों—अहिंसा, अनेकांतवाद और अपरिग्रह—तथा जैन ब्रह्मांड विज्ञान के संरक्षण व प्रचार के लिए समर्पित पावन तीर्थ।'
              )}
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <a 
                href="https://www.youtube.com/@ganinigyanmatimataji" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="Official YouTube Channel"
                title="Ganini Gyanmati Mataji Official YouTube Channel"
                className="inline-flex items-center gap-2 px-3.5 h-9 rounded-xl bg-white/5 border border-white/10 text-xs font-medium text-gray-300 hover:bg-secondary hover:text-gray-950 hover:border-secondary transition-all shadow-sm"
              >
                <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                <span>Official YouTube</span>
              </a>
              <a 
                href="https://whatsapp.com/channel/0029Vb6S9nr5fM5WXz09Uy0p" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="Official WhatsApp Channel"
                title="Jambudweep Hastinapur Official WhatsApp Channel"
                className="inline-flex items-center gap-2 px-3.5 h-9 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-xs font-medium text-emerald-200 hover:bg-emerald-500 hover:text-white hover:border-emerald-400 transition-all shadow-sm"
              >
                <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24"><path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.391c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.016-1.297-4.984-4.344-5.141-4.547-.141-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.297.609-.375.813-.375h.578c.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.094.203-.156.328-.313.5-.156.172-.328.391-.469.516-.156.156-.313.328-.141.625.188.297.813 1.344 1.75 2.172 1.203 1.078 2.219 1.406 2.516 1.563.297.156.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.156.281.094 1.766.828 2.063.984.297.156.5.234.578.359.078.125.078.734-.172 1.438z"/></svg>
                <span>{t('WhatsApp Channel', 'व्हाट्सऐप चैनल')}</span>
              </a>
              <a
                href="https://www.youtube.com/@BharatGauravGyanmatiMataji"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 h-9 rounded-xl bg-white/5 border border-white/10 text-xs font-medium text-gray-300 hover:bg-secondary hover:text-gray-950 transition-all"
              >
                <span>Bharat Gaurav YouTube</span>
              </a>
              <a
                href="https://ayodhyajaintirth.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 h-9 rounded-xl bg-white/5 border border-white/10 text-xs font-medium text-gray-300 hover:bg-secondary hover:text-gray-950 transition-all"
              >
                <span>Ayodhya Tirth</span>
              </a>
              <a
                href="https://www.encyclopediaofjainism.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 h-9 rounded-xl bg-white/5 border border-white/10 text-xs font-medium text-gray-300 hover:bg-secondary hover:text-gray-950 transition-all"
              >
                <span>{t('Encyclopedia of Jainism', 'जैन विश्वकोश')}</span>
              </a>
              <a
                href="https://play.google.com/store/apps/details?id=com.gyananjali.app&hl=en_IN"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Gyananjali App on Google Play"
                title="Download Gyananjali App on Google Play"
                className="inline-flex items-center gap-1.5 px-3 h-9 rounded-xl bg-amber-500/15 border border-amber-400/30 text-xs font-medium text-amber-200 hover:bg-secondary hover:text-gray-950 hover:border-secondary transition-all shadow-sm"
              >
                <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24"><path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z"/></svg>
                <span>{t('Gyananjali App', 'ज्ञानांजलि ऐप')}</span>
              </a>
              <a
                href="https://www.facebook.com/gyanmatimataji"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Official Facebook Page"
                title="Facebook — Ganini Gyanmati Mataji"
                className="inline-flex items-center gap-1.5 px-3 h-9 rounded-xl bg-white/5 border border-white/10 text-xs font-medium text-gray-300 hover:bg-secondary hover:text-gray-950 hover:border-secondary transition-all shadow-sm"
              >
                <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24"><path d="M22.675 0h-21.35C.597 0 0 .597 0 1.326v21.348C0 23.403.597 24 1.326 24h11.495v-9.294H9.691v-3.622h3.13V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116C23.403 24 24 23.403 24 22.674V1.326C24 .597 23.403 0 22.675 0z"/></svg>
                <span>Facebook</span>
              </a>
              <a
                href="https://www.instagram.com/aaryika__105gyanmati__mataji_"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Official Instagram"
                title="Instagram — Aryika 105 Gyanmati Mataji"
                className="inline-flex items-center gap-1.5 px-3 h-9 rounded-xl bg-white/5 border border-white/10 text-xs font-medium text-gray-300 hover:bg-secondary hover:text-gray-950 hover:border-secondary transition-all shadow-sm"
              >
                <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
                <span>Instagram</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="font-serif font-bold text-lg text-white mb-6 relative inline-block after:content-[''] after:absolute after:w-10 after:h-0.5 after:bg-secondary after:bottom-0 after:left-0 after:-mb-2 tracking-wide">
              {t('Quick Links', 'त्वरित लिंक')}
            </h2>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to={localizedPath('/learn')} className="group flex items-center text-gray-300/80 hover:text-secondary transition-colors duration-200">
                  <ChevronRight size={14} className="text-secondary/60 mr-2 group-hover:translate-x-1 transition-transform duration-200 shrink-0" />
                  <span>{t('Jain Learning Centre', 'जैन ज्ञान केंद्र')}</span>
                </Link>
              </li>
              <li>
                <Link to={localizedPath('/pilgrim-guide')} className="group flex items-center text-gray-300/80 hover:text-secondary transition-colors duration-200">
                  <ChevronRight size={14} className="text-secondary/60 mr-2 group-hover:translate-x-1 transition-transform duration-200 shrink-0" />
                  <span>{t('Pilgrim & Visitor Guide', 'यात्री मार्गदर्शिका')}</span>
                </Link>
              </li>
              <li>
                <Link to={localizedPath('/about')} className="group flex items-center text-gray-300/80 hover:text-secondary transition-colors duration-200">
                  <ChevronRight size={14} className="text-secondary/60 mr-2 group-hover:translate-x-1 transition-transform duration-200 shrink-0" />
                  <span>{t('About Our Temple', 'संस्थान परिचय')}</span>
                </Link>
              </li>
              <li>
                <Link to={localizedPath('/virtual-tour')} className="group flex items-center text-gray-300/80 hover:text-secondary transition-colors duration-200">
                  <ChevronRight size={14} className="text-secondary/60 mr-2 group-hover:translate-x-1 transition-transform duration-200 shrink-0" />
                  <span>{t('Virtual Tour', 'वर्चुअल दर्शन')}</span>
                </Link>
              </li>
              <li>
                <Link to={localizedPath('/jain-library')} className="group flex items-center text-gray-300/80 hover:text-secondary transition-colors duration-200">
                  <ChevronRight size={14} className="text-secondary/60 mr-2 group-hover:translate-x-1 transition-transform duration-200 shrink-0" />
                  <span>{t('Jain Knowledge Library', 'जैन ज्ञान पुस्तकालय')}</span>
                </Link>
              </li>
              <li>
                <Link to={localizedPath('/donations')} className="group flex items-center text-gray-300/80 hover:text-secondary transition-colors duration-200">
                  <ChevronRight size={14} className="text-secondary/60 mr-2 group-hover:translate-x-1 transition-transform duration-200 shrink-0" />
                  <span>{t('Seva & Support', 'दान एवं सेवा')}</span>
                </Link>
              </li>
              <li>
                <Link to={localizedPath('/sister-sites')} className="group flex items-center text-gray-300/80 hover:text-secondary transition-colors duration-200">
                  <ChevronRight size={14} className="text-secondary/60 mr-2 group-hover:translate-x-1 transition-transform duration-200 shrink-0" />
                  <span>{t('Sister Tirth Sites', 'सहयोगी तीर्थ क्षेत्र')}</span>
                </Link>
              </li>
              <li>
                <a
                  href="https://maps.google.com/?q=Jambudweep+Hastinapur+Uttar+Pradesh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center text-secondary hover:text-amber-300 font-semibold transition-colors duration-200"
                >
                  <ChevronRight size={14} className="text-secondary mr-2 group-hover:translate-x-1 transition-transform duration-200 shrink-0" />
                  <span>{t('Get Location (Google Maps)', 'गूगल मैप्स लोकेशन')}</span>
                </a>
              </li>
              <li>
                <Link to={localizedPath('/contact')} className="group flex items-center text-gray-300/80 hover:text-secondary transition-colors duration-200">
                  <ChevronRight size={14} className="text-secondary/60 mr-2 group-hover:translate-x-1 transition-transform duration-200 shrink-0" />
                  <span>{t('Contact Us', 'संपर्क करें')}</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Darshan Timings */}
          <div>
            <h2 className="font-serif font-bold text-lg text-white mb-6 relative inline-block after:content-[''] after:absolute after:w-10 after:h-0.5 after:bg-secondary after:bottom-0 after:left-0 after:-mb-2 tracking-wide">
              {t('Darshan Timings', 'दर्शन समय')}
            </h2>
            <ul className="space-y-3 text-sm">
              <li className="flex justify-between items-center bg-white/[0.04] px-3.5 py-2.5 rounded-xl border border-white/5">
                <span className="text-gray-300 font-medium">{t('Morning Darshan', 'प्रातः दर्शन')}</span>
                <span className="font-semibold text-white tracking-wide">05:30 AM - 12:00 PM</span>
              </li>
              <li className="flex justify-between items-center bg-white/[0.04] px-3.5 py-2.5 rounded-xl border border-white/5">
                <span className="text-gray-300 font-medium">{t('Evening Darshan', 'सायंकालीन दर्शन')}</span>
                <span className="font-semibold text-white tracking-wide">02:00 PM - 06:00 PM</span>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h2 className="font-serif font-bold text-lg text-white mb-6 relative inline-block after:content-[''] after:absolute after:w-10 after:h-0.5 after:bg-secondary after:bottom-0 after:left-0 after:-mb-2 tracking-wide">
              {t('Contact Info', 'संपर्क सूत्र')}
            </h2>
            <ul className="space-y-4 text-sm text-gray-300/90">
              <li className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-secondary/15 flex items-center justify-center text-secondary border border-secondary/30 shrink-0 mt-0.5 shadow-sm">
                  <MapPin size={16} />
                </div>
                <span className="leading-relaxed">Jain Temple Road, Hastinapur, Meerut, Uttar Pradesh - 250404</span>
              </li>
              <li className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-secondary/15 flex items-center justify-center text-secondary border border-secondary/30 shrink-0 mt-0.5 shadow-sm">
                  <Phone size={16} />
                </div>
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  <a href="tel:+919520554138" className="hover:text-secondary transition-colors font-medium">+91-9520554138</a>
                  <a href="tel:+919520554164" className="hover:text-secondary transition-colors font-medium">+91-9520554164</a>
                  <a href="tel:+919520554171" className="hover:text-secondary transition-colors font-medium">+91-9520554171</a>
                  <a href="tel:+919520554172" className="hover:text-secondary transition-colors font-medium">+91-9520554172</a>
                </div>
              </li>
              <li className="flex items-center gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-secondary/15 flex items-center justify-center text-secondary border border-secondary/30 shrink-0 shadow-sm">
                  <Mail size={16} />
                </div>
                <a href="mailto:jambudweeptirth@gmail.com" className="hover:text-secondary transition-colors break-all">
                  jambudweeptirth@gmail.com
                </a>
              </li>
            </ul>
          </div>

        </div>
      </div>
      
      {/* Bottom Bar */}
      <div className="border-t border-white/10 bg-black/40 py-5 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-xs text-center md:text-left">
            &copy; {new Date().getFullYear()} {t('Shri Digambar Jain Atishaya Kshetra, Jambudweep. All Rights Reserved.', 'श्री दिगम्बर जैन अतिशय क्षेत्र, जम्बूद्वीप। सर्वाधिकार सुरक्षित।')}
          </p>
          <div className="flex space-x-6 text-xs text-gray-400">
            <Link to={localizedPath('/privacy-policy')} className="hover:text-secondary transition-colors">{t('Privacy Policy', 'गोपनीयता नीति')}</Link>
            <span className="text-gray-700">•</span>
            <Link to={localizedPath('/terms')} className="hover:text-secondary transition-colors">{t('Terms of Service', 'सेवा की शर्तें')}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
