import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { heroPlaylist } from '../../data/heroPlaylist';
import { useLanguage } from '../../context/LanguageContext';

export default function HeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [enableVideo, setEnableVideo] = useState(false);
  const [isReducedMotion, setIsReducedMotion] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });
  const videoRef = useRef(null);
  const navigate = useNavigate();
  const { t, localizedPath } = useLanguage();

  const currentVideo = heroPlaylist[currentIndex] || heroPlaylist[0];
  const heroImageSrc =
    currentIndex === 0
      ? '/assets/images/jambudweep-sumeru-parvat-wide.webp'
      : currentVideo.poster || '/assets/images/jambudweep-sumeru-parvat-wide.webp';

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionChange = (e) => setIsReducedMotion(e.matches);
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleMotionChange);
      return () => mediaQuery.removeEventListener('change', handleMotionChange);
    }
  }, []);

  // Defer background video on desktop only so mobile 4G gets instant WebP LCP
  useEffect(() => {
    if (typeof window === 'undefined' || isReducedMotion || window.innerWidth < 768) {
      setEnableVideo(false);
      return;
    }
    const timer = setTimeout(() => setEnableVideo(true), 900);
    return () => clearTimeout(timer);
  }, [isReducedMotion]);

  const handleVideoEnded = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % heroPlaylist.length);
  }, []);

  const handleVideoError = useCallback(() => {
    setEnableVideo(false);
  }, []);

  useEffect(() => {
    if (enableVideo && videoRef.current && !isReducedMotion) {
      videoRef.current.load();
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {});
      }
    }
  }, [currentIndex, enableVideo, isReducedMotion]);

  return (
    <section
      aria-label="Welcome Hero"
      className="relative min-h-[640px] h-[100svh] max-h-[960px] w-full overflow-hidden bg-primary-dark"
      style={{ isolation: 'isolate' }}
    >
      {/* 1. Instant LCP Hero WebP Layer */}
      <img
        src={heroImageSrc}
        alt={`${currentVideo.title} at Shri Digambar Jain Atishaya Kshetra, Jambudweep Hastinapur`}
        fetchPriority="high"
        loading="eager"
        decoding="sync"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        style={{ zIndex: 1 }}
      />

      {/* Optional deferred desktop background video */}
      {enableVideo && !isReducedMotion && (
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          preload="none"
          poster={heroImageSrc}
          onEnded={handleVideoEnded}
          onError={handleVideoError}
          className="hidden md:block absolute inset-0 w-full h-full object-cover pointer-events-none"
          style={{ zIndex: 1 }}
          src={currentVideo.video}
        />
      )}

      {/* 2. Calm Concentric Jambudvipa Mandala Watermark */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-15"
        style={{ zIndex: 2 }}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 400 400"
          className="w-[460px] h-[460px] sm:w-[680px] sm:h-[680px] text-secondary animate-[spin_90s_linear_infinite] motion-reduce:animate-none"
          fill="none"
        >
          <circle cx="200" cy="200" r="190" stroke="currentColor" strokeWidth="1" strokeDasharray="6 6" />
          <circle cx="200" cy="200" r="145" stroke="currentColor" strokeWidth="1" />
          <circle cx="200" cy="200" r="95" stroke="currentColor" strokeWidth="1" strokeDasharray="3 5" />
          <circle cx="200" cy="200" r="45" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      </div>

      {/* 3. Cinematic Gradient Overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/45 to-black/80 pointer-events-none"
        style={{ zIndex: 3 }}
      />

      {/* 4. Hero Content Layer — Immediately visible (no opacity:0 gate on initial load) */}
      <div
        className="relative h-full w-full flex flex-col items-center justify-center text-center px-4 pt-16 pb-16"
        style={{ zIndex: 10 }}
      >
        <span className="text-secondary font-bold tracking-[0.08em] sm:tracking-[0.22em] uppercase text-[11px] sm:text-sm mb-3 sm:mb-4 drop-shadow-md max-w-full">
          {t(
            'Hastinapur, Uttar Pradesh • Jambudweep Tirth',
            'हस्तिनापुर, उत्तर प्रदेश • जम्बूद्वीप तीर्थ'
          )}
        </span>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentIndex}
            initial={isReducedMotion ? false : { opacity: 0.25, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={isReducedMotion ? undefined : { opacity: 0.25, y: -8 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center max-w-4xl"
          >
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white mb-4 sm:mb-6 tracking-tight drop-shadow-2xl font-serif leading-[1.15]">
              {t(
                currentIndex === 0
                  ? 'Discover the Sacred Heritage of Jambudweep, Hastinapur'
                  : currentVideo.title,
                currentIndex === 0
                  ? 'जम्बूद्वीप हस्तिनापुर की पवित्र आध्यात्मिक विरासत का अनुभव करें'
                  : currentVideo.title_hi || 'जम्बूद्वीप हस्तिनापुर'
              )}
            </h1>

            <p className="text-base sm:text-xl md:text-2xl text-gray-100 max-w-3xl drop-shadow-md mb-8 sm:mb-10 font-light leading-relaxed px-2">
              {t(
                currentIndex === 0
                  ? 'Explore the magnificent Jambudweep complex, understand Jain cosmology, and discover the spiritual legacy of Ganini Pramukh Shri Gyanmati Mataji in Hastinapur.'
                  : currentVideo.subtitle,
                currentIndex === 0
                  ? 'यहाँ जम्बूद्वीप की भव्य रचना का दर्शन करें, जैन ब्रह्मांड विज्ञान को समझें, पूज्य ज्ञानमती माताजी के योगदान को जानें तथा हस्तिनापुर की पवित्र तीर्थ परंपरा का अनुभव करें।'
                  : currentVideo.subtitle_hi ||
                      'जैन ब्रह्मांड विज्ञान और पूज्य गणिनी ज्ञानमती माताजी की पावन प्रेरणा का अद्भुत केंद्र।'
              )}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto max-w-xs sm:max-w-none">
          <button
            type="button"
            onClick={() => navigate(localizedPath('/virtual-tour'))}
            className="bg-amber-600 hover:bg-amber-700 text-white px-7 sm:px-9 py-3.5 rounded-full font-bold text-sm sm:text-base transition-all shadow-xl hover:shadow-2xl hover:-translate-y-0.5 active:scale-95 min-h-[48px]"
          >
            {t('Start Virtual Tour →', 'वर्चुअल दर्शन शुरू करें →')}
          </button>
          <button
            type="button"
            onClick={() => navigate(localizedPath('/pilgrim-guide'))}
            className="bg-primary hover:bg-primary-dark text-white border border-white/25 px-7 sm:px-9 py-3.5 rounded-full font-semibold text-sm sm:text-base transition-all shadow-xl hover:-translate-y-0.5 active:scale-95 min-h-[48px]"
          >
            {t('Plan Your Visit', 'यात्रा योजना')}
          </button>
          <button
            type="button"
            onClick={() => navigate(localizedPath('/learn'))}
            className="bg-white/15 hover:bg-white/25 backdrop-blur-md text-white border border-white/30 px-7 sm:px-9 py-3.5 rounded-full font-semibold text-sm sm:text-base transition-all hover:-translate-y-0.5 active:scale-95 min-h-[48px]"
          >
            {t('Jain Learning Centre', 'जैन ज्ञान केंद्र')}
          </button>
        </div>
      </div>

      {/* 5. Accessible Playlist Progress Indicators (min 28x28 hit area) */}
      <div
        className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-1"
        style={{ zIndex: 20 }}
        role="tablist"
        aria-label="Hero showcase slides"
      >
        {heroPlaylist.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={idx === currentIndex}
            aria-label={`Switch to slide ${idx + 1}: ${item.title}`}
            onClick={() => setCurrentIndex(idx)}
            className="min-w-[28px] min-h-[28px] flex items-center justify-center p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-full"
          >
            <span
              className={`block h-1.5 rounded-full transition-all duration-500 ${
                idx === currentIndex
                  ? 'w-8 sm:w-10 bg-secondary shadow-lg'
                  : 'w-3 bg-white/50 hover:bg-white/85'
              }`}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
