import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Play, Pause, Download, Music, FileText, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function BhajanAudioPlayer() {
  const { t, lang } = useLanguage();
  const [tracks, setTracks] = useState([]);
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState('0:00');
  const [lyricsTrack, setLyricsTrack] = useState(null);
  const audioRef = useRef(null);

  useEffect(() => {
    let active = true;
    axios
      .get('/api/bhajan-audios')
      .then((res) => {
        if (active && Array.isArray(res.data)) {
          setTracks(res.data);
        }
      })
      .catch(() => {
        // Optional audio list; stays empty if not yet uploaded
      });
    return () => {
      active = false;
    };
  }, []);

  const formatTime = (secs) => {
    if (!secs || Number.isNaN(secs)) return '0:00';
    const mins = Math.floor(secs / 60);
    const rem = Math.floor(secs % 60);
    return `${mins}:${String(rem).padStart(2, '0')}`;
  };

  const handleTogglePlay = (track) => {
    const audio = audioRef.current;
    if (!audio) return;

    if (currentTrack?.id === track.id) {
      if (isPlaying) {
        audio.pause();
        setIsPlaying(false);
      } else {
        audio.play().catch(() => {});
        setIsPlaying(true);
      }
      return;
    }

    setCurrentTrack(track);
    setProgress(0);
    audio.src = track.audio_url;
    audio.play().catch(() => {});
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;
    setProgress((audio.currentTime / audio.duration) * 100);
    setCurrentTime(formatTime(audio.currentTime));
  };

  const handleSeek = (e) => {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;
    const pct = Number(e.target.value);
    audio.currentTime = (pct / 100) * audio.duration;
    setProgress(pct);
  };

  return (
    <section
      className="mb-14 rounded-3xl bg-gradient-to-br from-[#1f1217] via-[#2b151e] to-[#170c11] text-white p-6 sm:p-8 border border-[#C9973E]/30 shadow-xl"
      aria-label="Bhajan Audio Collection"
    >
      <audio
        ref={audioRef}
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => setIsPlaying(false)}
        preload="none"
      />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-[#C9973E]/20 border border-[#C9973E]/40 text-[#E5B95C] flex items-center justify-center shrink-0">
            <Music size={22} />
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-300 block">
              {t('Audio Bhajans & Stuti', 'ऑडियो भजन एवं स्तुति संग्रह')}
            </span>
            <h2 className="font-serif text-2xl font-bold text-white">
              {t('Listen & Download Devotional Bhajans', 'भजन सुनें एवं डाउनलोड करें')}
            </h2>
          </div>
        </div>
        <span className="text-xs text-amber-200/80 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
          {t('Newest First • MP3 Stream & Download', 'नवीनतम भजन सबसे ऊपर')}
        </span>
      </div>

      {/* Active Mini-Player Bar */}
      {currentTrack && (
        <div className="mb-6 p-4 rounded-2xl bg-black/40 border border-[#C9973E]/30 flex flex-col sm:flex-row items-center gap-4">
          <button
            type="button"
            onClick={() => handleTogglePlay(currentTrack)}
            className="w-11 h-11 rounded-full bg-[#C9973E] hover:bg-[#b5842e] text-black flex items-center justify-center shrink-0 transition"
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
          </button>
          <div className="flex-1 w-full">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="font-bold text-white truncate">
                {lang === 'hi' && currentTrack.title_hi ? currentTrack.title_hi : currentTrack.title}
              </span>
              <span className="text-amber-200/80 shrink-0 ml-2">
                {currentTime} {currentTrack.duration ? `/ ${currentTrack.duration}` : ''}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={progress}
              onChange={handleSeek}
              aria-label="Audio progress"
              className="w-full accent-[#C9973E] cursor-pointer h-1.5"
            />
          </div>
        </div>
      )}

      {tracks.length === 0 ? (
        <div className="rounded-2xl bg-white/5 border border-white/10 p-6 text-center text-sm text-amber-100/80">
          {t(
            'Audio bhajan MP3 tracks uploaded from the Admin Panel will appear here with instant streaming and download.',
            'एडमिन पैनल से अपलोड किए जाने वाले ऑडियो भजन यहाँ तुरंत सुनने और डाउनलोड के लिए उपलब्ध होंगे।'
          )}
        </div>
      ) : (
        <div className="divide-y divide-white/10 rounded-2xl bg-white/[0.03] border border-white/10 overflow-hidden">
          {tracks.map((track, idx) => {
            const active = currentTrack?.id === track.id;
            const title = lang === 'hi' && track.title_hi ? track.title_hi : track.title;

            return (
              <div
                key={track.id}
                className={`flex items-center justify-between gap-3 px-4 py-3.5 hover:bg-white/[0.06] transition ${
                  active ? 'bg-white/[0.08]' : ''
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-xs font-mono text-white/40 w-5 shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleTogglePlay(track)}
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition ${
                      active && isPlaying
                        ? 'bg-[#C9973E] text-black'
                        : 'bg-white/10 hover:bg-[#C9973E] hover:text-black text-white'
                    }`}
                    aria-label={`Play ${title}`}
                  >
                    {active && isPlaying ? <Pause size={15} /> : <Play size={15} className="ml-0.5" />}
                  </button>
                  <div className="min-w-0">
                    <p className={`text-sm font-semibold truncate ${active ? 'text-amber-300' : 'text-white'}`}>
                      {title}
                    </p>
                    <p className="text-xs text-white/60 truncate">
                      {track.artist || 'Jambudweep Sangh'} {track.duration ? `• ${track.duration}` : ''}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {(track.lyrics || track.lyrics_hi) && (
                    <button
                      type="button"
                      onClick={() => setLyricsTrack(track)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-medium text-white transition"
                    >
                      <FileText size={13} />
                      <span className="hidden sm:inline">{t('Lyrics', 'बोल')}</span>
                    </button>
                  )}
                  <a
                    href={track.audio_url}
                    download
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#C9973E]/20 hover:bg-[#C9973E] text-amber-200 hover:text-black text-xs font-bold border border-[#C9973E]/40 transition"
                    aria-label={`Download ${title}`}
                  >
                    <Download size={13} />
                    <span>{t('Download', 'डाउनलोड')}</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Lyrics Modal */}
      {lyricsTrack && (
        <div
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
          onClick={() => setLyricsTrack(null)}
        >
          <div
            className="bg-[#1f1217] border border-[#C9973E]/40 rounded-3xl max-w-lg w-full max-h-[80vh] overflow-y-auto p-6 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center border-b border-white/10 pb-3 mb-4">
              <h3 className="font-serif text-xl font-bold">
                {lang === 'hi' && lyricsTrack.title_hi ? lyricsTrack.title_hi : lyricsTrack.title}
              </h3>
              <button
                type="button"
                onClick={() => setLyricsTrack(null)}
                className="p-1.5 rounded-full bg-white/10 hover:bg-white/20"
              >
                <X size={16} />
              </button>
            </div>
            <pre className="whitespace-pre-wrap font-sans text-sm text-amber-50/90 leading-relaxed">
              {lang === 'hi' && lyricsTrack.lyrics_hi ? lyricsTrack.lyrics_hi : lyricsTrack.lyrics}
            </pre>
          </div>
        </div>
      )}
    </section>
  );
}
