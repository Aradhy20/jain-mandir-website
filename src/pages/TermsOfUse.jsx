import React from 'react';
import { FileText } from 'lucide-react';
import { useDocumentMeta } from '../utils/seo';

export default function TermsOfUse() {
  useDocumentMeta({
    title: 'Terms of Service — Shri Digambar Jain Atishaya Kshetra, Jambudweep Hastinapur',
    description: 'Terms of Service and content usage guidelines for jambudweephastinapur.com and the Jain Digital Knowledge Library.',
    canonicalUrl: 'https://jambudweephastinapur.com/terms',
  });

  return (
    <div className="pt-32 pb-24 bg-background min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
            <FileText size={14} />
            <span>Terms &amp; Guidelines</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-text-main">Terms of Service</h1>
          <p className="text-sm text-text-muted">Last updated: November 28, 2026</p>

          <section className="space-y-2">
            <h2 className="text-xl font-serif font-bold text-text-main">1. Acceptance of Terms</h2>
            <p className="text-text-muted leading-relaxed text-sm md:text-base">
              By accessing <strong>jambudweephastinapur.com</strong>, you agree to use this website respectfully and solely for informational, educational, devotional, and pilgrimage-planning purposes.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-serif font-bold text-text-main">2. Jain Digital Knowledge Library &amp; Copyright</h2>
            <p className="text-text-muted leading-relaxed text-sm md:text-base">
              Bibliographic records and literary works authored by Pujya Ganini Pramukh Aryika Shri 105 Gyanmati Mataji and published by Digambar Jain Trilok Shodh Sansthan / Veer Gyanoday Granthmala are provided for personal study and non-commercial scholarly reference. Authorized PDFs, where released, may not be commercially redistributed without written permission from the rights holder.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-serif font-bold text-text-main">3. Darshan Timings &amp; Event Schedules</h2>
            <p className="text-text-muted leading-relaxed text-sm md:text-base">
              Temple darshan hours, festival schedules, and guest house availability may change during major Panchkalyanak or Paryushan events. Visitors are encouraged to confirm travel plans with the Ashram office prior to arrival.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-serif font-bold text-text-main">4. External Links</h2>
            <p className="text-text-muted leading-relaxed text-sm md:text-base">
              Links to external portals (such as YouTube, Jainebooks, or Encyclopedia of Jainism) are provided for convenience and reference. Jambudweep Hastinapur is not responsible for the availability or content of third-party websites.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
