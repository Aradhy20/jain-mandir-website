import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import {
  Search, BookOpen, Download, ExternalLink, FileText, Filter, X,
  ChevronLeft, ChevronRight, Sparkles, ShieldCheck, Globe, Bookmark,
  Award, BookMarked, ArrowRight, RotateCcw
} from 'lucide-react';
import { useDocumentMeta } from '../utils/seo';
import { useLanguage } from '../context/LanguageContext';
import BookCoverPlaceholder from '../components/Library/BookCoverPlaceholder';
import PdfReaderModal from '../components/Library/PdfReaderModal';

const FEATURED_THEMES = [
  {
    key: 'vidhan',
    title: 'Jain Vidhans & Liturgical Texts',
    hindi: 'विधान एवं पूजा साहित्य',
    desc: 'Indradhwaj Vidhan, Siddhachakra, Kalpadrum, Tees Chaubisi, Shanti & Yagmandal Vidhans.',
    filter: { category: 'Vidhans and Ritual Literature' },
  },
  {
    key: 'agam',
    title: 'Philosophy & Agam Commentaries',
    hindi: 'आगम टीका एवं दर्शन',
    desc: 'Shatkhandagama Hindi टीका (Dhavala/Mahadhavala/Jayadhavala) and Ashtasahasri commentaries.',
    filter: { category: 'Jain Agam and Commentaries' },
  },
  {
    key: 'cosmology',
    title: 'Cosmology & Jambudweep Studies',
    hindi: 'जैन भूगोल एवं करणानुयोग',
    desc: 'Trilok Bhaskar, Jambudweep Pannatti studies, Meru Mahan & scientific universe mapping.',
    filter: { category: 'Jain Cosmology and Geography' },
  },
  {
    key: 'english',
    title: 'Educational, Youth & Intro Texts',
    hindi: 'बाल एवं शिक्षण साहित्य',
    desc: 'Pathmala series, Sanskrit grammar, biographies, and introductory Jain works.',
    filter: { category: 'Jain Educational Literature' },
  },
];

export default function JainLibrary() {
  const { t, localizedPath } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const catalogRef = useRef(null);

  const [categories, setCategories] = useState([]);
  const [languages, setLanguages] = useState([]);
  const [summary, setSummary] = useState({
    total_catalog_records: 378,
    bibliography_entries_count: 352,
    unique_bibliography_titles_count: 348,
    external_digitized_count: 26,
    authorized_pdf_count: 0,
  });

  const [books, setBooks] = useState([]);
  const [featuredBooks, setFeaturedBooks] = useState([]);
  const [pagination, setPagination] = useState({ current_page: 1, last_page: 1, total: 0, per_page: 24 });
  const [loading, setLoading] = useState(true);
  const [activeReaderBook, setActiveReaderBook] = useState(null);

  // Filter state synced gracefully with query params
  const [searchInput, setSearchInput] = useState(searchParams.get('search') || '');
  const [debouncedSearch, setDebouncedSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'all');
  const [language, setLanguage] = useState(searchParams.get('language') || 'all');
  const [accessMode, setAccessMode] = useState(searchParams.get('access_mode') || 'all');
  const [volumePart, setVolumePart] = useState(searchParams.get('volume_part') || '');
  const [publisher, setPublisher] = useState(searchParams.get('publisher') || 'all');
  const [pdfOnly, setPdfOnly] = useState(searchParams.get('pdf_available') === '1');
  const [onlineOnly, setOnlineOnly] = useState(searchParams.get('online_reader') === '1');
  const [sort, setSort] = useState(searchParams.get('sort') || 'bibliography');
  const [page, setPage] = useState(Number(searchParams.get('page') || 1));

  useDocumentMeta({
    title: 'Jain Digital Knowledge Library — Literary Archive of Pujya Gyanmati Mataji',
    description:
      'Explore the authoritative bibliography and digital archive of Pujya Ganini Pramukh Shri 105 Gyanmati Mataji: 350+ literary works, Jain Vidhans, Agam commentaries, Cosmology & verified Jainebooks editions.',
    canonicalUrl: 'https://jambudweephastinapur.com/jain-library',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Jain Digital Knowledge Library — Jambudweep Hastinapur',
      url: 'https://jambudweephastinapur.com/jain-library',
      about: {
        '@type': 'Person',
        name: 'Pujya Ganini Pramukh Aryika Shiromani Shri 105 Gyanmati Mataji',
      },
      publisher: {
        '@type': 'Organization',
        name: 'Shri Digambar Jain Atishaya Kshetra Jambudweep Hastinapur',
      },
    },
  });

  // Debounce search typing smoothly for Hindi Devanagari + English queries
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  // Initial load: categories + featured editorial highlights
  useEffect(() => {
    axios
      .get('/api/library/categories')
      .then((res) => {
        if (res.data?.categories) setCategories(res.data.categories);
        if (res.data?.languages) setLanguages(res.data.languages);
        if (res.data?.summary) setSummary(res.data.summary);
      })
      .catch((err) => console.error('Failed to load library categories:', err));

    axios
      .get('/api/library/books', { params: { featured_only: true, per_page: 8, sort: 'featured' } })
      .then((res) => {
        setFeaturedBooks(res.data?.data || []);
      })
      .catch((err) => console.error('Failed to load featured books:', err));
  }, []);

  // Fetch filtered catalog page
  const fetchBooks = useCallback(async (showSpinner = true) => {
    if (showSpinner) setLoading(true);
    try {
      const params = {
        page,
        per_page: 24,
        sort,
      };
      if (debouncedSearch) params.search = debouncedSearch;
      if (category !== 'all') params.category = category;
      if (language !== 'all') params.language = language;
      if (accessMode !== 'all') params.access_mode = accessMode;
      if (volumePart.trim()) params.volume_part = volumePart.trim();
      if (publisher !== 'all') params.publisher = publisher;
      if (pdfOnly) params.pdf_available = true;
      if (onlineOnly) params.online_reader = true;

      const res = await axios.get('/api/library/books', { params });
      setBooks(res.data?.data || []);
      setPagination({
        current_page: res.data?.current_page || 1,
        last_page: res.data?.last_page || 1,
        total: res.data?.total || 0,
        per_page: res.data?.per_page || 24,
      });
    } catch (err) {
      console.error('Failed to fetch library books:', err);
    } finally {
      setLoading(false);
    }
  }, [page, sort, debouncedSearch, category, language, accessMode, volumePart, publisher, pdfOnly, onlineOnly]);

  useEffect(() => {
    const t = setTimeout(() => {
      fetchBooks(false);
    }, 0);
    return () => clearTimeout(t);
  }, [fetchBooks]);

  // Keep URL query params updated cleanly
  useEffect(() => {
    const nextParams = {};
    if (debouncedSearch) nextParams.search = debouncedSearch;
    if (category !== 'all') nextParams.category = category;
    if (language !== 'all') nextParams.language = language;
    if (accessMode !== 'all') nextParams.access_mode = accessMode;
    if (volumePart.trim()) nextParams.volume_part = volumePart.trim();
    if (publisher !== 'all') nextParams.publisher = publisher;
    if (pdfOnly) nextParams.pdf_available = '1';
    if (onlineOnly) nextParams.online_reader = '1';
    if (sort !== 'bibliography') nextParams.sort = sort;
    if (page > 1) nextParams.page = String(page);
    setSearchParams(nextParams, { replace: true });
  }, [debouncedSearch, category, language, accessMode, volumePart, publisher, pdfOnly, onlineOnly, sort, page, setSearchParams]);

  const applyCategoryFilter = (catName) => {
    setCategory(catName);
    setPage(1);
    catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const resetAllFilters = () => {
    setSearchInput('');
    setDebouncedSearch('');
    setCategory('all');
    setLanguage('all');
    setAccessMode('all');
    setVolumePart('');
    setPublisher('all');
    setPdfOnly(false);
    setOnlineOnly(false);
    setSort('bibliography');
    setPage(1);
  };

  const hasActiveFilters =
    Boolean(debouncedSearch) ||
    category !== 'all' ||
    language !== 'all' ||
    accessMode !== 'all' ||
    Boolean(volumePart.trim()) ||
    publisher !== 'all' ||
    pdfOnly ||
    onlineOnly;

  const getAccessBadge = (book) => {
    if (book.access_mode === 'authorized_pdf' && book.can_read_online) {
      return {
        label: 'Authorized PDF',
        cls: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      };
    }
    if (book.access_mode === 'external_link_only') {
      return {
        label: 'Read on Jainebooks',
        cls: 'bg-amber-50 text-amber-800 border-amber-200',
      };
    }
    return {
      label: 'Bibliography Record',
      cls: 'bg-primary/5 text-primary border-primary/20',
    };
  };

  return (
    <div className="min-h-screen bg-[#FFFBF0] text-text-main overflow-x-hidden">
      {/* 1. Hero Banner */}
      <section className="relative bg-primary-dark text-white pt-28 pb-16 sm:pt-32 sm:pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-dots pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-secondary/40 text-secondary text-xs font-bold uppercase tracking-widest mb-5">
              <BookOpen size={14} />
              <span>जैन डिजिटल ज्ञान पुस्तकालय • Official Literary Archive</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight mb-5">
              {t('Jain Digital Knowledge Library', 'जैन डिजिटल ज्ञान पुस्तकालय')}
            </h1>
            <p className="text-white/85 text-base sm:text-lg leading-relaxed max-w-3xl font-light mb-8">
              {t(
                'An authoritative digital bibliography archiving the sacred literary legacy of Pujya Ganini Pramukh Aryika Shiromani Shri 105 Gyanmati Mataji — spanning Agam commentaries, Jain Vidhans, Karananuyoga cosmology, Sanskrit grammar, and spiritual biographies.',
                'परम पूज्य गणिनी प्रमुख आर्यिका श्री १०५ ज्ञानमती माताजी द्वारा रचित आगम टीका, जैन विधान, करणानुयोग भूगोल, संस्कृत व्याकरण एवं चरित्र साहित्य का डिजिटल ग्रंथ संग्रह।'
              )}
            </p>

            {/* Transparent Multi-Source Counts Ribbon */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8">
              <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 p-4">
                <p className="text-2xl sm:text-3xl font-serif font-bold text-secondary">
                  {summary.bibliography_entries_count}
                </p>
                <p className="text-xs text-white/80 mt-1">
                  {t(`Official Granth Suchi Entries (${summary.unique_bibliography_titles_count} Unique Titles)`, `आधिकारिक ग्रंथ सूची प्रविष्टियाँ (${summary.unique_bibliography_titles_count} अद्वितीय शीर्षक)`)}
                </p>
              </div>
              <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 p-4">
                <p className="text-2xl sm:text-3xl font-serif font-bold text-white">
                  {summary.total_catalog_records}
                </p>
                <p className="text-xs text-white/80 mt-1">
                  {t('Published Catalog Records Across 12 Categories', '१२ विषयों में प्रकाशित ग्रंथ सूची अभिलेख')}
                </p>
              </div>
              <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 p-4">
                <p className="text-2xl sm:text-3xl font-serif font-bold text-amber-300">
                  {summary.external_digitized_count}
                </p>
                <p className="text-xs text-white/80 mt-1">
                  {t('Digitized Editions Linked via Jainebooks', 'जैनईबुक्स पर उपलब्ध डिजिटल संस्करण')}
                </p>
              </div>
              <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 p-4">
                <p className="text-2xl sm:text-3xl font-serif font-bold text-emerald-300">
                  {summary.authorized_pdf_count}
                </p>
                <p className="text-xs text-white/80 mt-1">
                  {t('Direct Rights-Cleared Local PDFs Released', 'सीधे पठनीय अधिकृत पीडीएफ ग्रंथ')}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => catalogRef.current?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-secondary text-primary-dark font-bold text-sm hover:bg-secondary/90 transition shadow-lg"
              >
                <Search size={16} />
                <span>{t('Search & Browse Catalog', 'ग्रंथ सूची खोजें एवं पढ़ें')}</span>
              </button>
              <a
                href="https://jainebooks.org/authors/shri-gyanmati-mataji"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 transition"
              >
                <ExternalLink size={16} />
                <span>{t('Jainebooks Author Archive', 'जैनईबुक्स संग्रह')}</span>
              </a>
              <a
                href="https://encyclopediaofjainism.com/pujya-gyanmati-mataji-granth-suchi/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 transition"
              >
                <BookMarked size={16} />
                <span>{t('Official Granth Suchi (1–352)', 'आधिकारिक ग्रंथ सूची (१–३५२)')}</span>
              </a>
              <Link
                to={localizedPath('/gyanmati-mataji')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 transition"
              >
                <span>{t('Mataji’s Biography & Legacy', 'माताजी का जीवन परिचय')}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 1B. Literary Contribution Overview (8 Domains) */}
      <section className="py-10 bg-white/70 border-b border-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-primary">
                साहित्यिक योगदान • Literary Legacy
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-text-main mt-1">
                {t('Eight Pillars of Pujya Gyanmati Mataji’s Authorship', 'पूज्य ज्ञानमती माताजी के साहित्यिक अवदान के आठ प्रमुख क्षेत्र')}
              </h2>
              <p className="text-xs sm:text-sm text-text-muted mt-2 max-w-3xl leading-relaxed">
                <strong>गणिनीप्रमुख ज्ञानमती माताजी का साहित्यिक अवदान:</strong> इस डिजिटल पुस्तकालय में माताजी की आधिकारिक ग्रंथ सूची के ३५२ क्रमांकित अभिलेख (३४८ अद्वितीय हिंदी शीर्षक) तथा जैनईबुक्स पर उपलब्ध २६ डिजिटाइज्ड संस्करण सम्मिलित हैं। जिन ग्रंथों की स्थानीय PDF अनुमति प्राप्त नहीं है, उन्हें स्पष्ट रूप से ग्रंथ सूची या बाहरी लिंक के रूप में दर्शाया गया है।
              </p>
            </div>
            <Link
              to={localizedPath('/gyanmati-mataji')}
              className="text-xs font-bold text-primary hover:underline shrink-0"
            >
              {t('Read Full Biography →', 'संपूर्ण जीवन परिचय पढ़ें →')}
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            {[
              { title: t('Agam & Siddhant Literature', 'आगम एवं सिद्धांत साहित्य'), desc: t('16-volume Sanskrit commentary (Syadvad Chandrika) on Shatkhandagam, Mulachar, and Niyamsar.', 'षट्खण्डागम की १६-खण्डीय संस्कृत टीका (स्याद्वाद चंद्रिका), मूलाचार एवं नियमसार।') },
              { title: t('Philosophy & Commentaries', 'जैन दर्शन एवं टीकाएँ'), desc: t('Accessible Hindi & Sanskrit expositions on Samaysar, Ashtasahasri, and Dravyasangrah.', 'समयसार, अष्टसहस्री एवं द्रव्यसंग्रह पर सरल हिंदी व संस्कृत टीकाएँ।') },
              { title: t('Jain Vidhans & Rituals', 'जैन विधान एवं पूजन साहित्य'), desc: t('162 Vidhan & Pujan works including Kalpadrum Mahamandal Vidhan and Tees Chobisi Vidhan.', 'कल्पद्रुम महामण्डल विधान एवं तीस चौबीसी विधान सहित १६२ से अधिक विधान ग्रंथ।') },
              { title: t('Jain Cosmology (Karananuyoga)', 'जैन भूगोल एवं करणानुयोग'), desc: t('Treatises on Trilok, Madhyaloka, and Jambudvipa that guided the Hastinapur model.', 'त्रिलोक, मध्यलोक एवं जम्बूद्वीप संरचना पर आधारित प्रामाणिक ग्रंथ।') },
              { title: t('Sanskrit Grammar', 'संस्कृत व्याकरण'), desc: t('Katyayana and Katantra grammar primers supporting classical scriptural study.', 'आगम अध्ययन हेतु कात्यायन एवं कातंत्र संस्कृत व्याकरण ग्रंथ।') },
              { title: t('Biographies & History', 'चरित्र एवं तीर्थ इतिहास'), desc: t('Tirthankara biographies, Hastinapur–Ayodhya heritage studies, and institutional histories.', 'तीर्थंकर चरित्र, हस्तिनापुर-अयोध्या इतिहास एवं संस्थान ग्रंथ।') },
              { title: t('Children’s Literature', 'बाल विकास एवं नैतिक साहित्य'), desc: t('Bal Vikas moral stories and introductory Jain ethics primers for youth.', 'युवाओं एवं बच्चों के लिए बाल विकास व जैन नैतिक शिक्षा ग्रंथ।') },
              { title: t('Jain Devotional Literature', 'स्तोत्र, भजन एवं आरती संग्रह'), desc: t('Stotras, Bhajans, Aartis, and Stavan collections for daily temple devotion.', 'नित्य पूजन एवं भक्ति हेतु स्तोत्र, भजन, आरती और स्तवन संग्रह।') },
            ].map((item) => (
              <div key={item.title} className="p-4 rounded-2xl bg-white border border-primary/10 shadow-sm">
                <h3 className="font-serif font-bold text-sm text-text-main mb-1">{item.title}</h3>
                <p className="text-text-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Featured Literary Works Carousel / Showcase */}
      {featuredBooks.length > 0 && (
        <section className="py-12 border-b border-primary/10 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-primary mb-1">
                  <Sparkles size={14} className="text-secondary" />
                  <span>{t('Foundational Texts', 'प्रमुख एवं आधारभूत ग्रंथ')}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-text-main">
                  {t('Featured Canonical & Digitized Editions', 'प्रमुख आगम एवं डिजिटल संस्करण')}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  setAccessMode('external_link_only');
                  setPage(1);
                  catalogRef.current?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-sm font-semibold text-primary hover:text-primary-dark inline-flex items-center gap-1"
              >
                <span>View all {summary.external_digitized_count} Jainebooks records</span>
                <ArrowRight size={15} />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {featuredBooks.slice(0, 4).map((book) => {
                const badge = getAccessBadge(book);
                return (
                  <div
                    key={book.id}
                    className="group rounded-2xl bg-[#FFFBF0] border border-primary/15 p-4 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
                  >
                    <div>
                      <Link to={`/jain-library/${book.slug}`} className="block mb-3.5">
                        <BookCoverPlaceholder book={book} className="aspect-[4/3]" />
                      </Link>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold border ${badge.cls}`}>
                          {badge.label}
                        </span>
                        {book.pages_count && (
                          <span className="text-[11px] text-text-muted font-medium">
                            {book.pages_count} pages
                          </span>
                        )}
                      </div>
                      <Link to={`/jain-library/${book.slug}`}>
                        <h3 className="font-bold text-text-main text-base group-hover:text-primary transition line-clamp-1">
                          {book.hindi_title}
                        </h3>
                        <p className="text-sm font-serif text-text-muted line-clamp-1 mb-2">
                          {book.english_title}
                        </p>
                      </Link>
                    </div>
                    <div className="pt-3 border-t border-primary/10 flex flex-wrap gap-2">
                      {book.access_mode === 'external_link_only' && book.digital_catalogue_url ? (
                        <a
                          href={book.digital_catalogue_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-primary text-white text-xs font-semibold hover:bg-primary-dark transition"
                        >
                          <ExternalLink size={13} />
                          <span>Read on Jainebooks</span>
                        </a>
                      ) : (
                        <Link
                          to={`/jain-library/${book.slug}`}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-primary text-white text-xs font-semibold hover:bg-primary-dark transition"
                        >
                          <FileText size={13} />
                          <span>View Citation</span>
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 3. Browse by 12 Sacred Categories */}
      <section className="py-12 bg-[#FFFBF0] border-b border-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-text-main">
                Browse by Subject Category ({categories.length})
              </h2>
              <p className="text-sm text-text-muted mt-1">
                Select any subject domain to filter manuscripts and published scriptures below.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {categories.map((cat) => {
              const active = category === cat.name;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => applyCategoryFilter(active ? 'all' : cat.name)}
                  className={`text-left p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                    active
                      ? 'bg-primary text-white border-primary shadow-md'
                      : 'bg-white hover:border-primary/40 border-primary/15 text-text-main shadow-sm'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <span
                        className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                          active ? 'bg-white/20 text-white' : 'bg-primary/10 text-primary'
                        }`}
                      >
                        {cat.published_books_count ?? 0} works
                      </span>
                    </div>
                    <h3 className={`font-serif font-bold text-sm leading-snug ${active ? 'text-white' : 'text-text-main'}`}>
                      {cat.name}
                    </h3>
                    {cat.hindi_name && (
                      <p className={`text-xs mt-0.5 ${active ? 'text-secondary' : 'text-text-muted'}`}>
                        {cat.hindi_name}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Interactive Bilingual Search & Multi-Filter Catalog */}
      <section ref={catalogRef} id="catalog" className="py-14 bg-[#FFFBF0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-primary/15 shadow-sm p-5 sm:p-7 mb-8">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div>
                <h2 className="text-2xl font-serif font-bold text-text-main">
                  Search Complete Granth Suchi & Digital Catalog
                </h2>
                <p className="text-xs sm:text-sm text-text-muted mt-1">
                  Supports Devanagari Hindi (e.g. <em>इन्द्रध्वज</em>, <em>शांतिविधान</em>), English titles, transliteration, and Granth Suchi #.
                </p>
              </div>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary/10 text-primary hover:bg-primary/20 text-xs font-bold transition"
                >
                  <RotateCcw size={14} />
                  <span>Reset Filters</span>
                </button>
              )}
            </div>

            {/* Search Input */}
            <div className="relative mb-5">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/60" />
              <input
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search Hindi Devanagari title, English title, transliteration, Vidhan name, or #number..."
                aria-label="Search library books in Hindi or English"
                className="w-full pl-11 pr-10 py-3.5 rounded-2xl border border-primary/20 bg-[#FFFBF0]/50 focus:bg-white focus:border-primary focus:outline-none text-sm sm:text-base text-text-main"
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={() => setSearchInput('')}
                  aria-label="Clear search query"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-muted hover:text-primary"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            {/* Filters Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-4">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-text-muted mb-1">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value);
                    setPage(1);
                  }}
                  aria-label="Filter by Category"
                  className="w-full px-3 py-2.5 rounded-xl border border-primary/20 bg-white text-sm text-text-main focus:outline-none focus:border-primary"
                >
                  <option value="all">All Categories ({summary.total_catalog_records})</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name} ({c.published_books_count ?? 0})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-text-muted mb-1">
                  Language
                </label>
                <select
                  value={language}
                  onChange={(e) => {
                    setLanguage(e.target.value);
                    setPage(1);
                  }}
                  aria-label="Filter by Language"
                  className="w-full px-3 py-2.5 rounded-xl border border-primary/20 bg-white text-sm text-text-main focus:outline-none focus:border-primary"
                >
                  <option value="all">All Languages</option>
                  {languages.map((lang) => (
                    <option key={lang} value={lang}>
                      {lang}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-text-muted mb-1">
                  Access Type
                </label>
                <select
                  value={accessMode}
                  onChange={(e) => {
                    setAccessMode(e.target.value);
                    setPage(1);
                  }}
                  aria-label="Filter by Access Type"
                  className="w-full px-3 py-2.5 rounded-xl border border-primary/20 bg-white text-sm text-text-main focus:outline-none focus:border-primary"
                >
                  <option value="all">All Records</option>
                  <option value="authorized_pdf">Authorized Local PDF ({summary.authorized_pdf_count})</option>
                  <option value="external_link_only">Jainebooks External Link ({summary.external_digitized_count})</option>
                  <option value="metadata_only">Official Bibliography Record</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-text-muted mb-1">
                  Publisher
                </label>
                <select
                  value={publisher}
                  onChange={(e) => {
                    setPublisher(e.target.value);
                    setPage(1);
                  }}
                  aria-label="Filter by Publisher"
                  className="w-full px-3 py-2.5 rounded-xl border border-primary/20 bg-white text-sm text-text-main focus:outline-none focus:border-primary"
                >
                  <option value="all">All Publishers</option>
                  <option value="Veer Gyanoday">Veer Gyanoday Granthmala / DJICR</option>
                  <option value="Jainebooks">DJTSS / Jainebooks Digital Catalog</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-text-muted mb-1">
                  Sort Order
                </label>
                <select
                  value={sort}
                  onChange={(e) => {
                    setSort(e.target.value);
                    setPage(1);
                  }}
                  aria-label="Sort library records"
                  className="w-full px-3 py-2.5 rounded-xl border border-primary/20 bg-white text-sm text-text-main focus:outline-none focus:border-primary"
                >
                  <option value="bibliography">Granth Suchi # (1–352)</option>
                  <option value="featured">Featured & Digitized First</option>
                  <option value="popular">Most Viewed</option>
                  <option value="title">Alphabetical (English Title)</option>
                  <option value="newest">Recently Added</option>
                </select>
              </div>
            </div>

            {/* Quick Boolean Checkboxes + Result Count */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-primary/10">
              <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm">
                <label className="inline-flex items-center gap-2 cursor-pointer font-medium text-text-main">
                  <input
                    type="checkbox"
                    checked={pdfOnly}
                    onChange={(e) => {
                      setPdfOnly(e.target.checked);
                      setPage(1);
                    }}
                    className="rounded border-primary/30 text-primary focus:ring-primary"
                  />
                  <span>PDF Download Available Only</span>
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer font-medium text-text-main">
                  <input
                    type="checkbox"
                    checked={onlineOnly}
                    onChange={(e) => {
                      setOnlineOnly(e.target.checked);
                      setPage(1);
                    }}
                    className="rounded border-primary/30 text-primary focus:ring-primary"
                  />
                  <span>Online Readable / E-Book Available</span>
                </label>
              </div>

              <div className="text-xs sm:text-sm text-text-muted font-medium">
                Showing <strong className="text-text-main">{books.length}</strong> of{' '}
                <strong className="text-primary">{pagination.total}</strong> matching works
              </div>
            </div>
          </div>

          {/* Books Grid */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {Array.from({ length: 8 }).map((_, idx) => (
                <div key={idx} className="h-96 rounded-2xl bg-white/70 border border-primary/10 animate-pulse p-4" />
              ))}
            </div>
          ) : books.length === 0 ? (
            <div className="bg-white rounded-3xl border border-primary/15 p-12 text-center">
              <Filter size={32} className="mx-auto text-primary/40 mb-3" />
              <h3 className="text-xl font-serif font-bold text-text-main mb-2">No matching publications found</h3>
              <p className="text-sm text-text-muted max-w-md mx-auto mb-5">
                {pdfOnly
                  ? 'No local rights-cleared PDFs have been released by the administrator for this filter yet. Try unchecking PDF Download Available to view external Jainebooks editions and Granth Suchi records.'
                  : 'Try another Hindi/English keyword or reset active filters.'}
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary-dark transition"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {books.map((book) => {
                const badge = getAccessBadge(book);
                return (
                  <article
                    key={book.id}
                    className="group rounded-2xl bg-white border border-primary/15 p-4 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between min-w-0"
                  >
                    <div>
                      <Link to={`/jain-library/${book.slug}`} className="block mb-3.5">
                        <BookCoverPlaceholder book={book} className="aspect-[4/3]" />
                      </Link>

                      <div className="flex flex-wrap items-center justify-between gap-1.5 mb-2">
                        <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold border ${badge.cls}`}>
                          {badge.label}
                        </span>
                        <span className="text-[11px] font-medium text-text-muted">
                          {book.language}
                          {book.volume_part ? ` • ${book.volume_part}` : ''}
                        </span>
                      </div>

                      <Link to={`/jain-library/${book.slug}`}>
                        <h3 className="font-bold text-text-main text-base leading-snug group-hover:text-primary transition line-clamp-2">
                          {book.hindi_title}
                        </h3>
                        {book.english_title && book.english_title !== book.hindi_title && (
                          <p className="text-xs sm:text-sm font-serif text-text-muted mt-0.5 line-clamp-1">
                            {book.english_title}
                          </p>
                        )}
                      </Link>

                      <p className="text-[11px] text-text-muted mt-2 line-clamp-2 leading-relaxed">
                        {book.description || `Category: ${book.category}`}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-primary/10 space-y-2">
                      <div className="flex items-center justify-between text-[11px] text-text-muted">
                        <span className="truncate">{book.category}</span>
                        {book.bibliography_number && (
                          <span className="shrink-0 font-mono text-primary font-semibold">
                            Granth #{book.bibliography_number}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {/* Mode A: Authorized Local PDF */}
                        {book.access_mode === 'authorized_pdf' && book.can_read_online && (
                          <>
                            <button
                              type="button"
                              onClick={() => setActiveReaderBook(book)}
                              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-primary text-white text-xs font-semibold hover:bg-primary-dark transition"
                            >
                              <BookOpen size={13} />
                              <span>Read Online</span>
                            </button>
                            {book.can_download && (
                              <a
                                href={`/api/library/books/${encodeURIComponent(book.slug)}/download`}
                                className="inline-flex items-center justify-center gap-1 px-2.5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition"
                                title="Download Authorized PDF"
                              >
                                <Download size={13} />
                              </a>
                            )}
                          </>
                        )}

                        {/* Mode B: External Link Only (Jainebooks) */}
                        {book.access_mode === 'external_link_only' && book.digital_catalogue_url && (
                          <a
                            href={book.digital_catalogue_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-primary text-white text-xs font-semibold hover:bg-primary-dark transition"
                          >
                            <ExternalLink size={13} />
                            <span>Read on Jainebooks</span>
                          </a>
                        )}

                        {/* Mode C or secondary Detail link */}
                        <Link
                          to={`/jain-library/${book.slug}`}
                          className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition ${
                            book.access_mode === 'metadata_only'
                              ? 'flex-1 bg-primary/10 text-primary hover:bg-primary hover:text-white'
                              : 'bg-primary/10 text-primary hover:bg-primary/20'
                          }`}
                        >
                          <FileText size={13} />
                          <span>{book.access_mode === 'metadata_only' ? 'Citation Details' : 'Details'}</span>
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Pagination */}
          {pagination.last_page > 1 && (
            <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => {
                  setPage((p) => Math.max(1, p - 1));
                  catalogRef.current?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-xl border border-primary/20 bg-white text-sm font-semibold text-text-main disabled:opacity-40 hover:border-primary transition"
              >
                <ChevronLeft size={16} />
                <span>Previous</span>
              </button>

              <span className="px-4 py-2 rounded-xl bg-primary/10 text-primary text-sm font-bold">
                Page {pagination.current_page} of {pagination.last_page}
              </span>

              <button
                type="button"
                disabled={page >= pagination.last_page}
                onClick={() => {
                  setPage((p) => Math.min(pagination.last_page, p + 1));
                  catalogRef.current?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-xl border border-primary/20 bg-white text-sm font-semibold text-text-main disabled:opacity-40 hover:border-primary transition"
              >
                <span>Next</span>
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 5. Thematic Literary Collections */}
      <section className="py-12 bg-white border-t border-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-7">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-text-main">
              Curated Scriptural Collections
            </h2>
            <p className="text-sm text-text-muted mt-1">
              Jump directly into the major pillar collections of Pujya Gyanmati Mataji’s authorship.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {FEATURED_THEMES.map((theme) => (
              <div
                key={theme.key}
                className="rounded-2xl bg-[#FFFBF0] border border-primary/15 p-5 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-bold text-primary mb-1">{theme.hindi}</p>
                  <h3 className="text-lg font-serif font-bold text-text-main mb-2">{theme.title}</h3>
                  <p className="text-xs text-text-muted leading-relaxed mb-4">{theme.desc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => applyCategoryFilter(theme.filter.category)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-primary-dark"
                >
                  <span>Browse Collection</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Rights Compliance & External Digital Repositories + Author Heritage */}
      <section className="py-14 bg-primary-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4">
            <div className="rounded-3xl overflow-hidden border-2 border-secondary/40 shadow-2xl bg-black/20">
              <img
                src="/jambudweep/gyanmati_mataji_writing.jpg"
                alt="Pujya Ganini Pramukh Shri Gyanmati Mataji writing sacred Jain literature"
                loading="lazy"
                className="w-full h-72 sm:h-80 object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-8 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-secondary/30 text-secondary text-xs font-bold uppercase tracking-wider">
              <Award size={14} />
              <span>Literary Stewardship & Copyright Integrity</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              Verified Sources & External Archive Attribution
            </h2>

            <p className="text-white/85 text-sm sm:text-base leading-relaxed">
              This Knowledge Library faithfully indexes published works compiled in the official Encyclopedia of Jainism{' '}
              <em>Granth Suchi</em> (Entries #1–#352) alongside digitized catalog volumes hosted on{' '}
              <em>Jainebooks</em>. We strictly respect publishing permissions: external Jainebooks works open safely on their official portal, and local PDF downloads appear exclusively after verified institutional authorization.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <a
                href="https://encyclopediaofjainism.com/pujya-gyanmati-mataji-granth-suchi/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 transition"
              >
                <div className="flex items-center gap-2 text-secondary text-xs font-bold mb-1">
                  <Bookmark size={14} />
                  <span>Encyclopedia of Jainism</span>
                </div>
                <p className="text-xs text-white/80">Official Granth Suchi (#1–#352)</p>
              </a>
              <a
                href="https://jainebooks.org/authors/shri-gyanmati-mataji"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 transition"
              >
                <div className="flex items-center gap-2 text-secondary text-xs font-bold mb-1">
                  <Globe size={14} />
                  <span>Jainebooks Digital Catalog</span>
                </div>
                <p className="text-xs text-white/80">26 Digitized Editions (Login Portal)</p>
              </a>
              <a
                href="https://encyclopediaofjainism.com/param-pujya-ganini-pramukh-aryika-shiromanishri-gyanmati-mataji/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 transition"
              >
                <div className="flex items-center gap-2 text-secondary text-xs font-bold mb-1">
                  <ShieldCheck size={14} />
                  <span>Author Biography</span>
                </div>
                <p className="text-xs text-white/80">Pujya Gyanmati Mataji Profile</p>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Online Reader Modal (Only activates for authorized_pdf works) */}
      <PdfReaderModal
        book={activeReaderBook}
        isOpen={Boolean(activeReaderBook)}
        onClose={() => setActiveReaderBook(null)}
      />
    </div>
  );
}
