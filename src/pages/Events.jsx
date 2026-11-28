import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Construction, BookOpen, Archive } from 'lucide-react';
import axios from 'axios';
import eventsData from '../data/eventsData.json';
import { useDocumentMeta } from '../utils/seo';

export default function Events() {
  const { festivals, ongoing_projects } = eventsData;
  const [cmsEvents, setCmsEvents] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useDocumentMeta({
    title: 'Events, Festivals & Ashram Projects — Jambudweep Hastinapur',
    description: 'View upcoming Jain festivals, Panchkalyanak schedules, ongoing institutional projects, and past festival archives at Jambudweep Hastinapur.',
    canonicalUrl: 'https://jambudweephastinapur.com/events',
  });

  useEffect(() => {
    let active = true;
    axios.get('/api/events')
      .then((res) => {
        if (active && Array.isArray(res.data)) {
          setCmsEvents(res.data);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoaded(true);
      });
    return () => { active = false; };
  }, []);

  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());
  const upcomingEvents = cmsEvents.filter((ev) => !ev.event_date || ev.event_date.slice(0, 10) >= today);
  const pastCmsEvents = cmsEvents.filter((ev) => ev.event_date && ev.event_date.slice(0, 10) < today);

  return (
    <div className="pt-32 pb-24 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Holy Calendar</span>
            <h1 className="text-4xl md:text-5xl font-bold text-text-main mb-6 font-serif">Events &amp; Festivals</h1>
            <div className="w-24 h-1 bg-secondary mx-auto mb-6"></div>
            <p className="text-xl text-text-muted max-w-2xl mx-auto">
              Stay informed about upcoming Ashram festivals, Vidhan programs, ongoing spiritual projects, and past celebration archives.
            </p>
          </motion.div>
        </div>

        {/* Upcoming Events (Dynamic CMS) */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-text-main mb-8 font-serif border-l-4 border-primary pl-6">
            Upcoming Festivals &amp; Programs
          </h2>
          {upcomingEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {upcomingEvents.map((event, index) => (
                <motion.div
                  key={event.id || index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-xl transition-all"
                >
                  <div className="bg-secondary/10 text-secondary w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
                    <Calendar size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-text-main mb-2 font-serif">{event.title}</h3>
                  {event.event_date && (
                    <div className="flex items-center gap-2 text-text-muted font-bold mb-4 text-sm">
                      <Clock size={16} className="text-secondary" />
                      {new Date(event.event_date).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </div>
                  )}
                  <p className="text-text-muted text-sm leading-relaxed mb-4">{event.description}</p>
                  {event.location && (
                    <div className="text-xs font-bold text-primary bg-primary/5 px-3 py-1 rounded-full w-fit">
                      {event.location}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-8 md:p-10 border border-gray-100 shadow-sm text-center max-w-3xl">
              <Calendar size={32} className="text-primary mx-auto mb-3 opacity-80" />
              <h3 className="text-xl font-bold text-text-main font-serif mb-2">
                {loaded ? 'No Upcoming Events Currently Listed' : 'Loading Event Schedule...'}
              </h3>
              <p className="text-text-muted text-sm leading-relaxed">
                New festival dates, Das Lakshana Parva schedules, and Vidhan announcements are published here as confirmed by the Hastinapur Ashram office. For immediate inquiries, please call <a href="tel:+919411025124" className="text-primary font-semibold hover:underline">+91-9411025124</a>.
              </p>
            </div>
          )}
        </section>

        {/* Ongoing Projects */}
        <section className="mb-24">
          <h2 className="text-3xl font-bold text-text-main mb-10 font-serif border-l-4 border-secondary pl-6">Institutional Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {ongoing_projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-primary-dark text-white rounded-3xl md:rounded-[3rem] p-10 md:p-14 relative overflow-hidden group shadow-2xl"
              >
                <div className="absolute top-0 right-0 p-6 md:p-10 opacity-10 group-hover:scale-110 transition-transform duration-700">
                  {index === 0 ? <Construction size={120} /> : <BookOpen size={120} />}
                </div>
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-2 font-serif">{project.title_hi}</h3>
                  <h4 className="text-secondary font-bold tracking-widest uppercase text-xs mb-6">{project.title_en}</h4>
                  <p className="text-white/80 leading-relaxed mb-8">{project.description_hi}</p>
                  <div className="flex items-center gap-2 text-secondary font-bold text-sm">
                    <span className="w-2 h-2 bg-secondary rounded-full animate-pulse"></span>
                    {project.status}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Past Festivals Archive */}
        <section>
          <div className="flex items-center gap-3 mb-10 border-l-4 border-gray-300 pl-6">
            <Archive size={24} className="text-text-muted" />
            <h2 className="text-3xl font-bold text-text-main font-serif">Past Festivals Archive (2024–2025)</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pastCmsEvents.map((event, index) => (
              <div key={`past-cms-${event.id || index}`} className="bg-white/80 rounded-3xl p-8 shadow-sm border border-gray-100">
                <h3 className="text-xl font-bold text-text-main mb-2 font-serif">{event.title}</h3>
                <div className="flex items-center gap-2 text-text-muted font-medium mb-4 text-sm">
                  <Clock size={16} />
                  {new Date(event.event_date).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
                </div>
                <p className="text-text-muted text-sm leading-relaxed mb-4">{event.description}</p>
                <span className="text-xs font-bold text-gray-600 bg-gray-100 px-3 py-1 rounded-full">Archived</span>
              </div>
            ))}
            {festivals.map((event, index) => (
              <motion.div
                key={`arch-${index}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/80 rounded-3xl p-8 shadow-sm border border-gray-100"
              >
                <div className="bg-gray-100 text-gray-500 w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
                  <Calendar size={24} />
                </div>
                <h3 className="text-xl font-bold text-text-main mb-2 font-serif">{event.name_hi}</h3>
                <h4 className="text-sm text-primary font-bold uppercase tracking-wider mb-4">{event.name_en}</h4>
                <div className="flex items-center gap-2 text-text-muted font-bold mb-6 text-sm">
                  <Clock size={16} className="text-gray-400" />
                  {event.dates}
                </div>
                <p className="text-text-muted text-sm leading-relaxed mb-6">{event.description_hi}</p>
                <div className="text-xs font-bold text-gray-600 bg-gray-100 px-3 py-1 rounded-full w-fit">
                  Completed (Archive)
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
