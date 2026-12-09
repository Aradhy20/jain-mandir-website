import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Heart,
  Building,
  GraduationCap,
  HeartPulse,
  ShieldCheck,
  Phone,
  Mail,
  MapPin,
  Copy,
  Check,
  QrCode,
  Landmark,
  Maximize2,
  X,
} from 'lucide-react';
import { useDocumentMeta } from '../utils/seo';
import { useLanguage } from '../context/LanguageContext';

const causes = [
  {
    icon: <Building className="text-primary" size={32} />,
    title: 'Temple Maintenance',
    title_hi: 'मंदिर एवं तीर्थ संरक्षण',
    desc: 'Help preserve the structural and spiritual integrity of Jambudweep, Mount Sumeru, and the Kamal Mandir.',
    desc_hi: 'जम्बूद्वीप, सुमेरु पर्वत और कमल मंदिर के संरक्षण एवं नित्य पूजन व्यवस्था में सहयोग करें।',
  },
  {
    icon: <GraduationCap className="text-primary" size={32} />,
    title: 'Scriptural & Research Support',
    title_hi: 'शास्त्र प्रकाशन एवं शोध',
    desc: 'Support Digambar Jain Trilok Shodh Sansthan, Veer Gyanodaya Granth Mala, and Samyakgyan publications.',
    desc_hi: 'दिगम्बर जैन त्रिलोक शोध संस्थान, वीर ज्ञानोदय ग्रंथमाला एवं सम्यग्ज्ञान प्रकाशन में सहयोग करें।',
  },
  {
    icon: <HeartPulse className="text-primary" size={32} />,
    title: 'Medical & Pilgrim Welfare',
    title_hi: 'चिकित्सा एवं यात्री सेवा',
    desc: 'Supporting charitable medical camps, Satvik Bhojanalaya, and pilgrim hospitality at Hastinapur.',
    desc_hi: 'हस्तिनापुर में सात्विक भोजनशाला, यात्री आवास एवं जनकल्याण सेवाओं में योगदान दें।',
  },
  {
    icon: <Heart className="text-primary" size={32} />,
    title: 'Social Compassion (Karuna)',
    title_hi: 'करुणा एवं अहिंसा प्रचार',
    desc: 'General welfare programs, educational initiatives, and spreading the eternal message of Ahimsa.',
    desc_hi: 'शैक्षणिक प्रकल्पों एवं विश्व शांति व अहिंसा के प्रचार में सहभागिता निभाएँ।',
  },
];

const TRUST_ACCOUNTS = [
  {
    id: 'trilok',
    name_en: 'Digambar Jain Trilok Shodh Sansthan',
    name_hi: 'दिगम्बर जैन त्रिलोक शोध संस्थान',
    purpose_en: 'Main Ashram Trust — Temple Seva, Pilgrimage & General Donations',
    purpose_hi: 'मुख्य संस्थान न्यास — मंदिर सेवा, तीर्थ विकास एवं सामान्य दान',
    upiId: '9412708203m2@pnb',
    qrImage: '/assets/images/donations/trilok-shodh-sansthan-upi-qr.webp',
    bankImage: '/assets/images/donations/trilok-shodh-sansthan-bank.webp',
    banks: [
      {
        bank: 'State Bank of India (SBI), Hastinapur',
        account: '11654510085',
        ifsc: 'SBIN0002353',
      },
      {
        bank: 'Punjab National Bank (PNB), Hastinapur',
        account: '3704005500000068',
        ifsc: 'PUNB0370400',
      },
    ],
  },
  {
    id: 'granthmala',
    name_en: 'Veer Gyanodaya Granth Mala',
    name_hi: 'वीर ज्ञानोदय ग्रंथमाला',
    purpose_en: 'Publication & Digitization of Jain Scriptures and Agam Literature',
    purpose_hi: 'जैन आगम ग्रंथों के प्रकाशन एवं साहित्य संरक्षण हेतु',
    upiId: '9411984840m@pnb',
    qrImage: '/assets/images/donations/veer-gyanodaya-upi-qr.webp',
    bankImage: '/assets/images/donations/veer-gyanodaya-bank.webp',
    banks: [
      {
        bank: 'Punjab National Bank (PNB), Hastinapur',
        account: '3704002100003802',
        ifsc: 'PUNB0370400',
      },
    ],
  },
  {
    id: 'samyakgyan',
    name_en: 'Samyakgyan',
    name_hi: 'सम्यग्ज्ञान',
    purpose_en: 'Samyakgyan Monthly Spiritual Magazine & Educational Outreach',
    purpose_hi: 'सम्यग्ज्ञान मासिक पत्रिका एवं शैक्षणिक प्रसार हेतु',
    upiId: null,
    qrImage: null,
    bankImage: '/assets/images/donations/samyakgyan-bank.webp',
    banks: [
      {
        bank: 'State Bank of India (SBI), Hastinapur',
        account: '11654511205',
        ifsc: 'SBIN0002353',
      },
      {
        bank: 'Punjab National Bank (PNB), Hastinapur',
        account: '3704000100018840',
        ifsc: 'PUNB0370400',
      },
    ],
  },
];

export default function Donations() {
  const { t } = useLanguage();
  const [activeWingId, setActiveWingId] = useState('trilok');
  const [copiedKey, setCopiedKey] = useState(null);
  const [lightboxImg, setLightboxImg] = useState(null);

  useDocumentMeta({
    title: 'Seva & Donations — Jambudweep Hastinapur',
    description:
      'Official bank accounts and BHIM UPI QR details for Digambar Jain Trilok Shodh Sansthan, Veer Gyanodaya Granth Mala, and Samyakgyan at Jambudweep Hastinapur.',
    canonicalUrl: 'https://jambudweephastinapur.com/donations',
  });

  const activeWing = TRUST_ACCOUNTS.find((w) => w.id === activeWingId) || TRUST_ACCOUNTS[0];

  const handleCopy = (value, key) => {
    if (!navigator?.clipboard) return;
    navigator.clipboard.writeText(value).then(() => {
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    });
  };

  return (
    <div className="pt-28 pb-24 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-14"
        >
          <span className="text-[#855B0A] font-bold tracking-[0.22em] uppercase text-xs mb-3 block">
            {t('Seva & Support', 'सेवा एवं दान')}
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-text-main mb-5 font-serif">
            {t('Contribute to the Mission', 'पावन मिशन में सहयोग करें')}
          </h1>
          <p className="text-text-muted text-base sm:text-lg max-w-2xl mx-auto">
            {t(
              'Your contribution supports Digambar Jain Trilok Shodh Sansthan in temple preservation, scriptural publishing, and pilgrim welfare at Hastinapur.',
              'आपका सहयोग दिगम्बर जैन त्रिलोक शोध संस्थान को मंदिर संरक्षण, शास्त्र प्रकाशन एवं यात्री सेवा में संबल प्रदान करता है।'
            )}
          </p>
        </motion.div>

        {/* Mission Causes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {causes.map((cause, index) => (
            <div
              key={index}
              className="bg-white p-7 rounded-3xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center mb-5">
                {cause.icon}
              </div>
              <h2 className="text-lg font-bold text-text-main mb-2 font-serif">
                {t(cause.title, cause.title_hi)}
              </h2>
              <p className="text-text-muted text-sm leading-relaxed">
                {t(cause.desc, cause.desc_hi)}
              </p>
            </div>
          ))}
        </div>

        {/* Official Verified Bank Accounts & BHIM UPI QR Section */}
        <section
          aria-label="Official Bank Accounts and UPI QR"
          className="bg-surface p-5 sm:p-8 lg:p-12 rounded-3xl shadow-sm border border-primary/15 space-y-8 mb-14"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 pb-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
                <ShieldCheck size={15} />
                <span>{t('Verified Institutional Accounts', 'प्रमाणित संस्थान खाते')}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-text-main font-serif">
                {t('Direct Bank Transfer & BHIM UPI', 'बैंक ट्रांसफर एवं भीम यूपीआई (UPI)')}
              </h2>
            </div>

            {/* Wing Selector Tabs */}
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Select Institutional Wing">
              {TRUST_ACCOUNTS.map((wing) => {
                const selected = wing.id === activeWing.id;
                return (
                  <button
                    key={wing.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveWingId(wing.id)}
                    className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition min-h-[42px] ${
                      selected
                        ? 'bg-primary text-white shadow-md'
                        : 'bg-background text-text-main border border-gray-200 hover:border-primary/40'
                    }`}
                  >
                    {t(wing.name_en, wing.name_hi)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Wing Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Structured Copyable Bank & UPI Details (6 cols) */}
            <div className="lg:col-span-6 space-y-5">
              <div>
                <h3 className="text-2xl font-serif font-bold text-primary-dark">
                  {activeWing.name_hi}
                </h3>
                <p className="text-sm font-semibold text-text-main">{activeWing.name_en}</p>
                <p className="text-sm text-text-muted mt-1">
                  {t(activeWing.purpose_en, activeWing.purpose_hi)}
                </p>
              </div>

              {activeWing.upiId && (
                <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#855B0A] flex items-center gap-1.5">
                      <QrCode size={13} /> Official BHIM / UPI ID
                    </span>
                    <p className="text-base sm:text-lg font-mono font-bold text-text-main truncate mt-0.5">
                      {activeWing.upiId}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(activeWing.upiId, `${activeWing.id}-upi`)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-amber-300 text-xs font-bold text-text-main hover:bg-amber-100 transition shrink-0"
                    aria-label="Copy UPI ID"
                  >
                    {copiedKey === `${activeWing.id}-upi` ? (
                      <>
                        <Check size={14} className="text-emerald-600" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy size={14} /> Copy
                      </>
                    )}
                  </button>
                </div>
              )}

              <div className="space-y-3">
                {activeWing.banks.map((b, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-background border border-gray-200 space-y-2"
                  >
                    <div className="flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-wider">
                      <Landmark size={14} />
                      <span>{b.bank}</span>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="text-xs text-text-muted block">Account Number</span>
                        <span className="font-mono font-bold text-base text-text-main">
                          {b.account}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(b.account, `${activeWing.id}-acc-${idx}`)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-xs font-semibold hover:border-primary transition"
                      >
                        {copiedKey === `${activeWing.id}-acc-${idx}` ? (
                          <>
                            <Check size={13} className="text-emerald-600" /> Copied
                          </>
                        ) : (
                          <>
                            <Copy size={13} /> Copy A/c
                          </>
                        )}
                      </button>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-gray-200/70">
                      <div>
                        <span className="text-xs text-text-muted mr-2">IFSC Code:</span>
                        <span className="font-mono font-bold text-sm text-text-main">{b.ifsc}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(b.ifsc, `${activeWing.id}-ifsc-${idx}`)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-gray-200 text-[11px] font-semibold hover:border-primary transition"
                      >
                        {copiedKey === `${activeWing.id}-ifsc-${idx}` ? (
                          <>
                            <Check size={12} className="text-emerald-600" /> Copied
                          </>
                        ) : (
                          <>
                            <Copy size={12} /> Copy IFSC
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Official QR & Bank Reference Cards (6 cols) */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {activeWing.qrImage && (
                <button
                  type="button"
                  onClick={() =>
                    setLightboxImg({
                      src: activeWing.qrImage,
                      alt: `${activeWing.name_en} Official BHIM UPI QR Code`,
                    })
                  }
                  className="group relative bg-white rounded-2xl border border-gray-200 p-3 shadow-sm hover:shadow-md transition text-left"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                      Scan &amp; Pay UPI QR
                    </span>
                    <Maximize2 size={14} className="text-text-muted group-hover:text-primary" />
                  </div>
                  <img
                    src={activeWing.qrImage}
                    alt={`${activeWing.name_en} Official BHIM UPI QR Code`}
                    className="w-full h-80 object-contain rounded-xl bg-white"
                    loading="lazy"
                  />
                </button>
              )}

              <button
                type="button"
                onClick={() =>
                  setLightboxImg({
                    src: activeWing.bankImage,
                    alt: `${activeWing.name_en} Official Bank Account Details`,
                  })
                }
                className={`group relative bg-white rounded-2xl border border-gray-200 p-3 shadow-sm hover:shadow-md transition text-left ${
                  !activeWing.qrImage ? 'sm:col-span-2 max-w-md mx-auto w-full' : ''
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                    Official Bank Card
                  </span>
                  <Maximize2 size={14} className="text-text-muted group-hover:text-primary" />
                </div>
                <img
                  src={activeWing.bankImage}
                  alt={`${activeWing.name_en} Official Bank Account Details`}
                  className="w-full h-80 object-contain rounded-xl bg-white"
                  loading="lazy"
                />
              </button>
            </div>
          </div>
        </section>

        {/* Ashram Trust Office Contacts for Receipts */}
        <div className="bg-white p-6 md:p-10 rounded-3xl shadow-sm border border-gray-100">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-text-main font-serif">
                {t('Receipt & Donor Assistance', 'रसीद एवं दान सहायता')}
              </h2>
              <p className="text-sm sm:text-base text-text-muted leading-relaxed">
                {t(
                  'After completing a bank transfer or UPI contribution, please share your transaction reference and details with the Hastinapur Ashram Office to receive your official donation receipt.',
                  'बैंक ट्रांसफर या यूपीआई दान करने के पश्चात अपनी रसीद प्राप्त करने हेतु कृपया लेन-देन का विवरण हस्तिनापुर आश्रम कार्यालय को अवश्य प्रेषित करें।'
                )}
              </p>
            </div>

            <div className="space-y-3.5 text-sm text-text-muted bg-background p-6 rounded-2xl border border-gray-100">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-primary shrink-0 mt-0.5" />
                <span>
                  Shri Digambar Jain Atishaya Kshetra, Jambudweep, Jain Temple Road, Hastinapur,
                  Dist. Meerut, Uttar Pradesh – 250404
                </span>
              </div>
              <div className="flex items-start gap-3">
                <Phone size={18} className="text-primary shrink-0 mt-0.5" />
                <div>
                  <div className="flex flex-wrap gap-x-3 gap-y-1">
                    <a href="tel:+919520554138" className="font-semibold text-text-main hover:text-primary">+91-9520554138</a>
                    <a href="tel:+919520554164" className="font-semibold text-text-main hover:text-primary">+91-9520554164</a>
                    <a href="tel:+919520554171" className="font-semibold text-text-main hover:text-primary">+91-9520554171</a>
                    <a href="tel:+919520554172" className="font-semibold text-text-main hover:text-primary">+91-9520554172</a>
                  </div>
                  <span className="block text-xs text-text-muted mt-1">Office Landline: (01233) 280184, 280236</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-primary shrink-0" />
                <a href="mailto:jambudweeptirth@gmail.com" className="font-semibold text-text-main hover:text-primary break-all">
                  jambudweeptirth@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Enlarged QR / Bank Card */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxImg(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImg.alt}
        >
          <div
            className="relative max-w-lg w-full bg-white rounded-3xl p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxImg(null)}
              className="absolute top-3 right-3 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-text-main"
              aria-label="Close enlarged card"
            >
              <X size={18} />
            </button>
            <img
              src={lightboxImg.src}
              alt={lightboxImg.alt}
              className="w-full max-h-[80vh] object-contain rounded-2xl"
            />
          </div>
        </div>
      )}
    </div>
  );
}
