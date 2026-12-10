import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, BookOpen, ArrowRight, Sparkles } from 'lucide-react';

export default function ExploreAndLearn() {
  return (
    <section
      className="py-16 sm:py-20 bg-[#FFFBF0] border-y border-primary/10 overflow-hidden"
      aria-label="Explore Virtual Tour and Jain Knowledge Library"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-3">
            <Sparkles size={14} className="text-secondary" />
            <span>Explore & Learn</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-text-main mb-3">
            Experience Hastinapur & Its Sacred Literature
          </h2>
          <p className="text-sm sm:text-base text-text-muted leading-relaxed">
            Walk digitally through the physical Jambudweep cosmology campus or explore the 350+ literary works composed by Pujya Ganini Pramukh Shri 105 Gyanmati Mataji.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {/* Virtual Jambudweep Tour Card */}
          <div className="group rounded-3xl bg-white border border-primary/15 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col">
            <div className="relative h-64 sm:h-72 overflow-hidden bg-neutral-900">
              <img
                src="/use-assets/23.jpg"
                alt="Aerial view of Mount Sumeru and circular Jambudweep mandala at Hastinapur"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-white">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm text-xs font-bold">
                  <Compass size={13} className="text-secondary" />
                  <span>9 Verified Campus Stops</span>
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-serif font-bold text-text-main mb-2">
                  Virtual Jambudweep Tour
                </h3>
                <p className="text-sm text-text-muted leading-relaxed mb-6">
                  Inspect Mount Sumeru, Kamal Mandir, Dhyan Mandir, Lavana Samudra Canal, Bhagwan Rishabhdev Aahar Mahal, and the Ashtapad Complex with our interactive aerial orientation map and high-resolution zoom inspector.
                </p>
              </div>
              <div>
                <Link
                  to="/virtual-tour"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white text-sm font-bold hover:bg-primary-dark transition shadow"
                >
                  <span>Start Virtual Tour</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>

          {/* Jain Digital Knowledge Library Card */}
          <div className="group rounded-3xl bg-white border border-primary/15 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col">
            <div className="relative h-64 sm:h-72 overflow-hidden bg-primary-dark">
              <img
                src="/assets/images/press-500-granth-digitization.webp"
                alt="Jain Digital Knowledge Library and digitized Agam Granths at Jambudweep Hastinapur"
                loading="lazy"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-white">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm text-xs font-bold">
                  <BookOpen size={13} className="text-secondary" />
                  <span>352+ Catalogued Works • 12 Subjects</span>
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-serif font-bold text-text-main mb-2">
                  Jain Digital Knowledge Library
                </h3>
                <p className="text-sm text-text-muted leading-relaxed mb-6">
                  Search bilingual Hindi Devanagari and English titles authored by Pujya Ganini Pramukh Shri 105 Gyanmati Mataji — from Agam commentaries and Vidhans to Jainebooks digitized volumes and Granth Suchi records.
                </p>
              </div>
              <div>
                <Link
                  to="/jain-library"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-secondary text-primary-dark text-sm font-bold hover:bg-secondary/90 transition shadow"
                >
                  <span>Explore the Library</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
