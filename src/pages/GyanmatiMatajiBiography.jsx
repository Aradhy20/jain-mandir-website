import React from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Award,
  Calendar,
  MapPin,
  ArrowRight,
  ExternalLink,
  Video,
  Landmark,
  Sparkles,
} from 'lucide-react';
import { useDocumentMeta } from '../utils/seo';
import { useLanguage } from '../context/LanguageContext';

const BIO_TIMELINE = [
  {
    year: '22 October 1934',
    title_hi: 'जन्म — बालिका मैना (टिकैतनगर)',
    title_en: 'Birth as Maina at Tikaitnagar',
    detail:
      'Born on Sharad Poornima (Ashwin Shukla Poornima, V.S. 1991) in Tikaitnagar, Barabanki district, Uttar Pradesh, to Smt. Mohini Devi and Shri Chhote Lal Jain.',
    source: 'Encyclopedia of Jainism Biography',
  },
  {
    year: '1952',
    title_hi: 'गृहत्याग एवं आजीवन ब्रह्मचर्य व्रत',
    title_en: 'Renunciation & Lifelong Celibacy Vows',
    detail:
      'At age 18 on Sharad Poornima, renounced household life and undertook Pratima and lifelong celibacy vows under Acharyaratna Shri Deshbhushan Ji Maharaj in Barabanki.',
    source: 'Encyclopedia of Jainism Biography',
  },
  {
    year: '1953',
    title_hi: 'क्षुल्लिका दीक्षा — क्षुल्लिका वीरमती',
    title_en: 'Kshullika Deeksha (Kshullika Veermati)',
    detail:
      'Received Kshullika Deeksha (initial stage of female Digambar Jain asceticism) on Chaitra Krishna Ekam at Shri Mahavirji Atishaya Kshetra, Rajasthan, from Acharya Shri Deshbhushan Ji Maharaj.',
    source: 'Encyclopedia of Jainism Biography',
  },
  {
    year: '1956',
    title_hi: 'आर्यिका दीक्षा — आर्यिका ज्ञानमती माताजी',
    title_en: 'Aryika Deeksha from Acharya Shri Veersagar Ji Maharaj',
    detail:
      'Received Aryika Deeksha (highest ascetic order for female Digambar Jain nuns) on Vaishakh Krishna Dooj at Madhorajpura, Jaipur, from Acharya Shri Veersagar Ji Maharaj (first Pattadhish of Acharya Shantisagar Ji), receiving the name Aryika Gyanmati.',
    source: 'Encyclopedia of Jainism Biography',
  },
  {
    year: '1965',
    title_hi: 'श्रवणबेलगोला में जम्बूद्वीप दर्शन प्रेरणा',
    title_en: 'Jambudweep Cosmological Vision at Shravanabelagola',
    detail:
      'According to institutional accounts, during Chaturmas meditation at Vindhyagiri (Shravanabelagola) in Karnataka, Mataji experienced a profound vision of Madhyaloka and Terahdweep, later studied against Tiloyapannatti and Triloksar.',
    source: 'Encyclopedia of Jainism — Jambudweep Hastinapur',
  },
  {
    year: '1972',
    title_hi: 'दिगम्बर जैन त्रिलोक शोध संस्थान की स्थापना',
    title_en: 'Establishment of Digambar Jain Trilok Shodh Sansthan',
    detail:
      'Inspired the founding of Digambar Jain Trilok Shodh Sansthan to research Jain cosmology, publish classical texts, and construct the physical Jambudweep complex.',
    source: 'Encyclopedia of Jainism — Jambudweep Hastinapur',
  },
  {
    year: '1974 Onward',
    title_hi: 'हस्तिनापुर में जम्बूद्वीप निर्माण',
    title_en: 'Development of Jambudweep at Hastinapur',
    detail:
      'Land acquisition at Hastinapur (July 1974), initial Mahavir Jin Mandir (1975), 101-ft Sumeru Parvat (1979), Gyan Jyoti Yatra (1982–1985), and Terahdweep Jinalaya (2007).',
    source: 'Encyclopedia of Jainism — Jambudweep Hastinapur',
  },
  {
    year: '1995 & 2012',
    title_hi: 'मानद डी.लिट्. उपाधि एवं शैक्षणिक सम्मान',
    title_en: 'Honorary D.Litt. Degrees',
    detail:
      'Conferred honorary Doctor of Letters (D.Litt.) by Dr. Ram Manohar Lohia Avadh University, Faizabad (1995) and Teerthankar Mahaveer University (TMU), Moradabad (2012).',
    source: 'Encyclopedia of Jainism Biography',
  },
];

const LITERARY_CATEGORIES = [
  { name: 'Agam & Siddhant Commentaries', desc: '16-volume simplified Sanskrit commentary (Syadvad Chandrika) on Shatkhandagam, plus Mulachar, Samaysar, and Niyamsar studies.' },
  { name: 'Jain Vidhans & Rituals', desc: '160+ Vidhans and Pujan texts including Kalpadrum Mahamandal Vidhan, Tees Chobisi Vidhan, and Indra Dhwaj Vidhan.' },
  { name: 'Jain Cosmology & Geography', desc: 'Works explaining Trilok, Madhyaloka, Jambudvipa, and Karananuyoga mathematical astronomy.' },
  { name: 'Sanskrit Grammar & Language', desc: 'Katyayana and Katantra grammar primers and Sanskrit instructional texts for monastic and lay scholars.' },
  { name: 'Biographies & History', desc: 'Tirthankara biographies, historical studies of Ayodhya, Hastinapur, and institutional chronicles.' },
  { name: 'Children’s & Devotional Literature', desc: 'Moral stories, Bal Vikas primers, Stotras, and devotional Bhajans for families and youth.' },
];

export default function GyanmatiMatajiBiography() {
  const { t, lang, localizedPath } = useLanguage();
  useDocumentMeta({
    title: t(
      'Param Pujya Ganini Pramukh Aryika Shiromani Shri 105 Gyanmati Mataji — Biography & Legacy',
      'परम पूज्य गणिनी प्रमुख आर्यिका श्री १०५ ज्ञानमती माताजी — जीवन परिचय एवं साहित्य'
    ),
    description: t(
      'Complete biography of Ganini Pramukh Shri 105 Gyanmati Mataji: early life as Maina (1934), renunciation (1952), Aryika Deeksha (1956), Jambudweep Hastinapur vision, and 350+ literary works.',
      'परम पूज्य गणिनी प्रमुख आर्यिका श्री १०५ ज्ञानमती माताजी का पावन जीवन परिचय, साधना यात्रा, साहित्यिक योगदान और जम्बूद्वीप हस्तिनापुर की प्रेरणा।'
    ),
    canonicalUrl: lang === 'hi'
      ? 'https://jambudweephastinapur.com/hi/gyanmati-mataji'
      : 'https://jambudweephastinapur.com/en/gyanmati-mataji',
    ogImage: 'https://jambudweephastinapur.com/jambudweep/gyanmati_mataji.png',
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://jambudweephastinapur.com/' },
            { '@type': 'ListItem', position: 2, name: 'Spiritual Leaders', item: 'https://jambudweephastinapur.com/leaders' },
            { '@type': 'ListItem', position: 3, name: 'Ganini Gyanmati Mataji', item: 'https://jambudweephastinapur.com/leaders/gyanmati-mataji' },
          ],
        },
        {
          '@type': 'Person',
          name: 'Ganini Pramukh Aryika Shiromani Shri 105 Gyanmati Mataji',
          alternateName: 'Gyanmati Mataji',
          birthDate: '1934-10-22',
          birthPlace: {
            '@type': 'Place',
            name: 'Tikaitnagar, Barabanki, Uttar Pradesh, India',
          },
          url: 'https://jambudweephastinapur.com/leaders/gyanmati-mataji',
          image: 'https://jambudweephastinapur.com/jambudweep/gyanmati_mataji.png',
          sameAs: [
            'https://encyclopediaofjainism.com/ganini-pramukh-shri-gyanmati-mata-ji-main/',
            'https://jainebooks.org/authors/shri-gyanmati-mataji',
          ],
        },
      ],
    },
  });

  return (
    <div className="pt-28 pb-24 bg-background min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">

        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-text-muted flex items-center gap-2">
          <Link to={localizedPath('/')} className="hover:text-primary">{t('Home', 'मुख्य पृष्ठ')}</Link>
          <span>/</span>
          <Link to={localizedPath('/leaders')} className="hover:text-primary">{t('Spiritual Leaders', 'आध्यात्मिक मार्गदर्शक')}</Link>
          <span>/</span>
          <span className="text-primary font-semibold">{t('Ganini Gyanmati Mataji', 'गणिनी ज्ञानमती माताजी')}</span>
        </nav>

        {/* Hero Header */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100">
          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-background">
              <img
                src="/jambudweep/gyanmati_mataji.png"
                alt="Param Pujya Ganini Pramukh Aryika Shiromani Shri 105 Gyanmati Mataji"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-block px-3.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest">
              परम पूज्य गणिनीप्रमुख आर्यिका शिरोमणि
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-text-main leading-tight">
              {t(
                'Param Pujya Ganini Pramukh Aryika Shiromani Shri 105 Gyanmati Mataji',
                'परम पूज्य गणिनी प्रमुख आर्यिका श्री १०५ ज्ञानमती माताजी'
              )}
            </h1>
            <p className="text-text-muted leading-relaxed text-base md:text-lg">
              {t(
                'Preeminent 20th–21st century Digambar Jain Aryika, scholar of Jain Agamas and Karananuyoga cosmology, author of over 350 bibliographic works, and the spiritual inspiration behind Shri Digambar Jain Atishaya Kshetra, Jambudweep (Hastinapur).',
                'परम पूज्य गणिनी प्रमुख आर्यिका श्री १०५ ज्ञानमती माताजी दिगम्बर जैन परंपरा की एक पूजनीय आध्यात्मिक विभूति हैं। जैन साहित्य, आगम, ब्रह्मांड विज्ञान एवं धार्मिक शिक्षा के क्षेत्र में उनका योगदान तथा हस्तिनापुर स्थित जम्बूद्वीप की प्रेरणा अत्यंत महत्वपूर्ण है।'
              )}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-xs">
              <div className="p-3 rounded-xl bg-background border border-gray-100">
                <span className="text-text-muted block">Born</span>
                <strong className="text-text-main">22 Oct 1934 (Tikaitnagar)</strong>
              </div>
              <div className="p-3 rounded-xl bg-background border border-gray-100">
                <span className="text-text-muted block">Aryika Deeksha</span>
                <strong className="text-text-main">1956 (Madhorajpura)</strong>
              </div>
              <div className="p-3 rounded-xl bg-background border border-gray-100 col-span-2 sm:col-span-1">
                <span className="text-text-muted block">Honors</span>
                <strong className="text-text-main">D.Litt. (1995, 2012)</strong>
              </div>
            </div>
          </div>
        </section>

        {/* Hindi Narrative Overview */}
        <section className="bg-surface rounded-3xl p-8 md:p-10 border border-primary/15 space-y-3">
          <h2 className="text-2xl font-serif font-bold text-primary-dark">
            संक्षिप्त जीवन परिचय एवं साधना यात्रा
          </h2>
          <p className="text-sm md:text-base text-text-muted leading-relaxed">
            परम पूज्य गणिनीप्रमुख आर्यिका शिरोमणि <strong>श्री १०५ ज्ञानमती माताजी</strong> का जन्म २२ अक्टूबर १९३४ (शरद पूर्णिमा) को उत्तर प्रदेश के टिकैतनगर (बाराबंकी) में श्री छोटेलाल जैन एवं श्रीमती मोहिनी देवी के यहाँ हुआ था। बाल्यकाल में माता को भेंट किए गए <em>पद्मनन्दिपञ्चविंशतिका</em> ग्रंथ के स्वाध्याय से उनमें वैराग्य और जिनवाणी अध्ययन की गहन रुचि जाग्रत हुई।
          </p>
          <p className="text-sm md:text-base text-text-muted leading-relaxed">
            १९५२ में गृहत्याग व आजीवन ब्रह्मचर्य व्रत के पश्चात उन्होंने १९५३ में आचार्य श्री देशभूषण जी महाराज से <strong>क्षुल्लिका दीक्षा</strong> (क्षुल्लिका वीरमती) तथा १९५६ में माधोराजपुरा (जयपुर) में आचार्य श्री वीरसागर जी महाराज से <strong>आर्यिका दीक्षा</strong> ग्रहण की। १९६५ में श्रवणबेलगोला चातुर्मास में प्राप्त जम्बूद्वीप दर्शन की प्रेरणा से हस्तिनापुर में दिगम्बर जैन त्रिलोक शोध संस्थान (१९७२) एवं भव्य जम्बूद्वीप परिसर का निर्माण हुआ, तथा उन्होंने <em>षट्खण्डागम</em> की १६ खण्डों में सरल संस्कृत टीका सहित ३५० से अधिक ग्रंथों की रचना की।
          </p>
        </section>

        {/* Early Life, Ascetic Stages & Monastic Discipline */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm space-y-4">
            <h2 className="text-2xl font-serif font-bold text-text-main">
              1. Early Life as Maina &amp; Scriptural Awakening
            </h2>
            <p className="text-sm text-text-muted leading-relaxed">
              Born as <strong>Maina</strong> on Sharad Poornima (22 October 1934) in Tikaitnagar, Barabanki district, Uttar Pradesh, to Smt. Mohini Devi and Shri Chhote Lal Jain, she grew up in a devout Digambar Jain family.
            </p>
            <p className="text-sm text-text-muted leading-relaxed">
              During childhood, reading the classical text <em>Padmanandipanchvinshatika</em> gifted to her mother awakened a deep inclination toward renunciation and scriptural study. In 1952, at age 18, she left household life and accepted lifelong celibacy and Pratima vows under Acharyaratna Shri Deshbhushan Ji Maharaj.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm space-y-4">
            <h2 className="text-2xl font-serif font-bold text-text-main">
              2. Understanding Kshullika &amp; Aryika Deeksha
            </h2>
            <p className="text-sm text-text-muted leading-relaxed">
              In the Digambar Jain monastic tradition, female ascetics progress through structured stages of renunciation:
            </p>
            <ul className="space-y-2.5 text-sm text-text-muted list-disc pl-5">
              <li>
                <strong>Kshullika Deeksha (1953):</strong> Primary initiation observing strict ascetic vows while wearing two simple white garments; she was named <em>Kshullika Veermati</em> at Shri Mahavirji.
              </li>
              <li>
                <strong>Aryika Deeksha (1956):</strong> The highest initiation for Digambar Jain nuns (wearing a single unstitched white sari, observing complete non-possession, barefoot walking <em>Vihar</em>, and once-daily <em>Ahar</em>). She received Aryika Deeksha from Acharya Shri Veersagar Ji Maharaj and was named <em>Aryika Gyanmati</em>.
              </li>
            </ul>
          </div>
        </section>

        {/* Biographical Timeline */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-primary">Documented Milestones</span>
              <h2 className="text-3xl font-serif font-bold text-text-main mt-1">Life &amp; Spiritual Journey</h2>
            </div>
            <span className="text-xs text-text-muted">Source: Encyclopedia of Jainism Biographical Records</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BIO_TIMELINE.map((item) => (
              <div key={item.year} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-primary">
                    <Calendar size={14} /> {item.year}
                  </span>
                  <span className="text-[11px] text-text-muted">{item.source}</span>
                </div>
                <h3 className="text-lg font-serif font-bold text-text-main">{item.title_en}</h3>
                <p className="text-xs text-secondary font-medium">{item.title_hi}</p>
                <p className="text-sm text-text-muted leading-relaxed pt-1">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Jambudweep Vision & Institutional Development */}
        <section className="bg-primary-dark text-white rounded-3xl p-8 md:p-12 space-y-6">
          <div className="inline-flex items-center gap-2 text-secondary text-xs font-bold uppercase tracking-widest">
            <Landmark size={15} />
            <span>Inspiration Behind Jambudweep</span>
          </div>
          <h2 className="text-3xl font-serif font-bold">From Shravanabelagola Meditation to Hastinapur</h2>
          <p className="text-white/80 leading-relaxed max-w-4xl">
            According to institutional history, during her 1965 Chaturmas at Shravanabelagola, Pujya Gyanmati Mataji experienced a contemplative vision of <em>Madhyaloka</em> and the thirteen islands while meditating before Bhagwan Bahubali. Studying classical Prakrit and Sanskrit cosmological works—particularly <em>Tiloyapannatti</em> and <em>Triloksar</em>—she guided the founding of <strong>Digambar Jain Trilok Shodh Sansthan</strong> (1972) and the construction of the physical Jambudweep model at Hastinapur starting in 1974.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              to="/jambudweep"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-secondary text-primary-dark font-bold text-sm hover:bg-white transition-colors"
            >
              Explore Jambudweep &amp; Cosmology <ArrowRight size={16} />
            </Link>
            <Link
              to="/history"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 border border-white/20 text-white font-semibold text-sm hover:bg-white/20 transition-colors"
            >
              View Reconciled Timeline
            </Link>
          </div>
        </section>

        {/* Literary Contribution + Link to Library */}
        <section className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-primary">Scholarly &amp; Literary Legacy</span>
              <h2 className="text-3xl font-serif font-bold text-text-main mt-1">
                Contribution to Jain Scriptures &amp; Literature
              </h2>
              <p className="text-text-muted text-sm mt-2 max-w-2xl">
                Our Jain Digital Knowledge Library indexes <strong>352 official Granth Suchi entries</strong> (348 unique Hindi titles) and <strong>26 digitized external Jainebooks editions</strong>—including her 16-volume Sanskrit commentary on the <em>Shatkhandagam</em>.
              </p>
            </div>
            <Link
              to="/jain-library"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-white font-semibold text-sm hover:bg-primary-dark transition-colors shrink-0"
            >
              <BookOpen size={16} /> Browse Digital Library
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-sm">
            <div className="rounded-2xl overflow-hidden shadow-md">
              <img
                src="/assets/images/gyanmati-mataji-scripture-wide.webp"
                alt="Param Pujya Ganini Pramukh Shri 105 Gyanmati Mataji studying scripture with Picchi and Kamandal"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-md">
              <img
                src="/assets/images/gyanmati-mataji-writing-desk.webp"
                alt="Param Pujya Ganini Pramukh Shri 105 Gyanmati Mataji writing Jain Agam commentaries"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {LITERARY_CATEGORIES.map((cat) => (
              <div key={cat.name} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm space-y-2">
                <h3 className="font-serif font-bold text-lg text-text-main">{cat.name}</h3>
                <p className="text-sm text-text-muted leading-relaxed">{cat.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Academic Honors & Separate Tirth Projects */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm space-y-4">
            <div className="inline-flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-wider">
              <Award size={16} />
              <span>Academic &amp; Community Recognitions</span>
            </div>
            <h2 className="text-2xl font-serif font-bold text-text-main">Titles &amp; Honorary Doctorates</h2>
            <ul className="space-y-2.5 text-sm text-text-muted list-disc pl-5">
              <li><strong>Ganini Pramukh &amp; Aryika Shiromani:</strong> Revered leadership titles bestowed by the Digambar Jain Sangh.</li>
              <li><strong>Honorary D.Litt. (1995):</strong> Conferred by Dr. Ram Manohar Lohia Avadh University, Faizabad, Uttar Pradesh.</li>
              <li><strong>Honorary D.Litt. (2012):</strong> Conferred by Teerthankar Mahaveer University (TMU), Moradabad, Uttar Pradesh.</li>
              <li><strong>Veer Gyanoday Granthmala &amp; DJICR:</strong> Institutional publishing and cosmographic research wings established under her guidance.</li>
            </ul>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm space-y-4">
            <div className="inline-flex items-center gap-2 text-secondary text-xs font-bold uppercase tracking-wider">
              <MapPin size={16} />
              <span>Wider Tirth Inspiration (Outside Hastinapur)</span>
            </div>
            <h2 className="text-2xl font-serif font-bold text-text-main">Pan-India Pilgrimage Projects</h2>
            <p className="text-sm text-text-muted leading-relaxed">
              In addition to Jambudweep at Hastinapur, Pujya Gyanmati Mataji inspired major Jain heritage developments across India (separate from the Hastinapur campus):
            </p>
            <ul className="space-y-2 text-sm text-text-muted list-disc pl-5">
              <li><strong>108-ft Statue of Ahimsa (Mangi-Tungi, Nashik, Maharashtra):</strong> Guinness World Record monolithic idol of Bhagwan Rishabhdev.</li>
              <li><strong>Ayodhya Tirth Development (Uttar Pradesh):</strong> Birthplace shrine enhancements for five Tirthankaras.</li>
              <li><strong>Kailash Parvat (Prayagraj) &amp; Sammed Shikhar Replica (Madhorajpura, Jaipur).</strong></li>
            </ul>
          </div>
        </section>

        {/* Pravachans & External References */}
        <section className="bg-surface rounded-3xl p-8 border border-gray-100 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-serif font-bold text-text-main flex items-center gap-2">
              <Sparkles size={20} className="text-primary" />
              Watch Pravachans &amp; Verified Sources
            </h2>
            <p className="text-sm text-text-muted">
              Listen to Mataji’s verified Pravachan recordings or consult the primary Encyclopedia of Jainism source records.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/bhajans"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary-dark"
            >
              <Video size={16} /> Pravachans &amp; Bhajans
            </Link>
            <a
              href="https://encyclopediaofjainism.com/ganini-pramukh-shri-gyanmati-mata-ji-main/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-gray-200 text-text-main text-sm font-semibold hover:border-primary"
            >
              Encyclopedia Source <ExternalLink size={14} />
            </a>
          </div>
        </section>

      </div>
    </div>
  );
}
