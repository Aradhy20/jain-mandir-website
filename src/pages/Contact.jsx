import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Mail, Globe, Send, CheckCircle } from 'lucide-react';
import { useDocumentMeta } from '../utils/seo';
import { useLanguage } from '../context/LanguageContext';

export default function Contact() {
  const { t, lang } = useLanguage();
  useDocumentMeta({
    title: t(
      'Contact & Visit Jambudweep Hastinapur — Address, Timings & Inquiry',
      'संपर्क करें — श्री दिगम्बर जैन अतिशय क्षेत्र जम्बूद्वीप, हस्तिनापुर'
    ),
    description: t(
      'Plan your pilgrimage to Shri Digambar Jain Atishaya Kshetra, Jambudweep Hastinapur. Find Ashram phone numbers, address, and send an inquiry.',
      'जम्बूद्वीप हस्तिनापुर की यात्रा हेतु कार्यालय संपर्क सूत्र, पता और पूछताछ संदेश भेजें।'
    ),
    canonicalUrl: lang === 'hi'
      ? 'https://jambudweephastinapur.com/hi/sampark'
      : 'https://jambudweephastinapur.com/en/contact',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage('');
    
    const formData = new FormData(e.target);
    const visitorsRaw = formData.get('visitors_count');
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      phone: formData.get('phone') || undefined,
      visitors_count: visitorsRaw ? Number(visitorsRaw) : undefined,
      visit_date: formData.get('visit_date') || undefined,
      visit_purpose: formData.get('visit_purpose') || undefined,
      message: formData.get('message'),
      website: formData.get('website') || '',
    };

    try {
      const apiBase = import.meta.env.VITE_API_URL || '/api';
      const response = await fetch(`${apiBase}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSubmitted(true);
      } else {
        const errorData = await response.json().catch(() => null);
        setErrorMessage(errorData?.message || 'Failed to send message. Please verify your input or try again shortly.');
      }
    } catch (err) {
      console.error(err);
      setErrorMessage('Unable to connect to the server. Please check your network connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-32 pb-24 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs mb-4 block">{t('Visit Us', 'संपर्क सूत्र')}</span>
          <h1 className="text-4xl md:text-5xl font-bold text-text-main mb-6 font-serif">{t('Get in Touch', 'संस्थान से संपर्क करें')}</h1>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            {t('Plan your spiritual journey to Jambudweep, Hastinapur.', 'जम्बूद्वीप हस्तिनापुर की अपनी आध्यात्मिक यात्रा एवं आवास व्यवस्था हेतु संपर्क करें।')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-6 md:p-10 rounded-3xl md:rounded-[3rem] shadow-sm border border-gray-100 space-y-8"
          >
            <div className="flex gap-6">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                <MapPin className="text-primary" size={28} />
              </div>
              <div>
                <h4 className="text-xl font-bold text-text-main mb-2">Location</h4>
                <p className="text-text-muted leading-relaxed">
                  Shri Digambar Jain Atishaya Kshetra, Jambudweep<br/>
                  Jain Temple Road, Hastinapur,<br/>
                  District Meerut, Uttar Pradesh<br/>
                  PIN - 250404, India
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                <Phone className="text-primary" size={28} />
              </div>
              <div>
                <h4 className="text-xl font-bold text-text-main mb-2">Contact Numbers</h4>
                <p className="text-text-muted leading-relaxed">
                  Landline: (01233) 280184, 280236<br/>
                  Main Office: +91 121 281846<br/>
                  Mobile:{' '}
                  <a href="tel:+919520554138" className="hover:text-primary font-medium">+91-9520554138</a>,{' '}
                  <a href="tel:+919520554164" className="hover:text-primary font-medium">+91-9520554164</a>,{' '}
                  <a href="tel:+919520554171" className="hover:text-primary font-medium">+91-9520554171</a>,{' '}
                  <a href="tel:+919520554172" className="hover:text-primary font-medium">+91-9520554172</a>
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                <Globe className="text-primary" size={28} />
              </div>
              <div>
                <h4 className="text-xl font-bold text-text-main mb-2">Digital Presence</h4>
                <div className="space-y-1">
                  <a href="https://jambudweephastinapur.com" className="block text-primary hover:underline">jambudweephastinapur.com</a>
                  <a href="https://www.encyclopediaofjainism.com" target="_blank" rel="noopener noreferrer" className="block text-primary hover:underline">www.encyclopediaofjainism.com</a>
                  <a href="https://whatsapp.com/channel/0029Vb6S9nr5fM5WXz09Uy0p" target="_blank" rel="noopener noreferrer" className="block text-emerald-700 font-semibold hover:underline">Official WhatsApp Channel &rarr;</a>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2 pt-4 border-t border-gray-100">
              <div className="flex items-center gap-4">
                <Mail className="text-primary shrink-0" size={20} />
                <a href="mailto:jambudweeptirth@gmail.com" className="text-text-muted text-sm hover:text-primary transition-colors">
                  jambudweeptirth@gmail.com
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-surface p-6 md:p-10 rounded-3xl md:rounded-[3rem] shadow-xl border border-primary/5"
          >
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <h3 className="text-2xl font-bold text-text-main mb-2 font-serif">{t('Pilgrim & Visitor Enquiry', 'यात्री एवं दर्शन पूछताछ')}</h3>
                  <p className="text-xs text-text-muted mb-6">
                    {t(
                      'Submit your visit or stay enquiry below. Our Ashram office will contact you — this form is an enquiry request, not an automatic room confirmation.',
                      'यात्रा या धर्मशाला आवास संबंधी पूछताछ के लिए नीचे विवरण भरें। यह केवल पूछताछ अनुरोध है; कक्ष आवंटन कार्यालय पुष्टि के बाद होता है।'
                    )}
                  </p>

                  {/* Honeypot field for spam protection */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-semibold text-text-main mb-2">{t('Full Name', 'पूरा नाम')} *</label>
                      <input 
                        id="contact-name"
                        required 
                        name="name"
                        type="text"
                        autoComplete="name"
                        className="w-full px-5 py-3.5 rounded-2xl border border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/5 transition outline-none" 
                        placeholder={t('Your Full Name', 'आपका पूरा नाम')}
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="block text-sm font-semibold text-text-main mb-2">{t('Mobile Number', 'मोबाइल नंबर')}</label>
                      <input 
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        className="w-full px-5 py-3.5 rounded-2xl border border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/5 transition outline-none" 
                        placeholder="+91 98XXXXXXXX"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-email" className="block text-sm font-semibold text-text-main mb-2">{t('Email Address', 'ईमेल पता')} *</label>
                      <input 
                        id="contact-email"
                        required 
                        name="email"
                        type="email"
                        autoComplete="email"
                        className="w-full px-5 py-3.5 rounded-2xl border border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/5 transition outline-none" 
                        placeholder="email@example.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-visitors" className="block text-sm font-semibold text-text-main mb-2">{t('Number of Visitors', 'यात्रियों की संख्या')}</label>
                      <input 
                        id="contact-visitors"
                        name="visitors_count"
                        type="number"
                        min="1"
                        max="500"
                        className="w-full px-5 py-3.5 rounded-2xl border border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/5 transition outline-none" 
                        placeholder="e.g. 4"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-date" className="block text-sm font-semibold text-text-main mb-2">{t('Expected Visit Date', 'संभावित यात्रा तिथि')}</label>
                      <input 
                        id="contact-date"
                        name="visit_date"
                        type="date"
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full px-5 py-3.5 rounded-2xl border border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/5 transition outline-none" 
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-purpose" className="block text-sm font-semibold text-text-main mb-2">{t('Visit Purpose', 'यात्रा का उद्देश्य')}</label>
                      <select
                        id="contact-purpose"
                        name="visit_purpose"
                        className="w-full px-5 py-3.5 rounded-2xl border border-gray-200 bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 transition outline-none"
                      >
                        <option value="General Enquiry">{t('General Enquiry', 'सामान्य पूछताछ')}</option>
                        <option value="Darshan & Pooja">{t('Darshan & Pooja', 'दर्शन एवं पूजन')}</option>
                        <option value="Dharamshala Stay Enquiry">{t('Dharamshala Stay Enquiry', 'धर्मशाला आवास पूछताछ')}</option>
                        <option value="Group Yatra / School Visit">{t('Group Yatra / School Visit', 'सामूहिक यात्रा / शैक्षणिक भ्रमण')}</option>
                        <option value="Event / Vidhan Enquiry">{t('Event / Vidhan Enquiry', 'विधान / कार्यक्रम पूछताछ')}</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-semibold text-text-main mb-2">{t('Message', 'संदेश')} *</label>
                    <textarea 
                      id="contact-message"
                      required 
                      rows="4" 
                      name="message"
                      className="w-full px-5 py-3.5 rounded-2xl border border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/5 transition outline-none resize-none" 
                      placeholder={t('How can we help you?', 'कृपया अपनी यात्रा या पूछताछ का विवरण लिखें...')}
                    ></textarea>
                  </div>

                  {errorMessage && (
                    <div className="p-4 bg-red-50 border border-red-200 text-red-600 rounded-2xl text-sm" role="alert">
                      {errorMessage}
                    </div>
                  )}

                  <button 
                    disabled={loading}
                    type="submit" 
                    className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-5 rounded-2xl shadow-lg hover:shadow-2xl transition-all flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50"
                  >
                    {loading ? (
                      <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                    ) : (
                      <>
                        <Send size={20} />
                        {t('Send Enquiry', 'पूछताछ भेजें')}
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center py-12"
                >
                  <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-8">
                    <CheckCircle size={48} />
                  </div>
                  <h3 className="text-3xl font-bold text-text-main mb-4 font-serif">{t('Enquiry Sent!', 'पूछताछ प्राप्त हुई!')}</h3>
                  <p className="text-text-muted mb-10 leading-relaxed">
                    {t('Thank you for reaching out. Our Ashram office will review your enquiry and get back to you shortly.', 'संपर्क करने के लिए धन्यवाद। संस्थान कार्यालय शीघ्र ही आपसे संपर्क करेगा।')}
                  </p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="text-primary font-bold hover:underline"
                  >
                    {t('Send another enquiry', 'एक और पूछताछ भेजें')}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Full Width Map Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl md:rounded-[4rem] overflow-hidden shadow-2xl border-4 border-white h-[450px]"
        >
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3487.653456789!2d78.0075343!3d29.1643924!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390b8bfad21438b9%3A0x4ade9850fb6729e8!2sDigamber%20Jain%20Mandir%20-%20Jambu%20Dweep%20Rachna!5e0!3m2!1sen!2sin!4v1714900000000!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </motion.div>
      </div>
    </div>
  );
}
