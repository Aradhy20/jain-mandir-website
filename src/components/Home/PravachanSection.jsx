import React, { useState, useEffect } from 'react';
import { BookOpen, User, ArrowRight, ExternalLink, Sparkles, Clock, Tv } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import YouTubeEmbed from '../common/YouTubeEmbed';
import { useLanguage } from '../../context/LanguageContext';

const fallbackPravachans = [
  {
    id: 2,
    title: 'Mangalik Pravachan by Ganini Pramukh Shri Gyanmati Mataji',
    video_id: '0Moe_swtpek',
    description: 'Discourse on Acharya Shantisagarji Maharaj by revered Pujya Ganini Pramukh Aryika Shri Gyanmati Mataji (May 2019).',
    category: 'Gyanmati Mataji Pravachan',
    performer: 'Pujya Ganini Pramukh Shri Gyanmati Mataji',
    attribution: 'Ganini Gyanmati Mataji',
    duration: '06:50',
    is_featured: true,
  },
  {
    id: 10,
    title: 'णमोकार मंत्र इतना पावरफुल कैसे है? 😱 | ज्ञानमती माताजी ने बताया मंत्र का अद्भुत चमत्कार |Jain Dharma',
    video_id: 'iKkcjN7Lass',
    description: 'णमोकार मंत्र जैन धर्म का सबसे पवित्र और शक्तिशाली महामंत्र माना जाता है। सुनिए पूज्य गणिनी प्रमुख ज्ञानमती माताजी के श्रीमुख से णमोकार मंत्र की महिमा।',
    category: 'Gyanmati Mataji Pravachan',
    performer: 'Pujya Ganini Pramukh Shri Gyanmati Mataji',
    attribution: 'Apne vichar (@VicharApne-l2g8n)',
    duration: '11:45',
  },
  {
    id: 5,
    title: 'Ganini Gyanmati Mataji About Sammed Shikharji',
    video_id: 'jziPxfsPp-I',
    description: 'Revered Pujya Ganini Pramukh Aryika Shri Gyanmati Mataji delivers a stirring spiritual discourse on the eternal sanctity of Shri Sammed Shikharji.',
    category: 'Gyanmati Mataji Pravachan',
    performer: 'Pujya Ganini Pramukh Shri Gyanmati Mataji',
    attribution: 'Jambudweep Bhakti / DJICR',
    duration: '03:57',
  },
  {
    id: 8,
    title: '12 July 2022 Chaturmas Varshayog in Jambudweep Hastinapur',
    video_id: 'us8IZ_o9OHA',
    description: 'Complete official broadcast of the grand Chaturmas Varshayog establishment ceremony of Pujya Ganini Pramukh Shri Gyanmati Mataji at Jambudweep Hastinapur.',
    category: 'Jambudweep Hastinapur Events',
    performer: 'Pujya Ganini Pramukh Shri Gyanmati Mataji & Sangh',
    attribution: 'Namokar Jain Channel',
    duration: '135:04',
  },
  {
    id: 6,
    title: 'शाशन देव-देवी, पद्मावती माता की मान्यता एवं पूज्यता आगमोक्त है',
    video_id: 'kW7B48gpXls',
    description: 'Canonical philosophical exposition by Pujya Ganini Pramukh Shri Gyanmati Mataji detailing scriptural Agam principles.',
    category: 'Jain Dharm and Jain Philosophy',
    performer: 'Pujya Ganini Pramukh Shri Gyanmati Mataji',
    attribution: 'Ganini Gyanmati Mataji',
    duration: '21:31',
  },
];

export default function PravachanSection() {
  const { t, localizedPath } = useLanguage();
  const [pravachans, setPravachans] = useState(fallbackPravachans);
  const [channelUrl, setChannelUrl] = useState('https://youtube.com/@ganinigyanmatimataji?si=i0nWj1o3ZJ2vtIr9');

  useEffect(() => {
    let isMounted = true;

    const loadContent = async () => {
      try {
        const [pravRes, chanRes] = await Promise.allSettled([
          axios.get('/api/videos/pravachans?limit=6'),
          axios.get('/api/youtube-channel'),
        ]);

        if (!isMounted) return;

        if (pravRes.status === 'fulfilled' && Array.isArray(pravRes.value.data) && pravRes.value.data.length > 0) {
          setPravachans(pravRes.value.data);
        }

        if (chanRes.status === 'fulfilled' && chanRes.value.data?.channel?.channel_url) {
          setChannelUrl(chanRes.value.data.channel.channel_url);
        }
      } catch {
        // Fallback maintained gracefully
      }
    };

    loadContent();
    return () => { isMounted = false; };
  }, []);

  const featuredVideo = pravachans.find((v) => v.is_featured) || pravachans[0];
  const recentVideos = pravachans.filter((v) => v.video_id !== featuredVideo?.video_id).slice(0, 4);

  return (
    <section className="py-24 bg-surface relative overflow-hidden" aria-label="Divine Wisdom of Pujya Ganini Pramukh Shri Gyanmati Mataji">
      {/* Subtle heritage glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase mb-4">
              <BookOpen size={14} className="text-secondary" />
              <span>{t('Spiritual Wisdom & Official Video Collection', 'आध्यात्मिक ज्ञान एवं आधिकारिक प्रवचन संग्रह')}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-text-main mb-4 leading-tight">
              {t('Divine Wisdom of Pujya Ganini Pramukh Shri Gyanmati Mataji', 'परम पूज्य गणिनी प्रमुख श्री ज्ञानमती माताजी की मंगल वाणी')}
            </h2>
            <p className="text-text-muted text-base sm:text-lg leading-relaxed">
              {t('Explore spiritual discourses, Jain philosophy and devotional teachings through selected video recordings.', 'चयनित वीडियो प्रवचनों के माध्यम से आध्यात्मिक उपदेश, जैन दर्शन एवं भक्तिमय शिक्षाओं का श्रवण करें।')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to={localizedPath('/bhajans?collection=gyanmati')}
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-full font-semibold text-sm shadow-lg hover:shadow-xl transition-all group"
            >
              <span>{t('View All Pravachans', 'सभी प्रवचन देखें')}</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href={channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white hover:bg-secondary/10 text-primary-dark border border-border hover:border-secondary px-6 py-3 rounded-full font-semibold text-sm shadow-sm transition-all"
            >
              <span>{t('Visit YouTube Channel', 'यूट्यूब चैनल देखें')}</span>
              <ExternalLink size={15} className="text-secondary" />
            </a>
          </div>
        </div>

        {/* Featured Spotlight Card */}
        {featuredVideo && (
          <div className="bg-white rounded-3xl overflow-hidden border border-border shadow-md hover:shadow-xl transition-all mb-12 grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 bg-black">
              <YouTubeEmbed
                videoId={featuredVideo.video_id}
                title={featuredVideo.title}
                thumbnailUrl={featuredVideo.thumbnail_url}
                aspectRatio="16/9"
                className="rounded-none h-full"
              />
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-gradient-to-br from-white via-white to-secondary/[0.04]">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-secondary/15 text-primary-dark border border-secondary/30">
                    <Sparkles size={13} className="text-secondary" />
                    {t('Featured Discourse', 'प्रमुख मंगल प्रवचन')}
                  </span>
                  {featuredVideo.duration && (
                    <span className="text-xs text-text-muted flex items-center gap-1 font-medium">
                      <Clock size={13} className="text-secondary" />
                      {featuredVideo.duration}
                    </span>
                  )}
                </div>

                <h3 className="font-serif font-bold text-xl sm:text-2xl text-text-main mb-3 leading-snug">
                  {featuredVideo.title}
                </h3>

                <p className="text-text-muted text-sm leading-relaxed mb-6 line-clamp-4">
                  {featuredVideo.description}
                </p>
              </div>

              <div className="pt-4 border-t border-border/60 space-y-2 text-xs text-text-muted">
                {featuredVideo.performer && (
                  <div className="flex items-center gap-2">
                    <User size={14} className="text-secondary shrink-0" />
                    <span className="font-medium text-text-main truncate">{featuredVideo.performer}</span>
                  </div>
                )}
                {featuredVideo.attribution && (
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span className="flex items-center gap-1.5 truncate">
                      <Tv size={14} className="text-secondary shrink-0" />
                      Source: {featuredVideo.attribution}
                    </span>
                    <a
                      href={`https://www.youtube.com/watch?v=${featuredVideo.video_id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-primary font-semibold hover:underline shrink-0"
                    >
                      YouTube <ExternalLink size={12} />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Latest Relevant Videos Grid (3 to 4 videos) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {recentVideos.map((item, index) => (
            <div
              key={item.id || item.video_id || index}
              className="bg-white rounded-3xl overflow-hidden border border-border shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <YouTubeEmbed
                  videoId={item.video_id}
                  title={item.title}
                  thumbnailUrl={item.thumbnail_url}
                  aspectRatio="16/9"
                  className="rounded-b-none"
                />

                <div className="p-5">
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-primary/10 text-primary truncate max-w-[160px]">
                      {item.category || 'Pravachan'}
                    </span>
                    {item.duration && (
                      <span className="text-[11px] text-text-muted font-medium shrink-0">
                        {item.duration}
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif font-bold text-base text-text-main mb-2 line-clamp-2 group-hover:text-primary transition-colors leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-text-muted text-xs line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-border/50 flex items-center justify-between gap-2 text-[11px] text-text-muted">
                <span className="truncate font-medium flex items-center gap-1.5">
                  <User size={12} className="text-secondary shrink-0" />
                  {item.attribution || item.performer}
                </span>
                <a
                  href={`https://www.youtube.com/watch?v=${item.video_id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Watch ${item.title} on YouTube`}
                  className="text-primary hover:text-primary-dark shrink-0"
                >
                  <ExternalLink size={13} />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
