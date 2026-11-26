import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Compass, ArrowRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const fallbackLandmarks = [
  {
    id: 1,
    name: 'Mount Sumeru (Sumeru Parvat)',
    hindi_name: 'सुमेरु पर्वत',
    slug: 'sumeru-parvat',
    short_description: 'The 101-foot central cosmic axis of Jambudweep, replicating the golden mountain at the heart of the universe.',
    architectural_significance: '101 feet RCC & marble architecture engineered with millimeter mathematical precision according to Tiloyapannatti.',
    image_url: '/use-assets/14.jpg',
  },
  {
    id: 2,
    name: 'Kamal Mandir (Lotus Temple)',
    hindi_name: 'कमल मंदिर',
    slug: 'kamal-mandir',
    short_description: 'A serene temple built in the form of a blooming white lotus rising gracefully above clear waters.',
    architectural_significance: 'Pure white stone carved in octagonal petal formation with glass-adorned sanctum sanctorum.',
    image_url: '/use-assets/11.jpg',
  },
  {
    id: 3,
    name: 'Dhyan Mandir (Meditation Center)',
    hindi_name: 'ध्यान मंदिर',
    slug: 'dhyan-mandir',
    short_description: 'A tranquil sanctuary dedicated to deep self-reflection, contemplation, and scriptural study.',
    architectural_significance: 'Acoustically insulated hall engineered for silence and group meditation sessions.',
    image_url: '/use-assets/dhyan_mandir.jpg',
  },
  {
    id: 4,
    name: 'Nauka Vihar & Lavana Ocean Channel',
    hindi_name: 'नौका विहार',
    slug: 'nauka-vihar',
    short_description: 'A circular canal representing the Lavana Samudra enclosing Jambudweep, offering peaceful boat rides.',
    architectural_significance: 'Over 800 meters of circular water channel with water filtration and landscaped green embankments.',
    image_url: '/use-assets/nauka_vihar_clean.png',
  },
];

export default function ExploreJambudweep() {
  const [landmarks, setLandmarks] = useState(fallbackLandmarks);

  useEffect(() => {
    const fetchLandmarks = async () => {
      try {
        const res = await axios.get('/api/landmarks');
        if (Array.isArray(res.data) && res.data.length > 0) {
          setLandmarks(res.data);
        }
      } catch (e) {
        // Fallback initialized
      }
    };
    fetchLandmarks();
  }, []);

  return (
    <section className="py-24 bg-background relative overflow-hidden" aria-label="Explore Jambudweep">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase mb-4">
              <Compass size={14} className="text-secondary" />
              <span>Architectural Heritage</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-text-main mb-4 leading-tight">
              Explore the Sacred Jambudweep Complex
            </h2>
            <p className="text-text-muted text-base sm:text-lg leading-relaxed">
              Step into a living three-dimensional manifestation of Jain cosmology spread over 30 magnificent acres, bringing ancient scriptures into physical reality.
            </p>
          </div>

          <Link
            to="/jambudweep"
            className="inline-flex items-center gap-2 text-primary hover:text-primary-dark font-semibold text-base transition-colors group shrink-0"
          >
            <span>Virtual Campus Tour</span>
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Landmarks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {landmarks.map((item, index) => (
            <motion.div
              key={item.id || index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-surface rounded-3xl overflow-hidden border border-border/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-56 overflow-hidden bg-gray-900">
                  <img 
                    src={item.image_url} 
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                  {item.hindi_name && (
                    <span className="absolute bottom-3 left-4 text-xs font-bold text-secondary bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-secondary/30">
                      {item.hindi_name}
                    </span>
                  )}
                </div>

                <div className="p-6">
                  <h3 className="font-serif font-bold text-xl text-text-main mb-2 group-hover:text-primary transition-colors leading-snug">
                    {item.name}
                  </h3>
                  <p className="text-text-muted text-xs sm:text-sm line-clamp-3 leading-relaxed mb-4">
                    {item.short_description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 border-t border-border/50">
                <Link
                  to="/jambudweep"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary group-hover:text-primary-dark transition-colors"
                >
                  <span>Explore Architecture</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
