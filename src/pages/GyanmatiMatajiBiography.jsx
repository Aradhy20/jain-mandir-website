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
  ChevronDown,
} from 'lucide-react';
import { useDocumentMeta } from '../utils/seo';
import { useLanguage } from '../context/LanguageContext';
import {
  GYANMATI_PRASANGIKTA_AUTHOR,
  PRASANGIKTA_24_HEADLINES,
  PRASANGIKTA_ESSAY_SECTIONS,
} from '../data/gyanmatiPrasangikta';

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
  const [showFullEssay, setShowFullEssay] = React.useState(false);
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
                <span className="text-text-muted block">{t('Born', 'जन्म')}</span>
                <strong className="text-text-main">{t('22 Oct 1934 (Tikaitnagar)', '२२ अक्टूबर १९३४ (टिकैतनगर)')}</strong>
              </div>
              <div className="p-3 rounded-xl bg-background border border-gray-100">
                <span className="text-text-muted block">{t('Aryika Deeksha', 'आर्यिका दीक्षा')}</span>
                <strong className="text-text-main">{t('1956 (Madhorajpura)', '१९५६ (माधोराजपुरा)')}</strong>
              </div>
              <div className="p-3 rounded-xl bg-background border border-gray-100 col-span-2 sm:col-span-1">
                <span className="text-text-muted block">{t('Honors', 'सम्मान / उपाधि')}</span>
                <strong className="text-text-main">{t('D.Litt. (1995, 2012)', 'डी.लिट्. (१९९५, २०१२)')}</strong>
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
              {t('1. Early Life as Maina & Scriptural Awakening', '१. बाल्यकाल एवं शास्त्र स्वाध्याय की प्रेरणा')}
            </h2>
            <p className="text-sm text-text-muted leading-relaxed">
              {t(
                'Born as Maina on Sharad Poornima (22 October 1934) in Tikaitnagar, Barabanki district, Uttar Pradesh, to Smt. Mohini Devi and Shri Chhote Lal Jain, she grew up in a devout Digambar Jain family.',
                'शरद पूर्णिमा (२२ अक्टूबर १९३४) को उत्तर प्रदेश के बाराबंकी जिले के टिकैतनगर में श्रीमती मोहिनी देवी एवं श्री छोटेलाल जैन के यहाँ कन्या मैना के रूप में जन्म हुआ।'
              )}
            </p>
            <p className="text-sm text-text-muted leading-relaxed">
              {t(
                'During childhood, reading the classical text Padmanandipanchvinshatika gifted to her mother awakened a deep inclination toward renunciation and scriptural study. In 1952, at age 18, she left household life and accepted lifelong celibacy and Pratima vows under Acharyaratna Shri Deshbhushan Ji Maharaj.',
                'बाल्यकाल में माता को प्राप्त पद्मनन्दिपञ्चविंशतिका ग्रंथ के अध्ययन से वैराग्य जागा। १९५२ में १८ वर्ष की आयु में गृहत्याग कर आचार्य श्री देशभूषण जी महाराज से आजीवन ब्रह्मचर्य एवं प्रतिमा व्रत ग्रहण किए।'
              )}
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm space-y-4">
            <h2 className="text-2xl font-serif font-bold text-text-main">
              {t('2. Understanding Kshullika & Aryika Deeksha', '२. क्षुल्लिका एवं आर्यिका दीक्षा यात्रा')}
            </h2>
            <p className="text-sm text-text-muted leading-relaxed">
              {t(
                'In the Digambar Jain monastic tradition, female ascetics progress through structured stages of renunciation:',
                'दिगम्बर जैन श्रमण परंपरा में साध्वी चर्या के प्रमुख चरण इस प्रकार हैं:'
              )}
            </p>
            <ul className="space-y-2.5 text-sm text-text-muted list-disc pl-5">
              <li>
                <strong>{t('Kshullika Deeksha (1953):', 'क्षुल्लिका दीक्षा (१९५३):')}</strong>{' '}
                {t('Primary initiation observing strict ascetic vows while wearing two simple white garments; she was named Kshullika Veermati at Shri Mahavirji.', 'श्री महावीरजी में आचार्य श्री देशभूषण जी महाराज से क्षुल्लिका वीरमती के रूप में दीक्षा।')}
              </li>
              <li>
                <strong>{t('Aryika Deeksha (1956):', 'आर्यिका दीक्षा (१९५६):')}</strong>{' '}
                {t('The highest initiation for Digambar Jain nuns (wearing a single unstitched white sari, observing complete non-possession, barefoot walking Vihar, and once-daily Ahar). She received Aryika Deeksha from Acharya Shri Veersagar Ji Maharaj and was named Aryika Gyanmati.', 'माधोराजपुरा (जयपुर) में प्रथम आचार्य श्री वीरसागर जी महाराज से आर्यिका ज्ञानमती के रूप में सर्वोच्च आर्यिका दीक्षा ग्रहण की।')}
              </li>
            </ul>
          </div>
        </section>

        {/* Biographical Timeline */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-primary">{t('Documented Milestones', 'ऐतिहासिक जीवन प्रसंग')}</span>
              <h2 className="text-3xl font-serif font-bold text-text-main mt-1">{t('Life & Spiritual Journey', 'जीवन एवं आध्यात्मिक यात्रा')}</h2>
            </div>
            <span className="text-xs text-text-muted">{t('Source: Encyclopedia of Jainism Biographical Records', 'स्रोत: जैन विश्वकोश (Encyclopedia of Jainism)')}</span>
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
                <h3 className="text-lg font-serif font-bold text-text-main">{lang === 'hi' ? item.title_hi : item.title_en}</h3>
                <p className="text-xs text-secondary font-medium">{lang === 'hi' ? item.title_en : item.title_hi}</p>
                <p className="text-sm text-text-muted leading-relaxed pt-1">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Jambudweep Vision & Institutional Development */}
        <section className="bg-primary-dark text-white rounded-3xl p-8 md:p-12 space-y-6">
          <div className="inline-flex items-center gap-2 text-secondary text-xs font-bold uppercase tracking-widest">
            <Landmark size={15} />
            <span>{t('Inspiration Behind Jambudweep', 'जम्बूद्वीप निर्माण की पावन प्रेरणा')}</span>
          </div>
          <h2 className="text-3xl font-serif font-bold">{t('From Shravanabelagola Meditation to Hastinapur', 'श्रवणबेलगोला की ध्यान-साधना से हस्तिनापुर जम्बूद्वीप तक')}</h2>
          <p className="text-white/80 leading-relaxed max-w-4xl">
            {t(
              'According to institutional history, during her 1965 Chaturmas at Shravanabelagola, Pujya Gyanmati Mataji experienced a contemplative vision of Madhyaloka and the thirteen islands while meditating before Bhagwan Bahubali. Studying classical Prakrit and Sanskrit cosmological works—particularly Tiloyapannatti and Triloksar—she guided the founding of Digambar Jain Trilok Shodh Sansthan (1972) and the construction of the physical Jambudweep model at Hastinapur starting in 1974.',
              '१९६५ के श्रवणबेलगोला चातुर्मास में भगवान बाहुबली के समक्ष ध्यान करते हुए पूज्य माताजी को मध्यलोक व तेरहद्वीप रचना का चिंतन प्राप्त हुआ। तिलोयपण्णत्ति एवं त्रिलोकसार के गहन अध्ययन से हस्तिनापुर में दिगम्बर जैन त्रिलोक शोध संस्थान (१९७२) व जम्बूद्वीप रचना (१९७४ से) का निर्माण हुआ।'
            )}
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              to={localizedPath('/jambudweep')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-secondary text-primary-dark font-bold text-sm hover:bg-white transition-colors"
            >
              {t('Explore Jambudweep & Cosmology', 'जम्बूद्वीप एवं ब्रह्मांड दर्शन')} <ArrowRight size={16} />
            </Link>
            <Link
              to={localizedPath('/history')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 border border-white/20 text-white font-semibold text-sm hover:bg-white/20 transition-colors"
            >
              {t('View Reconciled Timeline', 'ऐतिहासिक समयरेखा देखें')}
            </Link>
          </div>
        </section>

        {/* Literary Contribution + Link to Library */}
        <section className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-primary">{t('Scholarly & Literary Legacy', 'विशाल साहित्य एवं शास्त्र रचना')}</span>
              <h2 className="text-3xl font-serif font-bold text-text-main mt-1">
                {t('Contribution to Jain Scriptures & Literature', 'जैन आगम एवं साहित्य में योगदान')}
              </h2>
              <p className="text-text-muted text-sm mt-2 max-w-2xl">
                {t(
                  'Our Jain Digital Knowledge Library indexes 352 official Granth Suchi entries (348 unique Hindi titles) and 26 digitized external Jainebooks editions—including her 16-volume Sanskrit commentary on the Shatkhandagam.',
                  'जैन डिजिटल ज्ञान पुस्तकालय में माताजी द्वारा रचित ३५२ ग्रंथ सूची प्रविष्टियाँ एवं षट्खण्डागम की १६-खण्डीय संस्कृत टीका सहित २६ डिजिटल संस्करण उपलब्ध हैं।'
                )}
              </p>
            </div>
            <Link
              to={localizedPath('/jain-library')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-white font-semibold text-sm hover:bg-primary-dark transition-colors shrink-0"
            >
              <BookOpen size={16} /> {t('Browse Digital Library', 'डिजिटल पुस्तकालय देखें')}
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
              <span>{t('Academic & Community Recognitions', 'शैक्षणिक एवं समाज सम्मान')}</span>
            </div>
            <h2 className="text-2xl font-serif font-bold text-text-main">{t('Titles & Honorary Doctorates', 'प्रमुख उपाधियाँ एवं मानद डॉक्टरेट')}</h2>
            <ul className="space-y-2.5 text-sm text-text-muted list-disc pl-5">
              <li><strong>{t('Ganini Pramukh & Aryika Shiromani:', 'गणिनी प्रमुख एवं आर्यिका शिरोमणि:')}</strong> {t('Revered leadership titles bestowed by the Digambar Jain Sangh.', 'दिगम्बर जैन समाज एवं संघ द्वारा प्रदत्त सर्वोच्च उपाधियाँ।')}</li>
              <li><strong>{t('Honorary D.Litt. (1995):', 'मानद डी.लिट्. (१९९५):')}</strong> {t('Conferred by Dr. Ram Manohar Lohia Avadh University, Faizabad, Uttar Pradesh.', 'डॉ. राम मनोहर लोहिया अवध विश्वविद्यालय, अयोध्या द्वारा प्रदत्त।')}</li>
              <li><strong>{t('Honorary D.Litt. (2012):', 'मानद डी.लिट्. (२०१२):')}</strong> {t('Conferred by Teerthankar Mahaveer University (TMU), Moradabad, Uttar Pradesh.', 'तीर्थंकर महावीर विश्वविद्यालय (TMU), मुरादाबाद द्वारा प्रदत्त।')}</li>
              <li><strong>{t('Veer Gyanoday Granthmala & DJICR:', 'वीर ज्ञानोदय ग्रंथमाला एवं त्रिलोक शोध संस्थान:')}</strong> {t('Institutional publishing and cosmographic research wings established under her guidance.', 'माताजी के मार्गदर्शन में स्थापित प्रमुख शोध एवं प्रकाशन प्रकल्प।')}</li>
            </ul>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm space-y-4">
            <div className="inline-flex items-center gap-2 text-secondary text-xs font-bold uppercase tracking-wider">
              <MapPin size={16} />
              <span>{t('Wider Tirth Inspiration (Outside Hastinapur)', 'अखिल भारतीय तीर्थ विकास प्रेरणा')}</span>
            </div>
            <h2 className="text-2xl font-serif font-bold text-text-main">{t('Pan-India Pilgrimage Projects', 'प्रमुख तीर्थ निर्माण एवं विकास')}</h2>
            <p className="text-sm text-text-muted leading-relaxed">
              {t(
                'In addition to Jambudweep at Hastinapur, Pujya Gyanmati Mataji inspired major Jain heritage developments across India (separate from the Hastinapur campus):',
                'हस्तिनापुर जम्बूद्वीप के अतिरिक्त, पूज्य माताजी की प्रेरणा से भारत भर में अनेक भव्य जैन तीर्थों का विकास हुआ:'
              )}
            </p>
            <ul className="space-y-2 text-sm text-text-muted list-disc pl-5">
              <li><strong>{t('108-ft Statue of Ahimsa (Mangi-Tungi, Nashik):', '१०८ फुट अहिंसा मूर्ति (मांगी-तुंगी, महाराष्ट्र):')}</strong> {t('Guinness World Record monolithic idol of Bhagwan Rishabhdev.', 'भगवान ऋषभदेव की गिनीज़ वर्ल्ड रिकॉर्ड एकाश्म प्रतिमा।')}</li>
              <li><strong>{t('Ayodhya Tirth Development (Uttar Pradesh):', 'शाश्वत तीर्थ अयोध्या विकास (उ.प्र.):')}</strong> {t('Birthplace shrine enhancements for five Tirthankaras.', 'पाँच तीर्थंकरों की जन्मभूमि अयोध्या तीर्थ का भव्य विकास।')}</li>
              <li><strong>{t('Kailash Parvat (Prayagraj) & Sammed Shikhar Replica (Madhorajpura, Jaipur).', 'कैलाश पर्वत (प्रयागराज) एवं सम्मेद शिखर रचना (माधोराजपुरा, जयपुर)।')}</strong></li>
            </ul>
          </div>
        </section>

        {/* 24 Pillars of Relevance — Institutional Essay by Dr. Jeevan Prakash Jain */}
        <section id="prasangikta" className="bg-surface rounded-3xl p-6 sm:p-10 md:p-12 border border-secondary/30 shadow-sm space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-primary/10 pb-6">
            <div className="space-y-3 max-w-3xl">
              <span className="inline-block px-3.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest">
                {t('Institutional Perspective • Sansthan Archive', 'संस्थान विशेष आलेख • दिगम्बर जैन त्रिलोक शोध संस्थान')}
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-text-main leading-snug">
                {t(GYANMATI_PRASANGIKTA_AUTHOR.titleEn, GYANMATI_PRASANGIKTA_AUTHOR.titleHi)}
              </h2>
              <p className="text-sm font-semibold text-primary">
                {t(GYANMATI_PRASANGIKTA_AUTHOR.authorEn, GYANMATI_PRASANGIKTA_AUTHOR.authorHi)} —{' '}
                <span className="text-text-muted font-normal">
                  {t(GYANMATI_PRASANGIKTA_AUTHOR.roleEn, GYANMATI_PRASANGIKTA_AUTHOR.roleHi)}
                </span>
              </p>
            </div>
            <blockquote className="bg-white rounded-2xl p-4 sm:p-5 border-l-4 border-secondary shadow-sm text-sm italic text-primary-dark font-serif whitespace-pre-line shrink-0 max-w-md">
              {t(GYANMATI_PRASANGIKTA_AUTHOR.coupletEn, GYANMATI_PRASANGIKTA_AUTHOR.coupletHi)}
            </blockquote>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PRASANGIKTA_24_HEADLINES.map((pt) => (
              <div
                key={pt.num}
                className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex items-start gap-3"
              >
                <span className="w-7 h-7 rounded-full bg-primary/10 text-primary font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                  {pt.num}
                </span>
                <p className="text-xs sm:text-sm text-text-main font-medium leading-relaxed">
                  {lang === 'hi' ? pt.hi : pt.en}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => setShowFullEssay((v) => !v)}
              aria-expanded={showFullEssay}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-white text-sm font-semibold hover:bg-primary-dark transition shadow-sm"
            >
              <span>
                {showFullEssay
                  ? t('Hide Full Essay (Hindi)', 'संपूर्ण आलेख बंद करें')
                  : t('Read Full Institutional Essay (Hindi)', 'संपूर्ण आलेख पढ़ें (डॉ. जीवन प्रकाश जैन)')}
              </span>
              <ChevronDown size={16} className={`transition-transform ${showFullEssay ? 'rotate-180' : ''}`} />
            </button>

            {showFullEssay && (
              <div className="mt-6 space-y-6 bg-white rounded-2xl p-6 sm:p-8 border border-gray-100">
                {PRASANGIKTA_ESSAY_SECTIONS.map((sec) => (
                  <div key={sec.heading} className="space-y-2.5">
                    <h3 className="text-lg font-serif font-bold text-primary-dark">{sec.heading}</h3>
                    {sec.paragraphs.map((p, idx) => (
                      <p key={idx} className="text-sm sm:text-base text-text-muted leading-relaxed">
                        {p}
                      </p>
                    ))}
                  </div>
                ))}
                <p className="text-xs text-text-muted pt-4 border-t border-gray-100">
                  संपर्क: {GYANMATI_PRASANGIKTA_AUTHOR.authorHi}, {GYANMATI_PRASANGIKTA_AUTHOR.roleHi} | मो.: +91-{GYANMATI_PRASANGIKTA_AUTHOR.phone}
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Pravachans & External References */}
        <section className="bg-surface rounded-3xl p-8 border border-gray-100 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-serif font-bold text-text-main flex items-center gap-2">
              <Sparkles size={20} className="text-primary" />
              {t('Watch Pravachans & Verified Sources', 'मंगल प्रवचन एवं प्रामाणिक स्रोत')}
            </h2>
            <p className="text-sm text-text-muted">
              {t('Listen to Mataji’s verified Pravachan recordings or consult the primary Encyclopedia of Jainism source records.', 'पूज्य माताजी के मंगल प्रवचन सुनें अथवा जैन विश्वकोश पर प्रामाणिक अभिलेख देखें।')}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to={localizedPath('/bhajans')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary-dark"
            >
              <Video size={16} /> {t('Pravachans & Bhajans', 'प्रवचन एवं भजन')}
            </Link>
            <a
              href="https://encyclopediaofjainism.com/ganini-pramukh-shri-gyanmati-mata-ji-main/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-gray-200 text-text-main text-sm font-semibold hover:border-primary"
            >
              {t('Encyclopedia Source', 'जैन विश्वकोश स्रोत')} <ExternalLink size={14} />
            </a>
          </div>
        </section>

      </div>
    </div>
  );
}
