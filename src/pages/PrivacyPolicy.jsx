import React from 'react';
import { Shield } from 'lucide-react';
import { useDocumentMeta } from '../utils/seo';

export default function PrivacyPolicy() {
  useDocumentMeta({
    title: 'Privacy Policy — Shri Digambar Jain Atishaya Kshetra, Jambudweep Hastinapur',
    description: 'Privacy Policy for jambudweephastinapur.com explaining how contact inquiries, newsletter or Ashram communication, and browser data are handled.',
    canonicalUrl: 'https://jambudweephastinapur.com/privacy-policy',
  });

  return (
    <div className="pt-32 pb-24 bg-background min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
            <Shield size={14} />
            <span>Legal &amp; Privacy</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-text-main">Privacy Policy</h1>
          <p className="text-sm text-text-muted">Last updated: November 28, 2026</p>

          <section className="space-y-2">
            <h2 className="text-xl font-serif font-bold text-text-main">1. Who We Are</h2>
            <p className="text-text-muted leading-relaxed text-sm md:text-base">
              This website (<strong>jambudweephastinapur.com</strong>) is operated for Shri Digambar Jain Atishaya Kshetra, Jambudweep, Hastinapur (District Meerut, Uttar Pradesh – 250404, India), managed by Shri Digambar Jain Trilok Shodh Sansthan.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-serif font-bold text-text-main">2. Information You Provide</h2>
            <p className="text-text-muted leading-relaxed text-sm md:text-base">
              When you submit a message through our Contact page, we collect your name, email address, and message content solely to respond to your pilgrimage, accommodation, or institutional inquiry. We do not sell, rent, or trade visitor contact information with third parties.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-serif font-bold text-text-main">3. Donations &amp; Financial Information</h2>
            <p className="text-text-muted leading-relaxed text-sm md:text-base">
              This website does not process credit card, debit card, or payment gateway transactions directly on the site. Any charitable contribution or seva inquiry is handled directly through verified Ashram Trust office channels.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-serif font-bold text-text-main">4. Embedded Media &amp; External Links</h2>
            <p className="text-text-muted leading-relaxed text-sm md:text-base">
              Our Bhajans &amp; Pravachan section uses privacy-enhanced YouTube embeds (<code>youtube-nocookie.com</code>), and our Jain Digital Knowledge Library links to external repositories such as Jainebooks and Encyclopedia of Jainism. Visiting those external sites is governed by their respective privacy policies.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-serif font-bold text-text-main">5. Contact for Privacy Inquiries</h2>
            <p className="text-text-muted leading-relaxed text-sm md:text-base">
              To request correction or deletion of an inquiry you submitted, contact the Ashram office at <a href="mailto:ravindrajain@jambudweep.org" className="text-primary font-semibold hover:underline">ravindrajain@jambudweep.org</a> or call <a href="tel:+919411025124" className="text-primary font-semibold hover:underline">+91-9411025124</a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
