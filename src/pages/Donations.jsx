import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Building, GraduationCap, HeartPulse, ShieldCheck, Phone, Mail, MapPin } from 'lucide-react';
import { useDocumentMeta } from '../utils/seo';

const causes = [
  {
    icon: <Building className="text-primary" size={32} />,
    title: "Temple Maintenance",
    desc: "Help us preserve the structural and spiritual integrity of Jambudweep, Mount Sumeru, and the Kamal Mandir."
  },
  {
    icon: <GraduationCap className="text-primary" size={32} />,
    title: "Educational Support",
    desc: "Funding for our schools and research wings like the Jambudweep Institute of Cosmographic Research (DJICR)."
  },
  {
    icon: <HeartPulse className="text-primary" size={32} />,
    title: "Medical Welfare",
    desc: "Supporting the Shri Rishabhdev Janseva Sansthan, which manages charitable hospitals and medical camps."
  },
  {
    icon: <Heart className="text-primary" size={32} />,
    title: "Social Compassion",
    desc: "General welfare programs, including relief work and spreading the message of Ahimsa (Non-Violence)."
  }
];

export default function Donations() {
  useDocumentMeta({
    title: 'Seva & Donations — Shri Digambar Jain Atishaya Kshetra, Jambudweep Hastinapur',
    description: 'Support temple preservation, cosmographic research, and charitable welfare at Shri Digambar Jain Trilok Shodh Sansthan, Jambudweep Hastinapur.',
    canonicalUrl: 'https://jambudweephastinapur.com/donations',
  });

  return (
    <div className="pt-32 pb-24 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Seva &amp; Support</span>
          <h1 className="text-4xl md:text-5xl font-bold text-text-main mb-6 font-serif">Contribute to the Mission</h1>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            Your support helps the <strong className="text-primary-dark">Digambar Jain Trilok Shodh Sansthan</strong> in its global mission of peace, scriptural preservation, and education.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {causes.map((cause, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-500"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center mb-6">
                {cause.icon}
              </div>
              <h3 className="text-xl font-bold text-text-main mb-4">{cause.title}</h3>
              <p className="text-text-muted text-sm leading-relaxed">{cause.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="bg-surface p-6 md:p-12 lg:p-16 rounded-3xl md:rounded-[3rem] shadow-sm border border-primary/10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-800 text-xs font-bold uppercase tracking-wider mb-5">
                <ShieldCheck size={15} />
                Official Trust Verification Required
              </div>
              <h2 className="text-3xl font-bold text-text-main mb-4 font-serif">Direct Trust Contribution</h2>
              <p className="text-text-muted mb-6 leading-relaxed">
                To ensure complete donor safety and proper receipt issuance, online bank account details and UPI QR codes are only published after direct verification by the authorized Trustees of <strong className="text-text-main">Shri Digambar Jain Trilok Shodh Sansthan</strong>.
              </p>
              <p className="text-sm text-text-muted leading-relaxed bg-primary/5 p-4 rounded-xl border border-primary/10">
                Please contact the Hastinapur Ashram Office directly via phone or email below to obtain verified bank transfer / UPI details and confirm applicable tax-exemption (Section 80G) receipt eligibility before initiating any remittance.
              </p>
            </div>

            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-lg border border-gray-100 space-y-6">
              <h3 className="text-xl font-bold text-text-main font-serif border-b border-gray-100 pb-4">
                Ashram Trust Office Contacts
              </h3>
              <div className="space-y-4 text-sm text-text-muted">
                <div className="flex items-start gap-3.5">
                  <MapPin size={18} className="text-primary shrink-0 mt-0.5" />
                  <span>
                    Shri Digambar Jain Atishaya Kshetra, Jambudweep<br />
                    Jain Temple Road, Hastinapur, Dist. Meerut, Uttar Pradesh – 250404
                  </span>
                </div>
                <div className="flex items-start gap-3.5">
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
                <div className="flex items-center gap-3.5">
                  <Mail size={18} className="text-primary shrink-0" />
                  <a href="mailto:jambudweeptirth@gmail.com" className="font-semibold text-text-main hover:text-primary break-all">
                    jambudweeptirth@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
