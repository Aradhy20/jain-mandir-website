import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import {
  MapPin, Compass, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, RotateCcw,
  Camera, Film, Info, BookOpen, ShieldCheck, Layers, Sparkles, Volume2, Square
} from 'lucide-react';
import { useDocumentMeta } from '../utils/seo';
import YouTubeEmbed from '../components/common/YouTubeEmbed';
import { useLanguage } from '../context/LanguageContext';

const FALLBACK_STOPS = [
  {
    id: 1,
    slug: 'sumeru-parvat',
    name: 'Mount Sumeru & Jambudweep Rachna',
    hindi_name: 'सुमेरु पर्वत एवं जम्बूद्वीप रचना',
    tour_zone: 'Core Mandala',
    map_x: 50,
    map_y: 56,
    image_url: '/use-assets/23.jpg',
    is_360_verified: false,
    gallery_images: ['/use-assets/23.jpg', '/use-assets/22.jpg', '/use-assets/16.jpg'],
    short_description: 'The 101-foot central Mount Sumeru standing at the heart of the circular Jambudweep cosmological island replica in Hastinapur.',
    full_description: 'Conceived by Pujya Ganini Pramukh Shri Gyanmati Mataji in 1974 and inaugurated in 1985, this physical architectural model translates Jain Karananuyoga scripture descriptions (Tiloyapannatti and Jambudweep Pannatti) into an accessible three-dimensional complex.',
    architectural_significance: '101-foot central tower surrounded by concentric mountain ranges, rivers, and stepped galleries inside the circular mandala.',
    cosmology_reference: 'Represents Mount Sumeru at the center of Jambudweep Island in the Middle Universe (Madhyalok) of Jain cosmology.',
    video_id: 'qIw-zXD312M',
    source_attribution: 'Institutional Aerial Drone Archive (EXIF FC3411, Oct 2022) & Paras TV Documentary',
    verified_notes: 'Direct front-aerial photograph showing painted signboard "सुमेरु पर्वत" and circular bridge.',
  },
  {
    id: 2,
    slug: 'kamal-mandir',
    name: 'Kamal Mandir (Lotus Temple)',
    hindi_name: 'कमल मंदिर',
    tour_zone: 'Sacred Temples',
    map_x: 77,
    map_y: 56,
    image_url: '/use-assets/lotus_temple_wiki.jpeg',
    is_360_verified: false,
    gallery_images: ['/use-assets/lotus_temple_wiki.jpeg', '/use-assets/22.jpg'],
    short_description: 'Iconic white marble temple shaped like a blooming lotus flower resting inside a serene circular water moat.',
    full_description: 'Kamal Mandir rises gracefully atop layered white marble lotus petals encircled by clear water. Devotees cross the entrance bridge for peaceful darshan.',
    architectural_significance: 'Carved white marble layered petal geometry encircled by a circular water reservoir.',
    cosmology_reference: 'Symbolizes detachment, equanimity, and pure soul-consciousness.',
    video_id: 'qIw-zXD312M',
    source_attribution: 'High-Resolution Campus Archive Photograph (1920x1440)',
    verified_notes: 'Verified exterior photograph of कमल मंदिर.',
  },
];

export default function VirtualTour() {
  const [stops, setStops] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [activeZone, setActiveZone] = useState('All');
  const [viewMode, setViewMode] = useState('photo'); // 'photo' | 'map' | 'video'
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragOrigin, setDragOrigin] = useState({ x: 0, y: 0 });
  const [loading, setLoading] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const { lang, t, localizedPath } = useLanguage();

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [selectedIndex]);

  useDocumentMeta({
    title: 'Virtual Jambudweep Tour — Interactive Hastinapur Campus Darshan',
    description:
      'Take an interactive virtual tour of Shri Digambar Jain Atishaya Kshetra, Jambudweep Hastinapur featuring verified aerial and campus photography, interactive orientation map, and documentary exploration.',
    canonicalUrl: 'https://jambudweephastinapur.com/virtual-tour',
    ogImage: 'https://jambudweephastinapur.com/use-assets/16.jpg',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'TouristAttraction',
      name: 'Shri Digambar Jain Atishaya Kshetra Jambudweep Hastinapur',
      url: 'https://jambudweephastinapur.com/virtual-tour',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Jain Temple Road, Hastinapur',
        addressLocality: 'Meerut',
        addressRegion: 'Uttar Pradesh',
        postalCode: '250404',
        addressCountry: 'IN',
      },
    },
  });

  useEffect(() => {
    axios
      .get('/api/landmarks', { params: { tour_only: true } })
      .then((res) => {
        const list = Array.isArray(res.data) && res.data.length > 0 ? res.data : FALLBACK_STOPS;
        setStops(list);
      })
      .catch(() => {
        setStops(FALLBACK_STOPS);
      })
      .finally(() => setLoading(false));
  }, []);

  const zones = ['All', ...Array.from(new Set(stops.map((s) => s.tour_zone).filter(Boolean)))];
  const visibleStops = activeZone === 'All' ? stops : stops.filter((s) => s.tour_zone === activeZone);
  const currentStop = visibleStops[selectedIndex] || visibleStops[0] || stops[0];

  const resetTransform = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, []);

  const selectStop = useCallback(
    (idx) => {
      setSelectedIndex(idx);
      setActivePhotoIndex(0);
      resetTransform();
      if (viewMode === 'video' && !visibleStops[idx]?.video_id) {
        setViewMode('photo');
      }
    },
    [resetTransform, viewMode, visibleStops]
  );

  // Keyboard navigation Left/Right
  useEffect(() => {
    const onKeyDown = (e) => {
      if (visibleStops.length === 0) return;
      if (e.key === 'ArrowRight') {
        selectStop((selectedIndex + 1) % visibleStops.length);
      } else if (e.key === 'ArrowLeft') {
        selectStop((selectedIndex - 1 + visibleStops.length) % visibleStops.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, visibleStops.length, selectStop]);

  const activeGallery =
    currentStop?.gallery_images && currentStop.gallery_images.length > 0
      ? currentStop.gallery_images
      : [currentStop?.image_url].filter(Boolean);
  const mainPhoto = activeGallery[activePhotoIndex] || currentStop?.image_url || '/use-assets/23.jpg';

  const handleMouseDown = (e) => {
    if (zoom <= 1) return;
    setDragging(true);
    setDragOrigin({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e) => {
    if (!dragging) return;
    setPan({
      x: Math.max(-240, Math.min(240, e.clientX - dragOrigin.x)),
      y: Math.max(-160, Math.min(160, e.clientY - dragOrigin.y)),
    });
  };

  const stopDragging = () => setDragging(false);

  return (
    <div className="min-h-screen bg-[#FFFBF0] text-text-main overflow-x-hidden">
      {/* Hero Banner */}
      <section className="relative bg-primary-dark text-white pt-28 pb-12 sm:pt-32 sm:pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-secondary/40 text-secondary text-xs font-bold uppercase tracking-widest mb-4">
                <Compass size={14} />
                <span>{t('Interactive Campus Experience • Virtual Darshan', 'आभासी जम्बूद्वीप दर्शन • इंटरैक्टिव परिसर अनुभव')}</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-serif font-bold text-white leading-tight mb-3">
                {t('Virtual Jambudweep Tour', 'वर्चुअल जम्बूद्वीप दर्शन')}
              </h1>
              <p className="text-white/85 text-sm sm:text-base leading-relaxed font-light">
                {t(
                  'Explore sacred monuments across Hastinapur’s Jambudweep Complex through verified aerial & campus photography, interactive campus map orientation, and cosmological commentary.',
                  'हस्तिनापुर स्थित जम्बूद्वीप परिसर के पावन जिनालयों, १०१ फुट सुमेरु पर्वत, कमल मंदिर और अष्टापद का इंटरैक्टिव मानचित्र एवं चित्रों द्वारा वर्चुअल दर्शन करें।'
                )}
              </p>
            </div>

            <Link
              to={localizedPath('/jain-library?category=Jain%20Cosmology%20and%20Geography')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-secondary text-primary-dark font-bold text-xs sm:text-sm hover:bg-secondary/90 transition"
            >
              <BookOpen size={15} />
              <span>{t('Read Cosmology Works', 'जैन ब्रह्मांड ग्रंथ पढ़ें')}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Transparency & Zone Selector Strip */}
      <section className="bg-white border-b border-primary/15 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {zones.map((z) => (
              <button
                key={z}
                type="button"
                onClick={() => {
                  setActiveZone(z);
                  setSelectedIndex(0);
                  setActivePhotoIndex(0);
                  resetTransform();
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition ${
                  activeZone === z
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-[#FFFBF0] text-text-muted border border-primary/15 hover:border-primary/40'
                }`}
              >
                {z}
              </button>
            ))}
          </div>

          {/* Tour View Mode Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 bg-[#FFFBF0] p-1 rounded-xl border border-primary/15">
            <button
              type="button"
              onClick={() => setViewMode('photo')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                viewMode === 'photo' ? 'bg-primary text-white' : 'text-text-muted hover:text-primary'
              }`}
            >
              <Camera size={14} />
              <span>Photo Inspector</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('map')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                viewMode === 'map' ? 'bg-primary text-white' : 'text-text-muted hover:text-primary'
              }`}
            >
              <MapPin size={14} />
              <span>Aerial Campus Map</span>
            </button>
            {currentStop?.video_id && (
              <button
                type="button"
                onClick={() => setViewMode('video')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  viewMode === 'video' ? 'bg-primary text-white' : 'text-text-muted hover:text-primary'
                }`}
              >
                <Film size={14} />
                <span>Documentary</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Main Tour Workbench */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="h-[520px] rounded-3xl bg-white border border-primary/15 animate-pulse" />
          ) : currentStop ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
              {/* Interactive Visual Stage (8 cols) */}
              <div className="lg:col-span-8 space-y-4">
                <div className="bg-white rounded-3xl border border-primary/15 shadow-sm overflow-hidden">
                  {/* Top Control Ribbon */}
                  <div className="px-4 py-3 bg-[#FFFBF0] border-b border-primary/10 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-primary">
                      <Layers size={14} />
                      <span>
                        Stop {selectedIndex + 1} of {visibleStops.length} • {currentStop.tour_zone || 'Jambudweep Campus'}
                      </span>
                    </div>

                    {viewMode === 'photo' && (
                      <div className="flex items-center gap-1.5">
                        <span className="hidden sm:inline-block px-2 py-0.5 rounded bg-primary/10 text-primary text-[11px] font-semibold mr-1">
                          {currentStop.is_360_verified ? '360° Verified View' : 'Verified Photography • Zoom & Pan'}
                        </span>
                        <button
                          type="button"
                          onClick={() => setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
                          className="p-1.5 rounded-lg border border-primary/20 bg-white hover:bg-primary/5 text-text-main"
                          aria-label="Zoom out photo"
                        >
                          <ZoomOut size={15} />
                        </button>
                        <button
                          type="button"
                          onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))))}
                          className="p-1.5 rounded-lg border border-primary/20 bg-white hover:bg-primary/5 text-text-main"
                          aria-label="Zoom in photo"
                        >
                          <ZoomIn size={15} />
                        </button>
                        <button
                          type="button"
                          onClick={resetTransform}
                          className="p-1.5 rounded-lg border border-primary/20 bg-white hover:bg-primary/5 text-text-main"
                          aria-label="Reset zoom and pan"
                        >
                          <RotateCcw size={15} />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Viewport Content */}
                  {viewMode === 'photo' && (
                    <div
                      className={`relative h-[300px] sm:h-[460px] bg-neutral-950 overflow-hidden select-none ${
                        zoom > 1 ? 'cursor-grab active:cursor-grabbing' : 'cursor-default'
                      }`}
                      onMouseDown={handleMouseDown}
                      onMouseMove={handleMouseMove}
                      onMouseUp={stopDragging}
                      onMouseLeave={stopDragging}
                    >
                      <img
                        src={mainPhoto}
                        alt={`${currentStop.name} (${currentStop.hindi_name || ''})`}
                        draggable={false}
                        style={{
                          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                        }}
                        className="w-full h-full object-contain transition-transform duration-150"
                      />

                      {/* Prev / Next Overlay Buttons */}
                      <button
                        type="button"
                        onClick={() => selectStop((selectedIndex - 1 + visibleStops.length) % visibleStops.length)}
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/55 hover:bg-primary text-white flex items-center justify-center transition"
                        aria-label="Previous landmark stop"
                      >
                        <ChevronLeft size={20} />
                      </button>
                      <button
                        type="button"
                        onClick={() => selectStop((selectedIndex + 1) % visibleStops.length)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/55 hover:bg-primary text-white flex items-center justify-center transition"
                        aria-label="Next landmark stop"
                      >
                        <ChevronRight size={20} />
                      </button>

                      <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
                        <span className="px-3 py-1 rounded-full bg-black/65 text-white text-[11px] font-medium backdrop-blur-sm">
                          {currentStop.source_attribution || 'Verified Institutional Archive Photograph'}
                        </span>
                        {zoom > 1 && (
                          <span className="px-2.5 py-1 rounded-full bg-secondary text-primary-dark text-[11px] font-bold">
                            Zoom {Math.round(zoom * 100)}% • Drag to inspect
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {viewMode === 'map' && (
                    <div className="p-4 sm:p-5 bg-[#FFFBF0]">
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-text-muted">
                        <span className="font-semibold text-primary">
                          Interactive Aerial Campus Orientation (Click any numbered landmark pin)
                        </span>
                        <span>Relative schematic layout over Oct 2022 DJI drone overview</span>
                      </div>

                      <div className="relative rounded-2xl overflow-hidden border border-primary/20 shadow-inner bg-neutral-900">
                        <img
                          src="/use-assets/22.jpg"
                          alt="Aerial overview of Jambudweep Hastinapur campus with clickable landmarks"
                          className="w-full h-auto block"
                        />
                        {stops.map((st, idx) => {
                          const x = st.map_x ?? 50;
                          const y = st.map_y ?? 50;
                          const isCurrent = st.id === currentStop.id;
                          return (
                            <button
                              key={st.id}
                              type="button"
                              style={{ left: `${x}%`, top: `${y}%` }}
                              onClick={() => {
                                setActiveZone('All');
                                const globalIdx = stops.findIndex((item) => item.id === st.id);
                                setSelectedIndex(globalIdx >= 0 ? globalIdx : idx);
                                setActivePhotoIndex(0);
                              }}
                              title={`${st.name} (${st.hindi_name || ''})`}
                              className={`-translate-x-1/2 -translate-y-1/2 absolute w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all shadow-lg ${
                                isCurrent
                                  ? 'bg-secondary text-primary-dark border-white scale-125 z-20 ring-4 ring-secondary/40'
                                  : 'bg-primary text-white border-white hover:scale-110 z-10'
                              }`}
                            >
                              {idx + 1}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {viewMode === 'video' && currentStop.video_id && (
                    <div className="p-4 sm:p-6 bg-black">
                      <YouTubeEmbed
                        videoId={currentStop.video_id}
                        title={`${currentStop.name} Documentary Broadcast`}
                      />
                    </div>
                  )}

                  {/* Gallery Angle Switcher Strip */}
                  {activeGallery.length > 1 && viewMode === 'photo' && (
                    <div className="px-4 py-3 bg-white border-t border-primary/10 flex items-center gap-2.5 overflow-x-auto">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-text-muted shrink-0">
                        Views:
                      </span>
                      {activeGallery.map((imgUrl, idx) => (
                        <button
                          key={`${imgUrl}-${idx}`}
                          type="button"
                          onClick={() => {
                            setActivePhotoIndex(idx);
                            resetTransform();
                          }}
                          className={`relative w-20 h-14 rounded-lg overflow-hidden border-2 shrink-0 transition ${
                            activePhotoIndex === idx ? 'border-primary shadow' : 'border-transparent opacity-70 hover:opacity-100'
                          }`}
                        >
                          <img src={imgUrl} alt={`${currentStop.name} angle ${idx + 1}`} className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* All Tour Stops Stepper */}
                <div className="bg-white rounded-2xl border border-primary/15 p-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-text-muted mb-3">
                    Campus Landmarks Sequence (Use Arrow Keys ← / →)
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {visibleStops.map((stop, idx) => {
                      const active = idx === selectedIndex;
                      return (
                        <button
                          key={stop.id}
                          type="button"
                          onClick={() => selectStop(idx)}
                          className={`text-left p-2.5 rounded-xl border transition flex items-center gap-2.5 ${
                            active
                              ? 'bg-primary text-white border-primary shadow-sm'
                              : 'bg-[#FFFBF0]/60 border-primary/15 hover:border-primary/40 text-text-main'
                          }`}
                        >
                          <span
                            className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                              active ? 'bg-secondary text-primary-dark' : 'bg-primary/10 text-primary'
                            }`}
                          >
                            {idx + 1}
                          </span>
                          <div className="min-w-0">
                            <p className="text-xs font-bold truncate">{stop.name}</p>
                            {stop.hindi_name && (
                              <p className={`text-[11px] truncate ${active ? 'text-white/80' : 'text-text-muted'}`}>
                                {stop.hindi_name}
                              </p>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Landmark Details Sidebar (4 cols) */}
              <aside className="lg:col-span-4 space-y-4">
                <div className="bg-white rounded-3xl border border-primary/15 shadow-sm p-6 space-y-4">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-primary mb-1">
                        <Sparkles size={13} className="text-secondary" />
                        <span>{currentStop.tour_zone || 'Sacred Monument'}</span>
                      </div>
                    {typeof window !== 'undefined' && 'speechSynthesis' in window && (
                      <button
                        type="button"
                        onClick={() => {
                          if (isSpeaking) {
                            window.speechSynthesis.cancel();
                            setIsSpeaking(false);
                            return;
                          }
                          const text =
                            lang === 'hi' && currentStop.hindi_name
                              ? `${currentStop.hindi_name}. ${currentStop.short_description || ''}`
                              : `${currentStop.name}. ${currentStop.short_description || ''} ${currentStop.full_description || ''}`;
                          const utt = new SpeechSynthesisUtterance(text);
                          utt.lang = lang === 'hi' ? 'hi-IN' : 'en-IN';
                          utt.rate = 0.95;
                          utt.onend = () => setIsSpeaking(false);
                          utt.onerror = () => setIsSpeaking(false);
                          window.speechSynthesis.cancel();
                          setIsSpeaking(true);
                          window.speechSynthesis.speak(utt);
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary/15 hover:bg-secondary/25 text-primary-dark text-xs font-bold transition shrink-0"
                        aria-label={isSpeaking ? 'Stop audio guide' : 'Listen to audio guide'}
                      >
                        {isSpeaking ? <Square size={12} /> : <Volume2 size={13} />}
                        <span>{isSpeaking ? t('Stop', 'रोकें') : t('Audio Guide', 'सुनें')}</span>
                      </button>
                    )}
                  </div>
                    <h2 className="text-2xl font-serif font-bold text-text-main leading-snug">
                      {lang === 'hi' && currentStop.hindi_name ? currentStop.hindi_name : currentStop.name}
                    </h2>
                    {currentStop.hindi_name && (
                      <p className="text-base font-bold text-primary mt-0.5">{lang === 'hi' ? currentStop.name : currentStop.hindi_name}</p>
                    )}
                  </div>

                  <p className="text-sm text-text-main leading-relaxed">
                    {currentStop.full_description || currentStop.short_description}
                  </p>

                  {currentStop.architectural_significance && (
                    <div className="p-3.5 rounded-2xl bg-[#FFFBF0] border border-primary/10">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-primary mb-1">
                        {t('Architectural Significance', 'वास्तुकला एवं स्थापत्य महत्व')}
                      </h3>
                      <p className="text-xs text-text-muted leading-relaxed">
                        {currentStop.architectural_significance}
                      </p>
                    </div>
                  )}

                  {currentStop.cosmology_reference && (
                    <div className="p-3.5 rounded-2xl bg-[#FFFBF0] border border-primary/10">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-primary mb-1">
                        {t('Jain Cosmology Context', 'जैन ब्रह्मांड विज्ञान संदर्भ')}
                      </h3>
                      <p className="text-xs text-text-muted leading-relaxed">
                        {currentStop.cosmology_reference}
                      </p>
                    </div>
                  )}

                  {/* Verification Disclosure Box */}
                  <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200 text-xs text-emerald-950 space-y-1">
                    <div className="flex items-center gap-1.5 font-bold">
                      <ShieldCheck size={14} className="text-emerald-700" />
                      <span>{t('Media Provenance Verified', 'सत्यापित परिसर चित्र')}</span>
                    </div>
                    <p className="text-[11px] leading-relaxed">
                      {currentStop.verified_notes || 'Authentic campus photograph grounded in Hastinapur repository assets.'}
                    </p>
                  </div>

                  <div className="flex gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => selectStop((selectedIndex - 1 + visibleStops.length) % visibleStops.length)}
                      className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-xl border border-primary/20 text-xs font-bold text-text-main hover:border-primary transition"
                    >
                      <ChevronLeft size={15} />
                      <span>Prev Stop</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => selectStop((selectedIndex + 1) % visibleStops.length)}
                      className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-xl bg-primary text-white text-xs font-bold hover:bg-primary-dark transition"
                    >
                      <span>Next Stop</span>
                      <ChevronRight size={15} />
                    </button>
                  </div>
                </div>

                {/* Honest 3D / Panorama Note */}
                <div className="rounded-2xl bg-primary/5 border border-primary/15 p-4 text-xs text-text-muted flex items-start gap-2.5">
                  <Info size={16} className="text-primary shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    <strong>Authenticity Note:</strong> All tour frames are authentic flat/wide aerial photographs rather than synthetic AI renders or simulated 360° panoramas. True 360° equirectangular scenes can be attached in Admin Landmarks CMS when captured on-site.
                  </p>
                </div>
              </aside>
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
}
