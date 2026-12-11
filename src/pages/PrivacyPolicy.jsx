import React from 'react';
import { Shield } from 'lucide-react';
import { useDocumentMeta } from '../utils/seo';
import { useLanguage } from '../context/LanguageContext';

export default function PrivacyPolicy() {
  const { t, lang } = useLanguage();
  useDocumentMeta({
    title: t(
      'Privacy Policy — Shri Digambar Jain Atishaya Kshetra, Jambudweep Hastinapur',
      'गोपनीयता नीति — श्री दिगम्बर जैन अतिशय क्षेत्र जम्बूद्वीप, हस्तिनापुर'
    ),
    description: t(
      'Privacy Policy for jambudweephastinapur.com explaining how contact inquiries, newsletter or Ashram communication, and browser data are handled.',
      'jambudweephastinapur.com की गोपनीयता नीति, यात्री पूछताछ और वेबसाइट डेटा सुरक्षा की जानकारी।'
    ),
    canonicalUrl: lang === 'hi'
      ? 'https://jambudweephastinapur.com/hi/privacy-policy'
      : 'https://jambudweephastinapur.com/en/privacy-policy',
  });

  return (
    <div className="pt-32 pb-24 bg-background min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
            <Shield size={14} />
            <span>{t('Legal & Privacy', 'विधिक एवं गोपनीयता')}</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-text-main">{t('Privacy Policy', 'गोपनीयता नीति')}</h1>
          <p className="text-sm text-text-muted">{t('Last updated: December 11, 2026', 'अंतिम अद्यतन: ११ दिसंबर २०२६')}</p>

          <section className="space-y-2">
            <h2 className="text-xl font-serif font-bold text-text-main">{t('1. Who We Are', '१. हमारा परिचय')}</h2>
            <p className="text-text-muted leading-relaxed text-sm md:text-base">
              {t(
                'This website (jambudweephastinapur.com) is operated for Shri Digambar Jain Atishaya Kshetra, Jambudweep, Hastinapur (District Meerut, Uttar Pradesh – 250404, India), managed by Shri Digambar Jain Trilok Shodh Sansthan.',
                'यह आधिकारिक वेबसाइट (jambudweephastinapur.com) श्री दिगम्बर जैन अतिशय क्षेत्र, जम्बूद्वीप, हस्तिनापुर (जिला मेरठ, उत्तर प्रदेश - २५०४०४) के लिए श्री दिगम्बर जैन त्रिलोक शोध संस्थान द्वारा संचालित है।'
              )}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-serif font-bold text-text-main">{t('2. Information You Provide', '२. आपके द्वारा दी गई जानकारी')}</h2>
            <p className="text-text-muted leading-relaxed text-sm md:text-base">
              {t(
                'When you submit an enquiry through our Contact page, we collect your name, mobile number, email address, visit details, and message solely to respond to your pilgrimage, accommodation, or institutional inquiry. We do not sell, rent, or trade visitor contact information with third parties.',
                'संपर्क पृष्ठ के माध्यम से पूछताछ भेजते समय आपका नाम, मोबाइल नंबर, ईमेल, यात्रा विवरण एवं संदेश केवल आपकी तीर्थयात्रा या आवास सहायता हेतु उपयोग किए जाते हैं। हम किसी तीसरे पक्ष को व्यक्तिगत जानकारी साझा या विक्रय नहीं करते।'
              )}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-serif font-bold text-text-main">{t('3. Donations & Financial Information', '३. दान एवं वित्तीय जानकारी')}</h2>
            <p className="text-text-muted leading-relaxed text-sm md:text-base">
              {t(
                'This website does not process credit card or debit card gateway transactions directly on the site. Verified institutional bank/UPI details are displayed on the Donations page for direct bank transfer.',
                'यह वेबसाइट सीधे कार्ड पेमेंट गेटवे प्रोसेस नहीं करती। दान एवं सेवा हेतु अधिकृत बैंक और यूपीआई विवरण दान पृष्ठ पर उपलब्ध हैं।'
              )}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-serif font-bold text-text-main">{t('4. Embedded Media & External Links', '४. एम्बेडेड मीडिया एवं बाहरी लिंक')}</h2>
            <p className="text-text-muted leading-relaxed text-sm md:text-base">
              {t(
                'Our Bhajans & Pravachan section uses privacy-enhanced YouTube embeds (youtube-nocookie.com), and our Jain Digital Knowledge Library links to external repositories such as Jainebooks and Encyclopedia of Jainism. Visiting those external sites is governed by their respective privacy policies.',
                'हमारे भजन एवं प्रवचन अनुभाग में प्राइवेसी-संरक्षित यूट्यूब एम्बेड (youtube-nocookie.com) का उपयोग होता है तथा डिजिटल ज्ञान पुस्तकालय से बाहरी शोध पोर्टल्स के लिंक दिए गए हैं।'
              )}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-serif font-bold text-text-main">{t('5. Contact for Privacy Inquiries', '५. गोपनीयता संबंधी संपर्क')}</h2>
            <p className="text-text-muted leading-relaxed text-sm md:text-base">
              {t('To request correction or deletion of an inquiry you submitted, contact the Ashram office at ', 'अपने भेजे गए संदेश में सुधार या हटाने हेतु आश्रम कार्यालय से संपर्क करें: ')}
              <a href="mailto:jambudweeptirth@gmail.com" className="text-primary font-semibold hover:underline">jambudweeptirth@gmail.com</a> {t('or call', 'या कॉल करें')} <a href="tel:+919520554138" className="text-primary font-semibold hover:underline">+91-9520554138</a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
