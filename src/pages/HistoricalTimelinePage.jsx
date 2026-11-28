import React from 'react';
import HistoricalTimeline from '../components/Home/HistoricalTimeline';
import { useDocumentMeta } from '../utils/seo';

export default function HistoricalTimelinePage() {
  useDocumentMeta({
    title: 'Historical Milestones of Jambudweep (1974–Present) — Hastinapur',
    description: 'Chronological timeline of Shri Digambar Jain Atishaya Kshetra Jambudweep from Ganini Gyanmati Mataji’s 1974 vow to Mount Sumeru, Kamal Mandir, and global milestones.',
    canonicalUrl: 'https://jambudweephastinapur.com/history',
    ogImage: 'https://jambudweephastinapur.com/jambudweep/gyanmati_mataji.png',
  });

  return (
    <div className="bg-background min-h-screen pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4">
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold tracking-[0.25em] text-secondary uppercase block mb-3">
            Institutional Legacy
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-text-main mb-6 leading-tight">
            The Historical Journey of Jambudweep
          </h1>
          <p className="text-text-muted text-base sm:text-lg leading-relaxed font-light">
            Chronological documentation of spiritual vision, monumental architectural construction, and global research accomplishments from 1974 to the modern era.
          </p>
        </div>
      </div>

      <HistoricalTimeline />
    </div>
  );
}
