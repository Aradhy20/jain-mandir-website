import React from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  BookOpen,
  Landmark,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
  ArrowRight,
  Info,
} from 'lucide-react';

const COSMOLOGY_ELEMENTS = [
  {
    term_hi: 'त्रिलोक (Trilok)',
    desc: 'The threefold Jain universe: Urdhva Loka (celestial abodes), Madhya Loka (middle world of humans and islands), and Adho Loka (lower realms).',
  },
  {
    term_hi: 'मध्यलोक एवं अढ़ाईद्वीप (Madhyaloka & Adhaidweep)',
    desc: 'The central horizontal plane of concentric continents and oceans; human beings inhabit Adhaidweep (2.5 islands: Jambudvipa, Dhatakikhanda, and half of Pushkaravara).',
  },
  {
    term_hi: 'जम्बूद्वीप एवं सुमेरु पर्वत (Jambudvipa & Mount Sumeru)',
    desc: 'Jambudvipa is the central circular island-continent (100,000 yojanas in classical texts) with Mount Sumeru standing at its exact axis.',
  },
  {
    term_hi: 'छह कुलाचल पर्वत व क्षेत्र (Six Mountain Ranges & Regions)',
    desc: 'Six east-west mountain ranges (Himavan, Mahahimavan, Nishadh, Neel, Rukmi, Shikhari) divide Jambudvipa into seven regions (Kshetras), including Bharat Kshetra in the south.',
  },
  {
    term_hi: 'नदियाँ एवं लवण समुद्र (Rivers & Lavana Ocean)',
    desc: 'Major sacred rivers (such as Ganga and Sindhu in Bharat Kshetra) flow from lotus lakes atop the mountain ranges, while Lavana Samudra surrounds Jambudvipa.',
  },
  {
    term_hi: 'तेरहद्वीप (Terahdweep Representation)',
    desc: 'The first thirteen concentric island-continents of Madhyaloka, depicted in the Terahdweep Jinalaya with shrines honoring eternal Tirthankara images.',
  },
];

const ARCHITECTURAL_GUIDE = [
  {
    name_hi: 'जम्बूद्वीप मुख्य रचना',
    name_en: 'Jambudweep Circular Model',
    image: '/use-assets/16.jpg',
    scripture: 'Tiloyapannatti & Triloksar (Karananuyoga)',
    history: 'Conceived after Mataji’s 1965 meditation account; land acquired in 1974 and dedicated in 1985.',
    significance: 'A 250-foot diameter architectural representation of the central island-continent of Madhyaloka.',
    experience: 'Walk around the circular perimeter, observe the six mountain bands and rivers, or take a Nauka Vihar parikrama in the surrounding Lavana Samudra.',
  },
  {
    name_hi: 'सुमेरु पर्वत',
    name_en: 'Sumeru Parvat (101 ft)',
    image: '/use-assets/18.jpg',
    scripture: 'Tiloyapannatti (Mount Meru Axis)',
    history: 'Completed in April 1979 as the towering focal point of the Jambudweep model.',
    significance: 'Symbolizes Mount Meru at the center of Jambudvipa, featuring tiered shrines (Jinalayas) along its levels.',
    experience: 'Devotees ascend the internal steps for darshan at each level and panoramic views across the complex.',
  },
  {
    name_hi: 'कमल मंदिर',
    name_en: 'Kamal Mandir (Lotus Temple)',
    image: '/use-assets/lotus_temple_wiki.jpeg',
    scripture: 'Bhagwan Mahavir Tradition',
    history: 'Originated from the 1975 Mahavir temple and developed into the lotus-petal shrine (1990 in institutional literature; 1998 in some campus summaries).',
    significance: 'Houses a 10.25-foot Khadgasan idol of Bhagwan Mahavir surrounded by serene lotus-pond waters.',
    experience: 'Quiet reflection and evening Aarti beside the tranquil water body.',
  },
  {
    name_hi: 'तेरहद्वीप जिनालय',
    name_en: 'Terahdweep Jinalaya',
    image: '/use-assets/1.jpg',
    scripture: 'Jain Cosmology (13 Islands)',
    history: 'Inaugurated during the 2007 Panchkalyanak Pratishtha and historic Chaturmas.',
    significance: 'Architectural miniature representation of the thirteen concentric islands of Madhyaloka with 458 shrines.',
    experience: 'Structured parikrama showcasing intricate marble craftsmanship and scriptural geography.',
  },
  {
    name_hi: 'तीन लोक रचना',
    name_en: 'Teen Lok Rachna',
    image: '/jambudweep/page_11.png',
    scripture: 'Triloksar by Acharya Nemichandra',
    history: 'Built to help pilgrims visualize the vertical Jain cosmos alongside the horizontal Jambudweep model.',
    significance: 'Illustrates the lower, middle, and upper realms culminating in Siddhashila at the apex.',
    experience: 'Guided vertical ascent illustrating the soul’s journey toward liberation (Moksha).',
  },
  {
    name_hi: 'ध्यान मंदिर एवं णमोकार महामंत्र बैंक',
    name_en: 'Dhyan Mandir & Namokar Bank',
    image: '/use-assets/12.jpg',
    scripture: 'Namokar Mahamantra Tradition',
    history: 'Dhyan Mandir (grass-covered meditation dome) and Namokar Bank (established 1995).',
    significance: 'Dedicated to silent contemplation and preserving millions of handwritten Namokar Mantras.',
    experience: 'Peaceful meditation inside the dome and submitting handwritten mantra booklets.',
  },
];

const VISITOR_FAQS = [
  {
    q: 'Is the Jambudweep model a map of Earth?',
    a: 'No. Jambudweep at Hastinapur is a physical architectural representation of traditional Jain scriptural cosmology (Madhyaloka from Tiloyapannatti and Triloksar), not modern terrestrial geography.',
  },
  {
    q: 'Why is Hastinapur sacred in Jainism?',
    a: 'Hastinapur is the birthplace (Garbha, Janma, Tapa, and Gyan Kalyanaks) of three Tirthankaras—Bhagwan Shantinath (16th), Kunthunath (17th), and Aranath (18th)—and the site where King Shreyans offered the first Ahar (sugarcane juice) to Bhagwan Rishabhdev on Akshaya Tritiya.',
  },
  {
    q: 'What are the daily Darshan timings and Bhojnalaya facilities?',
    a: 'Morning Darshan is 05:30 AM – 12:00 PM and Evening Darshan is 02:00 PM – 06:00 PM. Satvik Jain Bhojnalaya and pilgrim guest houses operate on campus; please confirm room availability in advance with the Ashram office at +91-9520554138, +91-9520554164, +91-9520554171, +91-9520554172.',
  },
];

export default function JambudweepEducationGuide() {
  return (
    <div className="bg-white border-t border-gray-100">
      {/* 1. Introduction & Cosmological Distinction */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-4xl space-y-4">
          <span className="text-primary font-bold tracking-[0.25em] uppercase text-xs block">
            जम्बूद्वीप परिचय • Educational Introduction
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-text-main leading-tight">
            What is Jambudweep? Understanding Jain Cosmology at Hastinapur
          </h2>
          <p className="text-text-muted text-base md:text-lg leading-relaxed">
            In Jain tradition, <strong>Jambudvipa (जम्बूद्वीप)</strong> is the central circular island-continent of <em>Madhyaloka</em> (the middle world), named after the sacred Jambu tree situated north of Mount Sumeru. Described in mathematical detail in classical <em>Karananuyoga</em> texts such as Acharya Yativrishabha’s <em>Tiloyapannatti</em> and Acharya Nemichandra’s <em>Triloksar</em>, it forms the cosmic stage for human life and spiritual liberation.
          </p>
          <div className="p-5 rounded-2xl bg-amber-50/80 border border-amber-200 flex items-start gap-3 text-sm text-amber-950">
            <Info size={18} className="text-amber-700 shrink-0 mt-0.5" />
            <div>
              <strong>Important Educational Distinction:</strong> The Hastinapur Jambudweep complex is a devotional and educational architectural model of <em>traditional Jain scriptural cosmology</em> (analogous to classical <em>Jambudvipa Pata</em> manuscript charts preserved in institutions such as the National Museum, New Delhi). It should not be confused with modern empirical terrestrial geography.
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-background border border-primary/15 space-y-3">
            <h3 className="text-xl font-serif font-bold text-primary-dark">
              जम्बूद्वीप एवं हस्तिनापुर तीर्थ — हिंदी परिचय
            </h3>
            <p className="text-sm md:text-base text-text-muted leading-relaxed">
              जैन आगम ग्रंथों (जैसे <em>तिलोयपण्णत्ति</em> और <em>त्रिलोकसार</em>) के अनुसार मध्यलोक के असंख्य द्वीप-समुद्रों के मध्य में <strong>जम्बूद्वीप</strong> स्थित है, जिसके केंद्र में <strong>सुमेरु पर्वत</strong> विराजमान है। हस्तिनापुर में निर्मित जम्बूद्वीप की यह भव्य रचना इसी शास्त्रीय जैन भूगोल (करणानुयोग) का प्रत्यक्ष स्थापत्य रूप है — यह आधुनिक पृथ्वी के मानचित्र से भिन्न एक धार्मिक एवं शैक्षणिक मॉडल है।
            </p>
            <p className="text-sm md:text-base text-text-muted leading-relaxed">
              हस्तिनापुर तीन तीर्थंकरों — <strong>भगवान शांतिनाथ (१६वें), भगवान कुंथुनाथ (१७वें) और भगवान अरनाथ (१८वें)</strong> — की जन्म एवं कल्याणक भूमि है, तथा यहीं राजा श्रेयांस ने प्रथम तीर्थंकर <strong>भगवान ऋषभदेव</strong> को इक्षु-रस का प्रथम आहार दान देकर अक्षय तृतीया की पावन परंपरा स्थापित की थी।
            </p>
          </div>
        </div>

        {/* 2. Jain Cosmological Structure */}
        <div className="space-y-6 pt-4">
          <div className="flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-widest">
            <Compass size={15} />
            <span>जैन ब्रह्माण्ड संरचना • Cosmological Structure</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COSMOLOGY_ELEMENTS.map((el) => (
              <div key={el.term_hi} className="p-6 rounded-2xl bg-background border border-gray-100 space-y-2">
                <h3 className="font-serif font-bold text-lg text-text-main">{el.term_hi}</h3>
                <p className="text-sm text-text-muted leading-relaxed">{el.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Importance of Hastinapur */}
        <div className="bg-primary-dark text-white rounded-3xl p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <span className="text-secondary text-xs font-bold uppercase tracking-widest block">
              हस्तिनापुर तीर्थ की महिमा • Sacred Heritage
            </span>
            <h2 className="text-2xl md:text-4xl font-serif font-bold">
              Why Hastinapur is Revered Across Jain History
            </h2>
            <p className="text-white/85 text-sm md:text-base leading-relaxed">
              Hastinapur is one of Jainism’s foremost <em>Atishaya Kshetras</em>. It is the sacred birthplace and Kalyanak bhumi of three Tirthankaras: <strong>Bhagwan Shantinath (16th)</strong>, <strong>Bhagwan Kunthunath (17th)</strong>, and <strong>Bhagwan Aranath (18th)</strong>. It is also celebrated as the land where <strong>King Shreyans</strong> offered the first <em>Ahar</em> (sugarcane juice) to the first Tirthankara, <strong>Bhagwan Rishabhdev</strong>, establishing the sacred tradition of <em>Akshaya Tritiya</em>.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col gap-3">
            <Link
              to="/leaders/gyanmati-mataji"
              className="inline-flex items-center justify-between px-5 py-3 rounded-2xl bg-secondary text-primary-dark font-bold text-sm hover:bg-white transition-colors"
            >
              <span>Mataji’s Biography &amp; Vision</span>
              <ArrowRight size={16} />
            </Link>
            <Link
              to="/virtual-tour"
              className="inline-flex items-center justify-between px-5 py-3 rounded-2xl bg-white/10 border border-white/20 text-white font-semibold text-sm hover:bg-white/20 transition-colors"
            >
              <span>Explore Virtual Tour</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Detailed Architectural Guide */}
      <section className="py-20 bg-background border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-3">
            <span className="text-primary font-bold tracking-[0.25em] uppercase text-xs block">
              प्रमुख मंदिर एवं वास्तुकला • Detailed Architectural Guide
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-text-main">
              Sacred Landmarks of the Jambudweep Complex
            </h2>
            <p className="text-text-muted text-sm md:text-base">
              Each structure translates scriptural cosmology into an accessible pilgrimage experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ARCHITECTURAL_GUIDE.map((item) => (
              <div key={item.name_en} className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm flex flex-col">
                <div className="h-56 overflow-hidden">
                  <img
                    src={item.image}
                    alt={`${item.name_en} (${item.name_hi})`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 md:p-8 space-y-3 flex-grow flex flex-col">
                  <div>
                    <span className="text-xs font-bold text-primary">{item.name_hi}</span>
                    <h3 className="text-xl font-serif font-bold text-text-main">{item.name_en}</h3>
                  </div>
                  <p className="text-xs text-secondary font-semibold">Scriptural Reference: {item.scripture}</p>
                  <p className="text-sm text-text-muted leading-relaxed">
                    <strong>Background:</strong> {item.history}
                  </p>
                  <p className="text-sm text-text-muted leading-relaxed">
                    <strong>Significance:</strong> {item.significance}
                  </p>
                  <p className="text-sm text-text-muted leading-relaxed flex-grow">
                    <strong>Visitor Experience:</strong> {item.experience}
                  </p>
                  <Link
                    to="/virtual-tour"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline pt-2"
                  >
                    <Landmark size={14} /> View in Interactive Virtual Tour →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Institutional Activities & Practical Visitor Information */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Institutional Activities */}
          <div className="bg-background rounded-3xl p-8 border border-gray-100 space-y-4">
            <div className="inline-flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-widest">
              <BookOpen size={15} />
              <span>संस्थान की गतिविधियाँ • Institutional Activities</span>
            </div>
            <h3 className="text-2xl font-serif font-bold text-text-main">
              Active Religious, Research &amp; Welfare Services
            </h3>
            <ul className="space-y-2.5 text-sm text-text-muted list-disc pl-5">
              <li><strong>Daily Worship:</strong> Morning Abhishek, Pujan, and evening Aarti across all campus Jinalayas.</li>
              <li><strong>Cosmology Research &amp; Publishing:</strong> Digambar Jain Trilok Shodh Sansthan and Veer Gyanoday Granthmala publish Agam commentaries, Vidhans, and research monographs.</li>
              <li><strong>Library &amp; Archives:</strong> Jambudweep Pustakalaya preserves manuscripts and classical texts; browse 352 Granth Suchi entries in our <Link to="/jain-library" className="text-primary font-semibold hover:underline">Digital Library</Link>.</li>
              <li><strong>Social Welfare:</strong> Charitable medical camps and educational outreach via Shri Rishabhdev Janseva Sansthan.</li>
            </ul>
          </div>

          {/* Visitor Information */}
          <div className="bg-background rounded-3xl p-8 border border-gray-100 space-y-4">
            <div className="inline-flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-widest">
              <MapPin size={15} />
              <span>यात्री मार्गदर्शन • Visitor Information</span>
            </div>
            <h3 className="text-2xl font-serif font-bold text-text-main">
              Plan Your Pilgrimage to Hastinapur
            </h3>
            <div className="space-y-3 text-sm text-text-muted">
              <p className="flex items-start gap-2.5">
                <Clock size={16} className="text-primary shrink-0 mt-0.5" />
                <span>
                  <strong>Darshan Timings:</strong> Morning 05:30 AM – 12:00 PM | Evening 02:00 PM – 06:00 PM
                  <span className="block text-xs text-amber-800 mt-0.5">
                    * Note: Some third-party directories list 6:00 AM – 8:00 PM; seasonal festival hours are subject to Ashram Trustee confirmation.
                  </span>
                </span>
              </p>
              <p className="flex items-start gap-2.5">
                <MapPin size={16} className="text-primary shrink-0 mt-0.5" />
                <span><strong>Address:</strong> Jain Temple Road, Hastinapur, Dist. Meerut, UP – 250404.</span>
              </p>
              <div className="rounded-xl bg-white border border-gray-100 p-4 space-y-1.5 text-xs">
                <p className="font-bold text-text-main uppercase tracking-wider mb-1">यात्रा एवं पहुँच मार्ग • How to Reach</p>
                <p><strong>From Meerut (मेरठ से):</strong> ~38–42 km via Mawana Road (buses &amp; taxis available).</p>
                <p><strong>By Rail (रेल मार्ग):</strong> Meerut City Jn (MTC) / Meerut Cantt (~38–45 km).</p>
                <p><strong>From Delhi / Airport (दिल्ली से):</strong> ~110–135 km by road via NH-58 (Meerut–Mawana); IGI Airport New Delhi (~135–140 km).</p>
              </div>
              <p className="flex items-start gap-2.5">
                <ShieldCheck size={16} className="text-primary shrink-0 mt-0.5" />
                <span><strong>Guidelines:</strong> Modest attire, footwear removal before temple precincts, no leather items inside shrines, and silence in Dhyan Mandir.</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Phone size={16} className="text-primary shrink-0 mt-0.5" />
                <span><strong>Accommodation &amp; Bhojnalaya:</strong> Confirm guest house rooms and group meals with the Ashram Office at <a href="tel:+919520554138" className="text-primary font-semibold hover:underline">+91-9520554138</a>, <a href="tel:+919520554164" className="text-primary font-semibold hover:underline">+91-9520554164</a>, <a href="tel:+919520554171" className="text-primary font-semibold hover:underline">+91-9520554171</a>, <a href="tel:+919520554172" className="text-primary font-semibold hover:underline">+91-9520554172</a>.</span>
              </p>
            </div>
          </div>
        </div>

        {/* Visitor FAQs */}
        <div className="space-y-4">
          <h3 className="text-2xl font-serif font-bold text-text-main">Frequently Asked Questions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VISITOR_FAQS.map((faq) => (
              <div key={faq.q} className="p-6 rounded-2xl bg-background border border-gray-100 space-y-2">
                <h4 className="font-bold text-text-main text-sm">{faq.q}</h4>
                <p className="text-xs text-text-muted leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
