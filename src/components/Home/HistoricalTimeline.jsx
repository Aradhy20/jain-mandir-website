import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { History, Calendar, Award } from 'lucide-react';
import axios from 'axios';

const fallbackMilestones = [
  {
    year: '1974',
    title: 'Sacred Vow of Ganinipramukh Gyanmati Mataji',
    description: 'While in deep meditation at Mount Sammed Shikhar, Pujya Aryika Shri Gyanmati Mataji took a holy vow to construct an authentic, mathematically precise 3D model of Jambudweep as revealed in ancient Jain scriptures.',
    category: 'Inception',
    image_url: '/use-assets/gyanmati_mataji.png',
  },
  {
    year: '1982',
    title: 'Foundation Stone Laid at Hastinapur Tirth',
    description: 'The foundation stone of the monumental Jambudweep complex was consecrated on the sacred land of Hastinapur, birthplace of three Tirthankaras: Shantinath, Kunthunath, and Aranath.',
    category: 'Construction',
    image_url: '/use-assets/14.jpg',
  },
  {
    year: '1985',
    title: 'Historic Panchkalyanak & Inauguration of Sumeru Parvat',
    description: 'The world-famous 101-foot tall Mount Sumeru and the circular Jambudweep island model were formally consecrated during a majestic Panchkalyanak Pratishtha Mahotsav.',
    category: 'Milestone',
    image_url: '/use-assets/16.jpg',
  },
  {
    year: '1998',
    title: 'Consecration of Kamal Mandir (Lotus Temple)',
    description: 'The unique architectural marvel of Kamal Mandir, shaped like a blooming white lotus surrounded by tranquil waters, was dedicated to spiritual meditation and philosophical research.',
    category: 'Architecture',
    image_url: '/use-assets/11.jpg',
  },
  {
    year: '2016',
    title: 'Statue of Ahimsa & Global Recognition',
    description: 'The mission expanded globally with the consecration of the world’s tallest Jain monolithic idol (108 ft) at Mangi Tungi, blessed and guided by Ganinipramukh Gyanmati Mataji.',
    category: 'Global Milestone',
    image_url: '/use-assets/statue_of_ahimsa_premium.png',
  },
];

export default function HistoricalTimeline() {
  const [milestones, setMilestones] = useState(fallbackMilestones);

  useEffect(() => {
    const fetchTimeline = async () => {
      try {
        const res = await axios.get('/api/timeline');
        if (Array.isArray(res.data) && res.data.length > 0) {
          setMilestones(res.data);
        }
      } catch (e) {
        // Fallback initialized
      }
    };
    fetchTimeline();
  }, []);

  return (
    <section className="py-24 bg-surface relative overflow-hidden" aria-label="Historical Milestones">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase mb-4">
            <History size={14} className="text-secondary" />
            <span>Chronicles of Faith</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-text-main mb-6 leading-tight">
            Historical Milestones of Jambudweep
          </h2>
          <p className="text-text-muted text-base sm:text-lg leading-relaxed font-light">
            The extraordinary journey of bringing scriptural cosmography to life under the visionary guidance of Ganinipramukh Aryika Shri Gyanmati Mataji.
          </p>
        </div>

        {/* Timeline Path */}
        <div className="relative">
          {/* Vertical Center Line for Desktop */}
          <div className="hidden md:block absolute left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-primary/20 via-secondary/40 to-primary/20 -translate-x-1/2 pointer-events-none" />

          <div className="space-y-12">
            {milestones.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={item.id || index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`flex flex-col md:flex-row items-center gap-8 ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Content Card */}
                  <div className="w-full md:w-1/2">
                    <div className={`p-8 bg-white rounded-3xl border border-border shadow-sm hover:shadow-xl transition-all duration-300 ${
                      isEven ? 'md:mr-6' : 'md:ml-6'
                    }`}>
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <span className="text-3xl font-serif font-bold text-primary tracking-tight">
                          {item.year}
                        </span>
                        <span className="text-xs font-bold px-3 py-1 rounded-full bg-secondary/15 text-secondary border border-secondary/30">
                          {item.category || 'Milestone'}
                        </span>
                      </div>

                      <h3 className="font-serif font-bold text-xl text-text-main mb-3 leading-snug">
                        {item.title}
                      </h3>

                      <p className="text-text-muted text-sm sm:text-base leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Center Dot Indicator */}
                  <div className="hidden md:flex items-center justify-center shrink-0 z-10">
                    <div className="w-10 h-10 rounded-full bg-white border-4 border-primary text-secondary flex items-center justify-center shadow-lg">
                      <div className="w-3 h-3 rounded-full bg-primary" />
                    </div>
                  </div>

                  {/* Image Card */}
                  <div className="w-full md:w-1/2">
                    {item.image_url ? (
                      <div className={`rounded-3xl overflow-hidden shadow-lg border-2 border-white max-h-64 h-64 bg-gray-900 group ${
                        isEven ? 'md:ml-6' : 'md:mr-6'
                      }`}>
                        <img 
                          src={item.image_url} 
                          alt={item.title} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                          loading="lazy"
                        />
                      </div>
                    ) : (
                      <div className="hidden md:block w-full" />
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
