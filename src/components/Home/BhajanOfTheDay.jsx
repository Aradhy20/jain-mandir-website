import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Music, Clock, User, Award, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import YouTubeEmbed from '../common/YouTubeEmbed';

const fallbackBhajan = {
  id: 1,
  title: 'Namokar Mahamantra | णमोकार महामंत्र',
  youtube_url: 'https://www.youtube.com/watch?v=0dFqp79ILWY',
  video_id: '0dFqp79ILWY',
  description: 'The eternal Namokar Mahamantra chanted with divine melody, invoking the five supreme beings (Pancha Parameshthi) for universal peace, inner purity, and spiritual liberation.',
  category: 'Jain Bhajan',
  performer: 'Ravindra Jain, Sadhana Sargam and Deepti Gupta',
  attribution: 'Ravindra Jain',
  duration: '03:28',
};

export default function BhajanOfTheDay() {
  const [bhajan, setBhajan] = useState(fallbackBhajan);

  useEffect(() => {
    const fetchBhajan = async () => {
      try {
        const res = await axios.get('/api/videos/featured-bhajan');
        if (res.data && res.data.video_id) {
          setBhajan(res.data);
        }
      } catch {
        // Verified fallback initialized
      }
    };
    fetchBhajan();
  }, []);

  return (
    <section className="py-20 bg-background relative overflow-hidden" aria-label="Bhajan of the Day">
      {/* Decorative ambient background glows */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-secondary/5 rounded-full blur-3xl translate-y-1/3 translate-x-1/3 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
          
          {/* Left Column: Devotional Details */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase mb-6">
              <Music size={14} className="text-secondary" />
              <span>Featured Devotion</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-text-main mb-4 leading-tight">
              Bhajan of the Day
            </h2>

            <p className="text-text-muted text-base sm:text-lg mb-8 leading-relaxed italic font-light">
              Experience the devotion and spiritual teachings associated with Pujya Ganini Pramukh Shri Gyanmati Mataji.
            </p>

            <div className="bg-surface rounded-3xl p-6 sm:p-8 border border-border shadow-sm mb-8 space-y-4">
              <h3 className="font-serif font-bold text-xl sm:text-2xl text-primary leading-snug">
                {bhajan.title}
              </h3>

              <p className="text-text-muted text-sm sm:text-base leading-relaxed">
                {bhajan.description}
              </p>

              <div className="pt-4 border-t border-border flex flex-wrap items-center gap-y-3 gap-x-6 text-xs sm:text-sm text-text-muted">
                {bhajan.performer && (
                  <div className="flex items-center gap-2">
                    <User size={15} className="text-secondary" />
                    <span><strong className="text-text-main font-semibold">Artist:</strong> {bhajan.performer}</span>
                  </div>
                )}
                {bhajan.attribution && (
                  <div className="flex items-center gap-2">
                    <Award size={15} className="text-secondary" />
                    <span><strong className="text-text-main font-semibold">Source:</strong> {bhajan.attribution}</span>
                  </div>
                )}
                {bhajan.duration && (
                  <div className="flex items-center gap-1.5">
                    <Clock size={15} className="text-secondary" />
                    <span>{bhajan.duration}</span>
                  </div>
                )}
              </div>
            </div>

            <Link
              to="/bhajans"
              className="inline-flex items-center gap-3 bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-full font-semibold transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:scale-95"
            >
              <span>Explore Devotional Library</span>
              <ArrowRight size={18} />
            </Link>
          </motion.div>

          {/* Right Column: Click-to-Play Video Embed */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 w-full"
          >
            <div className="relative">
              {/* Decorative accent ring */}
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/10 to-secondary/20 rounded-3xl blur-xl transform -rotate-1 pointer-events-none" />
              
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <YouTubeEmbed 
                  videoId={bhajan.video_id} 
                  title={bhajan.title} 
                  thumbnailUrl={bhajan.thumbnail_url}
                  aspectRatio="16/9"
                />
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
