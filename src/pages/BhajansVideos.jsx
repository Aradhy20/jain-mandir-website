import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Search, Music, Video, User, Clock, CheckCircle, ExternalLink, Star } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import YouTubeEmbed from '../components/common/YouTubeEmbed';
import GyanmatiChannelSection from '../components/Bhajans/GyanmatiChannelSection';
import BhajanAudioPlayer from '../components/Bhajans/BhajanAudioPlayer';
import { useDocumentMeta, buildVideoListStructuredData } from '../utils/seo';
import { useLanguage } from '../context/LanguageContext';

const CATEGORIES = [
  'All',
  'Gyanmati Mataji Collection',
  'Bhajans Dedicated to Gyanmati Mataji',
  'Songs Written by Aryika Chandnamati Mataji',
  'Gyanmati Mataji Pravachan',
  'Jain Stuti & Aarti',
  'Jambudweep & Hastinapur',
  'Jain Bhajan',
  'General Jain Bhajans',
  'Jambudweep History',
];

const fallbackVideos = [
  {
    id: 1,
    title: 'Namokar Mahamantra | णमोकार महामंत्र',
    video_id: '0dFqp79ILWY',
    youtube_url: 'https://www.youtube.com/watch?v=0dFqp79ILWY',
    category: 'Jain Bhajan',
    performer: 'Ravindra Jain, Sadhana Sargam and Deepti Gupta',
    attribution: 'Ravindra Jain',
    duration: '03:28',
    is_featured: true,
    published_at: '2026-01-01T00:00:00Z',
    description: 'The sacred Namokar Mahamantra chanted with divine melody, invoking the five supreme beings (Pancha Parameshthi) for universal peace, inner purity, and spiritual liberation.',
  },
  {
    id: 2,
    title: 'Mangalik Pravachan by Ganini Pramukh Shri Gyanmati Mataji',
    video_id: '0Moe_swtpek',
    youtube_url: 'https://youtu.be/0Moe_swtpek',
    category: 'Gyanmati Mataji Pravachan',
    performer: 'Pujya Ganini Pramukh Shri Gyanmati Mataji',
    attribution: 'Ganini Gyanmati Mataji',
    duration: '06:50',
    is_featured: true,
    published_at: '2019-05-29T00:00:00Z',
    description: 'Discourse on Acharya Shantisagarji Maharaj by revered Pujya Ganini Pramukh Aryika Shri Gyanmati Mataji (May 2019).',
  },
  {
    id: 10,
    title: 'णमोकार मंत्र इतना पावरफुल कैसे है? 😱 | ज्ञानमती माताजी ने बताया मंत्र का अद्भुत चमत्कार |Jain Dharma',
    video_id: 'iKkcjN7Lass',
    youtube_url: 'https://youtu.be/iKkcjN7Lass?si=jp0GQjXKuzat9U7q',
    category: 'Gyanmati Mataji Pravachan',
    performer: 'Pujya Ganini Pramukh Shri Gyanmati Mataji',
    attribution: 'Apne vichar (@VicharApne-l2g8n)',
    duration: '11:45',
    is_featured: true,
    published_at: '2026-11-16T10:30:16-08:00',
    description: 'णमोकार मंत्र जैन धर्म का सबसे पवित्र और शक्तिशाली महामंत्र माना जाता है। इस विशेष वीडियो में सुनिए पूज्य गणिनी प्रमुख ज्ञानमती माताजी के श्रीमुख से णमोकार मंत्र की महिमा और आध्यात्मिक महत्व।',
  },
  {
    id: 3,
    title: 'Shree Shantinath Bhagwan Ki Aarti',
    video_id: '9DRWQB8HX4k',
    youtube_url: 'https://www.youtube.com/watch?v=9DRWQB8HX4k',
    category: 'Jain Aarti',
    performer: 'Ketan Patwardhan, Arohi Anil Agarkar and Rageshree Anil Agarkar',
    attribution: 'Rajshri Soul',
    duration: '05:10',
    is_featured: true,
    published_at: '2026-01-01T00:00:00Z',
    description: 'Sacred devotional Aarti dedicated to the 16th Tirthankara Bhagwan Shantinath, celebrating spiritual victory, non-violence, and supreme detachment.',
  },
  {
    id: 4,
    title: 'The Real History of Jambudweep',
    video_id: 'cEH4Bn6mNI4',
    youtube_url: 'https://www.youtube.com/watch?v=cEH4Bn6mNI4',
    category: 'Jambudweep History',
    performer: 'Arya Lok',
    attribution: 'Arya Lok',
    duration: '10:54',
    is_featured: true,
    published_at: '2026-01-01T00:00:00Z',
    description: 'An insightful visual exploration and documentary examining the cosmological architecture, history, and spiritual legacy of Jambudweep Hastinapur.',
  },
  {
    id: 5,
    title: 'Ganini Gyanmati Mataji About Sammed Shikharji',
    video_id: 'jziPxfsPp-I',
    youtube_url: 'https://www.youtube.com/watch?v=jziPxfsPp-I',
    category: 'Gyanmati Mataji Pravachan',
    performer: 'Pujya Ganini Pramukh Shri Gyanmati Mataji',
    attribution: 'Jambudweep Bhakti / DJICR',
    duration: '03:57',
    is_featured: true,
    published_at: '2026-01-01T00:00:00Z',
    description: 'Revered Pujya Ganini Pramukh Aryika Shri Gyanmati Mataji delivers a stirring spiritual discourse on the eternal sanctity of Shri Sammed Shikharji.',
  },
  {
    id: 6,
    title: 'शाशन देव-देवी, पद्मावती माता की मान्यता एवं पूज्यता आगमोक्त है',
    video_id: 'kW7B48gpXls',
    youtube_url: 'https://www.youtube.com/watch?v=kW7B48gpXls',
    category: 'Jain Dharm and Jain Philosophy',
    performer: 'Pujya Ganini Pramukh Shri Gyanmati Mataji',
    attribution: 'Ganini Gyanmati Mataji',
    duration: '21:31',
    is_featured: true,
    published_at: '2020-09-10T00:00:00Z',
    description: 'Canonical philosophical exposition by Pujya Ganini Pramukh Shri Gyanmati Mataji detailing scriptural Agam principles regarding Shasan deities.',
  },
  {
    id: 7,
    title: 'जिनशासन देवी देवता पूजन पर गणिनी आर्यिका ज्ञानमति माताजी का प्रवचन',
    video_id: 'JeyXMgeBdYQ',
    youtube_url: 'https://www.youtube.com/watch?v=JeyXMgeBdYQ',
    category: 'Gyanmati Mataji Pravachan',
    performer: 'Pujya Ganini Pramukh Shri Gyanmati Mataji',
    attribution: 'Namostu TV / Jain TV News',
    duration: '34:59',
    is_featured: true,
    published_at: '2026-01-01T00:00:00Z',
    description: 'Discourse by Pujya Ganini Pramukh Shri Gyanmati Mataji on right belief (Samyak Darshan) and the correct veneration of Jinshasan deities.',
  },
  {
    id: 8,
    title: '12 July 2022 Chaturmas Varshayog in Jambudweep Hastinapur',
    video_id: 'us8IZ_o9OHA',
    youtube_url: 'https://www.youtube.com/watch?v=us8IZ_o9OHA',
    category: 'Jambudweep & Hastinapur',
    performer: 'Pujya Ganini Pramukh Shri Gyanmati Mataji & Sangh',
    attribution: 'Namokar Jain Channel',
    duration: '135:04',
    is_featured: true,
    published_at: '2022-07-12T00:00:00Z',
    description: 'Complete official broadcast of the grand Chaturmas Varshayog establishment ceremony of Pujya Ganini Pramukh Shri Gyanmati Mataji at Jambudweep Hastinapur.',
  },
  {
    id: 9,
    title: 'Documentary Jambudweep Hastinapur | Gyanmati Mataji Janam & Swarnim Mahotsav',
    video_id: 'qIw-zXD312M',
    youtube_url: 'https://www.youtube.com/watch?v=qIw-zXD312M',
    category: 'Jambudweep History',
    performer: 'Paras TV Special Broadcast',
    attribution: 'Paras TV',
    duration: '47:31',
    is_featured: true,
    published_at: '2022-10-03T00:00:00Z',
    description: 'Special television documentary exploring the genesis, cosmological model, and golden jubilee celebrations of Jambudweep Hastinapur and Pujya Gyanmati Mataji.',
  },
];

export default function BhajansVideos() {
  const [searchParams] = useSearchParams();
  const initialCollection = searchParams.get('collection') === 'gyanmati' ? 'Gyanmati Mataji Collection' : 'All';

  const [videos, setVideos] = useState(fallbackVideos);
  const [channelData, setChannelData] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(initialCollection);
  const [selectedLanguage, setSelectedLanguage] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const loadLibrary = useCallback(async () => {
    setIsLoading(true);
    setIsError(false);
    try {
      const [videosRes, channelRes] = await Promise.allSettled([
        axios.get('/api/videos'),
        axios.get('/api/youtube-channel'),
      ]);

      if (videosRes.status === 'fulfilled') {
        const resData = videosRes.value.data;
        const raw = Array.isArray(resData?.data) ? resData.data : Array.isArray(resData) ? resData : null;
        if (raw && raw.length > 0) {
          const unique = Array.from(new Map(raw.map((v) => [v.video_id, v])).values());
          setVideos(unique);
        }
      } else {
        setIsError(true);
      }

      if (channelRes.status === 'fulfilled' && channelRes.value.data) {
        setChannelData(channelRes.value.data);
      }
    } catch {
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    const init = async () => {
      if (active) {
        await loadLibrary();
      }
    };
    init();
    return () => { active = false; };
  }, [loadLibrary]);

  const structuredData = useMemo(() => buildVideoListStructuredData(videos), [videos]);

  const { t, lang, localizedPath } = useLanguage();
  useDocumentMeta({
    title: t(
      'Bhajans, Pravachan & Pujya Gyanmati Mataji Video Archive | Jambudweep Hastinapur',
      'जैन भजन, आरती एवं पूज्य ज्ञानमती माताजी प्रवचन संग्रह | जम्बूद्वीप हस्तिनापुर'
    ),
    description: t(
      'Listen and watch authentic Jain Bhajans, Namokar Mahamantra chants, and spiritual discourses by Pujya Ganini Pramukh Shri Gyanmati Mataji from Jambudweep Hastinapur.',
      'जम्बूद्वीप हस्तिनापुर के पावन जैन भजन, णमोकार महामंत्र और परम पूज्य गणिनी प्रमुख श्री ज्ञानमती माताजी के मंगल प्रवचन सुनें व देखें।'
    ),
    canonicalUrl: lang === 'hi'
      ? 'https://jambudweephastinapur.com/hi/bhajans'
      : 'https://jambudweephastinapur.com/en/bhajans',
    structuredData,
  });

  const featuredSpotlight = useMemo(() => {
    return videos.find((v) => v.is_featured && v.category?.includes('Gyanmati')) || videos[0];
  }, [videos]);

  const filteredVideos = useMemo(() => {
    return videos.filter((item) => {
      let matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;

      if (selectedCategory === 'Gyanmati Mataji Collection') {
        const text = `${item.category || ''} ${item.performer || ''} ${item.attribution || ''} ${item.title || ''}`.toLowerCase();
        matchesCategory = text.includes('gyanmati') || text.includes('ज्ञानमती');
      } else if (selectedCategory === 'Jambudweep & Hastinapur') {
        matchesCategory =
          item.category === 'Jambudweep & Hastinapur' ||
          item.category === 'Jambudweep Hastinapur Events' ||
          item.category === 'Jambudweep History';
      }

      const matchesLanguage =
        selectedLanguage === 'All' || (item.language || 'Hindi') === selectedLanguage;

      const term = searchTerm.toLowerCase();
      const matchesSearch =
        !searchTerm ||
        item.title?.toLowerCase().includes(term) ||
        item.title_hi?.toLowerCase().includes(term) ||
        item.description?.toLowerCase().includes(term) ||
        item.performer?.toLowerCase().includes(term) ||
        item.singer?.toLowerCase().includes(term) ||
        item.lyricist?.toLowerCase().includes(term) ||
        item.attribution?.toLowerCase().includes(term);

      return matchesCategory && matchesLanguage && matchesSearch;
    });
  }, [videos, selectedCategory, selectedLanguage, searchTerm]);

  return (
    <div className="bg-background min-h-screen pt-28 pb-20 overflow-x-hidden">

      {/* Hero Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase mb-4">
            <Music size={14} className="text-secondary" />
            <span>{t('Sacred Audio & Video Library', 'पावन भजन एवं प्रवचन संग्रह')}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-text-main mb-6 leading-tight break-words">
            {t('Devotional Bhajans & Spiritual Pravachans', 'जैन भजन एवं मंगल प्रवचन')}
          </h1>
          <p className="text-text-muted text-base sm:text-lg leading-relaxed font-light mb-5">
            {t(
              'Explore verified Jain Bhajans dedicated to Pujya Ganini Pramukh Shri 105 Gyanmati Mataji, compositions attributed to Aryika Chandnamati Mataji, Namokar Mahamantra chants, and spiritual discourses from Jambudweep Hastinapur.',
              'परम पूज्य गणिनी प्रमुख श्री १०५ ज्ञानमती माताजी को समर्पित पावन जैन भजन, आर्यिका श्री चंदनामती माताजी द्वारा रचित स्तुतियाँ, णमोकार मंत्र एवं मंगल प्रवचन।'
            )}
          </p>
          <div className="flex flex-wrap justify-center gap-3 text-xs font-semibold">
            <Link to={localizedPath('/gyanmati-mataji')} className="px-3.5 py-1.5 rounded-full bg-white border border-border text-primary hover:border-primary transition">
              {t('Gyanmati Mataji Biography →', 'ज्ञानमती माताजी जीवन परिचय →')}
            </Link>
            <Link to={localizedPath('/jain-library')} className="px-3.5 py-1.5 rounded-full bg-white border border-border text-primary hover:border-primary transition">
              {t('Jain Digital Library →', 'जैन डिजिटल पुस्तकालय →')}
            </Link>
            <Link to={localizedPath('/history')} className="px-3.5 py-1.5 rounded-full bg-white border border-border text-primary hover:border-primary transition">
              {t('Jambudweep History →', 'जम्बूद्वीप इतिहास →')}
            </Link>
            <Link to={localizedPath('/virtual-tour')} className="px-3.5 py-1.5 rounded-full bg-white border border-border text-primary hover:border-primary transition">
              {t('Virtual Tour →', 'वर्चुअल दर्शन →')}
            </Link>
          </div>
        </div>
      </div>

      {/* Dedicated Gyanmati Mataji Channel Collection */}
      <GyanmatiChannelSection channelData={channelData} />

      {/* Featured Highlight Card */}
      {featuredSpotlight && selectedCategory === 'All' && !searchTerm && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <div className="bg-white rounded-3xl overflow-hidden border border-border shadow-sm grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-6 bg-black">
              <YouTubeEmbed
                videoId={featuredSpotlight.video_id}
                title={featuredSpotlight.title}
                thumbnailUrl={featuredSpotlight.thumbnail_url}
                aspectRatio="16/9"
                className="rounded-none h-full"
              />
            </div>
            <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-secondary/15 text-primary-dark border border-secondary/30">
                    <Star size={13} className="text-secondary fill-secondary" />
                    Featured Spiritual Recording
                  </span>
                  {featuredSpotlight.duration && (
                    <span className="text-xs text-text-muted flex items-center gap-1 font-medium">
                      <Clock size={13} />
                      {featuredSpotlight.duration}
                    </span>
                  )}
                </div>
                <h2 className="font-serif font-bold text-xl sm:text-2xl text-text-main mb-3">
                  {featuredSpotlight.title}
                </h2>
                <p className="text-sm text-text-muted leading-relaxed mb-4">
                  {featuredSpotlight.description}
                </p>
              </div>
              <div className="pt-4 border-t border-border/60 flex flex-wrap items-center justify-between gap-3 text-xs text-text-muted">
                <span>
                  <strong className="text-text-main">Attribution:</strong> {featuredSpotlight.attribution || featuredSpotlight.performer}
                </span>
                <a
                  href={`https://www.youtube.com/watch?v=${featuredSpotlight.video_id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-primary font-semibold hover:underline"
                >
                  Watch Original Video <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Spotify-style Audio Bhajan Player */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <BhajanAudioPlayer />
      </div>

      {/* Search & Filter Toolbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="bg-surface rounded-3xl p-6 border border-border shadow-sm">
          <div className="flex flex-col md:flex-row items-center gap-4 mb-6">
            <div className="relative w-full md:flex-1">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
              <input
                id="bhajans-search"
                name="search"
                type="text"
                aria-label={t('Search bhajans and pravachans', 'भजन एवं प्रवचन खोजें')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={t(
                  'Search by bhajan title, Hindi title, lyricist, singer, or channel...',
                  'भजन, हिंदी शीर्षक, गायक या चैनल से खोजें...'
                )}
                className="w-full bg-white border border-border rounded-full pl-11 pr-4 py-3 text-sm text-text-main placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
              />
            </div>
            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              aria-label="Filter by language"
              className="bg-white border border-border rounded-full px-4 py-3 text-xs font-semibold text-text-main focus:outline-none focus:border-primary"
            >
              <option value="All">All Languages</option>
              <option value="Hindi">Hindi</option>
              <option value="Sanskrit">Sanskrit</option>
              <option value="English">English</option>
            </select>
            <div className="text-xs text-text-muted font-medium shrink-0">
              Showing <strong className="text-primary">{filteredVideos.length}</strong> {filteredVideos.length === 1 ? 'recording' : 'recordings'}
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto max-w-full pb-2 scrollbar-none">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-200 ${
                    active
                      ? 'bg-primary text-white shadow-md'
                      : 'bg-white text-text-muted hover:text-text-main border border-border/80 hover:border-primary/40'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Video Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {isError && (
          <div className="mb-6 p-4 bg-amber-500/10 border border-amber-500/30 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3 text-amber-900 text-sm">
            <span>Unable to connect to live video server. Showing curated devotional library.</span>
            <button
              onClick={loadLibrary}
              className="px-4 py-1.5 rounded-full bg-amber-600 text-white text-xs font-semibold hover:bg-amber-700 transition shrink-0"
            >
              Retry Connection
            </button>
          </div>
        )}

        {isLoading && videos.length === 0 ? (
          <div className="text-center py-20 text-text-muted">Loading sacred recordings...</div>
        ) : filteredVideos.length === 0 ? (
          <div className="text-center py-20 bg-surface rounded-3xl border border-dashed border-border p-8">
            <Video size={48} className="mx-auto text-text-muted/40 mb-4" />
            <h3 className="text-xl font-serif font-bold text-text-main mb-2">No videos found</h3>
            <p className="text-sm text-text-muted max-w-md mx-auto mb-6">
              No devotional recordings matched your filter. Try adjusting your search query or selecting a different category.
            </p>
            <button
              onClick={() => { setSelectedCategory('All'); setSearchTerm(''); }}
              className="px-6 py-2.5 rounded-full bg-primary text-white text-xs font-semibold hover:bg-primary-dark transition"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredVideos.map((item, index) => (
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

                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary truncate max-w-[200px]">
                        {item.category}
                      </span>
                      {item.duration && (
                        <span className="text-xs text-text-muted flex items-center gap-1 font-medium shrink-0">
                          <Clock size={12} />
                          {item.duration}
                        </span>
                      )}
                    </div>

                    <h3 className="font-serif font-bold text-lg text-text-main mb-1 line-clamp-2 group-hover:text-primary transition-colors leading-snug">
                      {item.title}
                    </h3>
                    {item.title_hi && (
                      <p className="text-xs font-semibold text-secondary mb-2">{item.title_hi}</p>
                    )}

                    <p className="text-text-muted text-xs sm:text-sm line-clamp-3 leading-relaxed mb-4">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-border/50 flex flex-col gap-1.5 text-xs text-text-muted">
                  {(item.singer || item.performer) && (
                    <div className="flex items-center gap-1.5 truncate">
                      <User size={13} className="text-secondary shrink-0" />
                      <span className="truncate"><strong>Singer / Speaker:</strong> {item.singer || item.performer}</span>
                    </div>
                  )}
                  {item.lyricist && (
                    <div className="flex items-center gap-1.5 truncate">
                      <Music size={13} className="text-secondary shrink-0" />
                      <span className="truncate"><strong>Lyricist:</strong> {item.lyricist}</span>
                    </div>
                  )}
                  {item.attribution && (
                    <div className="flex items-center gap-1.5 truncate">
                      <CheckCircle size={13} className="text-secondary shrink-0" />
                      <span className="truncate"><strong>Source / Channel:</strong> {item.attribution}</span>
                    </div>
                  )}
                  {item.video_id && (
                    <div className="pt-2 flex justify-end">
                      <a
                        href={`https://www.youtube.com/watch?v=${item.video_id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary hover:text-primary-dark transition"
                      >
                        <span>Watch on YouTube</span>
                        <ExternalLink size={12} />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
