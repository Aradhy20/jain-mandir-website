import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { heroPlaylist } from '../../data/heroPlaylist';
import { useLanguage } from '../../context/LanguageContext';

/**
 * HeroSlider / Hero Video Player Component
 * 
 * Features:
 * - Single persistent background video element with strict CSS isolation (isolation: isolate).
 * - Sequential auto-advancing playlist:
 *     1. Kamal Mandir (kamal_mandir_2.mp4)
 *     2. Sacred Heights (sumeru_parvat_2.mp4)
 *     3. Sumeru Parvat (sumeru_parvat_3.mp4)
 *     4. Divine Architecture (sumeru_parvat_5.mp4)
 *     5. Spiritual Peace (sumeru_parvat_6.mp4)
 * - Matching synchronized title and subtitle for each clip in the sequence.
 * - Circular loop: restarts from clip 1 after the final clip finishes.
 * - No duplicate video elements, no overlay ghosting, and no opacity bleed.
 * - Dark gradient overlay sits above video (z-index 2) and below text content (z-index 10).
 * - Fallback poster support and prefers-reduced-motion accessibility compliance.
 */
export default function HeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isReducedMotion, setIsReducedMotion] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });
  const videoRef = useRef(null);
  const navigate = useNavigate();
  const { t } = useLanguage();

  const currentVideo = heroPlaylist[currentIndex] || heroPlaylist[0];

  // Listen to prefers-reduced-motion preference changes
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const handleMotionChange = (e) => setIsReducedMotion(e.matches);
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleMotionChange);
      return () => mediaQuery.removeEventListener('change', handleMotionChange);
    }
  }, []);

  // Advance to the next video sequentially in the playlist
  const handleVideoEnded = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % heroPlaylist.length);
  }, []);

  // Handle video loading or playback errors gracefully
  const handleVideoError = useCallback((e) => {
    console.warn(`[HeroVideo] Video playback issue for "${currentVideo.title}". Auto-advancing:`, e);
    // Gracefully advance to next video so hero never gets permanently stuck
    setCurrentIndex((prev) => (prev + 1) % heroPlaylist.length);
  }, [currentVideo.title]);

  // Safe playback trigger when current index changes
  useEffect(() => {
    if (videoRef.current && !isReducedMotion) {
      videoRef.current.load();
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          // Autoplay policy or interruptions handled cleanly
          console.info('[HeroVideo] Autoplay note:', err.message);
        });
      }
    }
  }, [currentIndex, isReducedMotion]);

  return (
    <section 
      aria-label="Welcome Hero"
      className="relative h-screen h-[100svh] w-full overflow-hidden bg-primary-dark"
      style={{ isolation: 'isolate' }}
    >
      {/* 1. Background Video Layer - Strictly Single Media Element */}
      {isReducedMotion ? (
        <img 
          src={currentVideo.poster}
          alt={currentVideo.title}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          style={{ opacity: 1, zIndex: 1 }}
        />
      ) : (
        <video 
          ref={videoRef}
          autoPlay 
          muted 
          playsInline
          preload="auto"
          poster={currentVideo.poster}
          onEnded={handleVideoEnded}
          onError={handleVideoError}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          style={{ opacity: 1, zIndex: 1 }}
          src={currentVideo.video}
        />
      )}
      
      {/* 2. Consistent Cinematic Dark Gradient Overlay (z-index 2) */}
      <div 
        className="absolute inset-0 bg-black/40 bg-gradient-to-b from-black/60 via-black/25 to-black/80 pointer-events-none"
        style={{ zIndex: 2 }}
      />
      
      {/* 3. Hero Content Layer (z-index 10) */}
      <div 
        className="relative inset-0 h-full w-full flex flex-col items-center justify-center text-center px-4"
        style={{ zIndex: 10 }}
      >
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-secondary font-bold tracking-[0.2em] uppercase text-xs sm:text-sm mb-4 drop-shadow-md"
        >
          {t(
            'Welcome to Shri Digambar Jain Atishaya Kshetra, Jambudweep',
            'श्री दिगम्बर जैन अतिशय क्षेत्र, जम्बूद्वीप हस्तिनापुर में आपका स्वागत है'
          )}
        </motion.span>
        
        {/* Animated text sequence matching each playing video */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center max-w-4xl"
          >
            <h1 className="text-4xl sm:text-6xl md:text-8xl font-bold text-white mb-6 tracking-tight drop-shadow-2xl font-serif">
              {t(currentVideo.title, currentVideo.title_hi || 'जम्बूद्वीप हस्तिनापुर')}
            </h1>
            
            <p className="text-lg sm:text-xl md:text-2xl text-gray-200 max-w-3xl drop-shadow-md mb-10 font-light italic leading-relaxed">
              {t(
                currentVideo.subtitle,
                currentVideo.subtitle_hi || 'जैन ब्रह्मांड विज्ञान, आध्यात्मिक विरासत और पूज्य गणिनी ज्ञानमती माताजी की पावन प्रेरणा का अद्भुत केंद्र।'
              )}
            </p>
          </motion.div>
        </AnimatePresence>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <button 
            onClick={() => navigate('/jambudweep')}
            className="bg-primary hover:bg-primary-dark text-white px-7 sm:px-9 py-3.5 rounded-full font-semibold text-sm sm:text-base transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 active:scale-95"
          >
            {t('Explore Jambudweep', 'जम्बूद्वीप को जानें')}
          </button>
          <button 
            onClick={() => navigate('/pilgrim-guide')}
            className="bg-secondary hover:bg-secondary/90 text-primary-dark px-7 sm:px-9 py-3.5 rounded-full font-bold text-sm sm:text-base transition-all shadow-xl hover:-translate-y-1 active:scale-95"
          >
            {t('Plan Your Visit', 'यात्रा योजना')}
          </button>
          <button 
            onClick={() => navigate('/learn')}
            className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-7 sm:px-9 py-3.5 rounded-full font-semibold text-sm sm:text-base transition-all hover:-translate-y-1 active:scale-95"
          >
            {t('Jain Learning Centre', 'जैन ज्ञान केंद्र')}
          </button>
        </motion.div>
      </div>

      {/* 4. Playlist Progress Indicators (z-index 20) */}
      <div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2.5"
        style={{ zIndex: 20 }}
        role="tablist"
        aria-label="Hero video playlist"
      >
        {heroPlaylist.map((item, idx) => (
          <button
            key={item.id}
            role="tab"
            aria-selected={idx === currentIndex}
            aria-label={`Switch to video ${idx + 1}: ${item.title}`}
            onClick={() => setCurrentIndex(idx)}
            className={`h-1.5 transition-all duration-500 rounded-full ${
              idx === currentIndex 
                ? 'w-10 sm:w-12 bg-primary shadow-lg' 
                : 'w-2.5 sm:w-3 bg-white/40 hover:bg-white/80'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
