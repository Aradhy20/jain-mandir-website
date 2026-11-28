import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, Archive } from 'lucide-react';
import axios from 'axios';
import { useDocumentMeta } from '../utils/seo';

const archivedNewsItems = [
  {
    id: 'arch-1',
    title: 'New Jambudweep Interactive Model Inaugurated',
    date: 'April 15, 2026',
    excerpt: 'The newly constructed interactive model of Mount Sumeru is now open to the public, offering guided digital tours.',
    image: '/use-assets/11.jpg',
    archived: true,
  },
  {
    id: 'arch-2',
    title: 'Understanding Ahimsa in Modern Life',
    date: 'April 02, 2026',
    excerpt: 'How non-violence translates to our daily digital interactions and food choices in the modern era.',
    image: '/use-assets/16.jpg',
    archived: true,
  },
  {
    id: 'arch-3',
    title: 'The Significance of Fasting (Upvas)',
    date: 'March 28, 2026',
    excerpt: 'Exploring the spiritual and physical benefits of traditional Jain fasting rituals during Paryushan.',
    image: '/use-assets/18.jpg',
    archived: true,
  }
];

export default function News() {
  const [cmsNews, setCmsNews] = useState([]);

  useDocumentMeta({
    title: 'Institutional News & Archive — Jambudweep Hastinapur',
    description: 'Read institutional news, Ashram updates, and archived articles on Jain philosophy from Jambudweep Hastinapur.',
    canonicalUrl: 'https://jambudweephastinapur.com/news',
  });

  useEffect(() => {
    let active = true;
    axios.get('/api/news')
      .then((res) => {
        if (active && Array.isArray(res.data) && res.data.length > 0) {
          setCmsNews(res.data);
        }
      })
      .catch(() => {});
    return () => { active = false; };
  }, []);

  const items = cmsNews.length > 0
    ? cmsNews.map((n) => ({
        id: n.id,
        title: n.title,
        date: n.published_at
          ? new Date(n.published_at).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })
          : 'Published',
        excerpt: n.summary || n.content?.slice(0, 160) || '',
        image: n.image_url || '/use-assets/16.jpg',
        archived: false,
      }))
    : archivedNewsItems;

  return (
    <div className="pt-28 pb-20 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-4">
            <Archive size={14} />
            <span>{cmsNews.length > 0 ? 'Ashram Updates' : 'News & Articles Archive'}</span>
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-bold text-primary-dark mb-6 font-serif"
          >
            News &amp; Articles {cmsNews.length === 0 && 'Archive'}
          </motion.h1>
          <p className="text-xl text-text-muted max-w-2xl mx-auto">
            {cmsNews.length > 0
              ? 'Institutional updates and articles on Jain philosophy from Jambudweep Hastinapur.'
              : 'Archived articles and institutional highlights from early 2026 on Jain philosophy and Jambudweep.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-surface rounded-2xl shadow-lg border border-gray-100 overflow-hidden flex flex-col h-full group"
            >
              <div className="h-56 overflow-hidden">
                <img
                  loading="lazy"
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4 gap-2">
                  <span className="flex items-center gap-2">
                    <CalendarDays size={16} />
                    {item.date}
                  </span>
                  {item.archived && (
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-600">
                      Archive
                    </span>
                  )}
                </div>
                <h3 className="text-2xl font-bold text-text-main mb-4 group-hover:text-primary transition-colors font-serif">{item.title}</h3>
                <p className="text-text-muted flex-grow leading-relaxed">{item.excerpt}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
