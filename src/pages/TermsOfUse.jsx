import React from 'react';
import { FileText } from 'lucide-react';
import { useDocumentMeta } from '../utils/seo';
import { useLanguage } from '../context/LanguageContext';

export default function TermsOfUse() {
  const { t, lang } = useLanguage();
  useDocumentMeta({
    title: t(
      'Terms of Service — Shri Digambar Jain Atishaya Kshetra, Jambudweep Hastinapur',
      'सेवा की शर्तें — श्री दिगम्बर जैन अतिशय क्षेत्र जम्बूद्वीप, हस्तिनापुर'
    ),
    description: t(
      'Terms of Service and content usage guidelines for jambudweephastinapur.com and the Jain Digital Knowledge Library.',
      'jambudweephastinapur.com और जैन डिजिटल ज्ञान पुस्तकालय के उपयोग की शर्तें एवं दिशानिर्देश।'
    ),
    canonicalUrl: lang === 'hi'
      ? 'https://jambudweephastinapur.com/hi/terms'
      : 'https://jambudweephastinapur.com/en/terms',
  });

  return (
    <div className="pt-32 pb-24 bg-background min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
            <FileText size={14} />
            <span>{t('Terms & Guidelines', 'नियम एवं शर्तें')}</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-text-main">{t('Terms of Service', 'सेवा की शर्तें')}</h1>
          <p className="text-sm text-text-muted">{t('Last updated: December 11, 2026', 'अंतिम अद्यतन: ११ दिसंबर २०२६')}</p>

          <section className="space-y-2">
            <h2 className="text-xl font-serif font-bold text-text-main">{t('1. Acceptance of Terms', '१. शर्तों की स्वीकृति')}</h2>
            <p className="text-text-muted leading-relaxed text-sm md:text-base">
              {t(
                'By accessing jambudweephastinapur.com, you agree to use this website respectfully and solely for informational, educational, devotional, and pilgrimage-planning purposes.',
                'jambudweephastinapur.com का उपयोग करके आप इस पोर्टल का सम्मानपूर्वक तथा केवल धार्मिक, शैक्षणिक, भक्ति एवं तीर्थयात्रा जानकारी के उद्देश्य से उपयोग करने की सहमति देते हैं।'
              )}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-serif font-bold text-text-main">{t('2. Jain Digital Knowledge Library & Copyright', '२. डिजिटल ज्ञान पुस्तकालय एवं कॉपीराइट')}</h2>
            <p className="text-text-muted leading-relaxed text-sm md:text-base">
              {t(
                'Bibliographic records and literary works authored by Pujya Ganini Pramukh Aryika Shri 105 Gyanmati Mataji and published by Digambar Jain Trilok Shodh Sansthan / Veer Gyanoday Granthmala are provided for personal study and non-commercial scholarly reference. Authorized PDFs, where released, may not be commercially redistributed without written permission from the rights holder.',
                'परम पूज्य गणिनी प्रमुख आर्यिका श्री १०५ ज्ञानमती माताजी द्वारा रचित एवं दिगम्बर जैन त्रिलोक शोध संस्थान द्वारा प्रकाशित ग्रंथ केवल व्यक्तिगत स्वाध्याय व शोध संदर्भ हेतु उपलब्ध हैं। बिना लिखित अनुमति के व्यावसायिक पुनर्वितरण वर्जित है।'
              )}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-serif font-bold text-text-main">{t('3. Darshan Timings & Event Schedules', '३. दर्शन समय एवं कार्यक्रम')}</h2>
            <p className="text-text-muted leading-relaxed text-sm md:text-base">
              {t(
                'Temple darshan hours, festival schedules, and guest house availability may change during major Panchkalyanak or Paryushan events. Visitors are encouraged to confirm travel plans with the Ashram office prior to arrival.',
                'प्रमुख पर्वों एवं पंचकल्याणक महोत्सवों के समय दर्शन समय व आवास उपलब्धता में परिवर्तन संभव है। कृपया यात्रा से पूर्व कार्यालय से पुष्टि करें।'
              )}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-serif font-bold text-text-main">{t('4. External Links', '४. बाहरी वेबसाइट लिंक')}</h2>
            <p className="text-text-muted leading-relaxed text-sm md:text-base">
              {t(
                'Links to external portals (such as YouTube, Jainebooks, or Encyclopedia of Jainism) are provided for convenience and reference. Jambudweep Hastinapur is not responsible for the availability or content of third-party websites.',
                'यूट्यूब, जैनईबुक्स या जैन विश्वकोश जैसे बाहरी लिंक केवल श्रद्धालुओं की सुविधा हेतु दिए गए हैं।'
              )}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
