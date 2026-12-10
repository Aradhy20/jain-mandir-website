import React, { useState, useRef } from 'react';
import { Sparkles, CheckCircle2, HelpCircle, RotateCcw, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { useRevealOnScroll } from '../../utils/motion';

const QUIZ_QUESTIONS = [
  {
    q_en: 'Which sacred mountain stands 101 feet tall at the exact center of Jambudweep?',
    q_hi: 'जम्बूद्वीप के ठीक केंद्र में 101 फुट ऊंचा कौन-सा पावन पर्वत स्थित है?',
    options_en: ['Mount Kailash', 'Mount Sumeru (Sumeru Parvat)', 'Mount Girnar', 'Sammed Shikhar'],
    options_hi: ['कैलाश पर्वत', 'सुमेरु पर्वत', 'गिरनार पर्वत', 'सम्मेद शिखर'],
    answerIndex: 1,
    fact_en: 'Mount Sumeru (101 ft) is the golden central axis of Jambudvipa according to Tiloyapannatti.',
    fact_hi: 'तिलोयपण्णत्ति के अनुसार 101 फुट ऊंचा सुमेरु पर्वत जम्बूद्वीप की केंद्रीय धुरी है।',
  },
  {
    q_en: 'How many Tirthankaras were born in sacred Hastinapur?',
    q_hi: 'पावन हस्तिनापुर नगरी में कितने तीर्थंकर भगवंतों का जन्म हुआ था?',
    options_en: ['One (Bhagwan Mahavir)', 'Two', 'Three (Shantinath, Kunthunath, Aranath)', 'Five'],
    options_hi: ['एक (भगवान महावीर)', 'दो', 'तीन (शांतिनाथ, कुंथुनाथ, अरनाथ)', 'पाँच'],
    answerIndex: 2,
    fact_en: 'Hastinapur is the sacred Janmabhoomi of the 16th, 17th, and 18th Tirthankaras — Shantinath, Kunthunath, and Aranath.',
    fact_hi: 'हस्तिनापुर 16वें, 17वें और 18वें तीर्थंकर — भगवान शांतिनाथ, कुंथुनाथ एवं अरनाथ की जन्मभूमि है।',
  },
  {
    q_en: 'Why is Akshaya Tritiya deeply connected to Hastinapur?',
    q_hi: 'अक्षय तृतीया का पर्व हस्तिनापुर से विशेष रूप से क्यों जुड़ा है?',
    options_en: [
      'Raja Shreyans offered sugarcane juice (Ikshuras) to Bhagwan Rishabhdev here',
      'Sumeru Parvat was built on this day',
      'Gautam Ganadhar attained Nirvana here',
      'None of the above',
    ],
    options_hi: [
      'राजा श्रेयांस ने यहाँ भगवान ऋषभदेव को प्रथम इक्षुरस आहार दान दिया था',
      'इस दिन सुमेरु पर्वत का निर्माण हुआ था',
      'गौतम गणधर को यहाँ मोक्ष प्राप्त हुआ था',
      'इनमें से कोई नहीं',
    ],
    answerIndex: 0,
    fact_en: 'After one year of silent penance, Bhagwan Rishabhdev accepted his first Aahar (sugarcane juice) from Raja Shreyans in Hastinapur.',
    fact_hi: 'एक वर्ष के मौन तप के पश्चात भगवान ऋषभदेव ने हस्तिनापुर में राजा श्रेयांस से प्रथम आहार ग्रहण किया।',
  },
  {
    q_en: 'Which ocean surrounds the circular continent of Jambudweep in Jain cosmology?',
    q_hi: 'जैन भूगोल में गोलाकार जम्बूद्वीप को कौन-सा समुद्र चारों ओर से घेरता है?',
    options_en: ['Kshirodadhi', 'Lavana Samudra', 'Swayambhuramana', 'Kalodadhi'],
    options_hi: ['क्षीरोदधि', 'लवण समुद्र', 'स्वयंभूरमण', 'कालोदधि'],
    answerIndex: 1,
    fact_en: 'Lavana Samudra encircles Jambudvipa — represented at Hastinapur by the circular Nauka Vihar canal.',
    fact_hi: 'लवण समुद्र जम्बूद्वीप को घेरता है — हस्तिनापुर में नौका विहार सरोवर इसी का प्रतीक है।',
  },
];

export default function CuriosityQuiz() {
  const { t, lang } = useLanguage();
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const boxRef = useRef(null);

  useRevealOnScroll(boxRef, { y: 20, duration: 0.75 });

  const current = QUIZ_QUESTIONS[step];

  const handleSelect = (idx) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === current.answerIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (step + 1 < QUIZ_QUESTIONS.length) {
      setStep((s) => s + 1);
      setSelected(null);
    } else {
      setFinished(true);
    }
  };

  const handleReset = () => {
    setStep(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <section
      ref={boxRef}
      className="py-16 sm:py-20 bg-gradient-to-b from-[#FAF7F2] to-[#F3ECE0] border-y border-[#C9973E]/25"
      aria-label="Jambudweep Curiosity Quiz"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-3">
            <Sparkles size={14} className="text-secondary" />
            <span>{t('Test Your Knowledge', 'ज्ञान प्रश्नोत्तरी')}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-text-main mb-2">
            {t('Discover Hastinapur — Quick Cosmology Quiz', 'हस्तिनापुर व जम्बूद्वीप को जानें — रोचक प्रश्नोत्तरी')}
          </h2>
          <p className="text-sm sm:text-base text-text-muted">
            {t(
              'Explore 4 fascinating questions about Jambudweep and ancient Jain heritage.',
              'जम्बूद्वीप और प्राचीन जैन विरासत से जुड़े 4 रोचक प्रश्नों के उत्तर दें।'
            )}
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-[#C9973E]/30 shadow-lg p-6 sm:p-8">
          {!finished ? (
            <>
              <div className="flex items-center justify-between text-xs font-bold text-text-muted mb-4">
                <span>
                  {t('Question', 'प्रश्न')} {step + 1} / {QUIZ_QUESTIONS.length}
                </span>
                <span className="text-primary">
                  {t('Score', 'अंक')}: {score}
                </span>
              </div>

              <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden mb-6">
                <div
                  className="h-full bg-primary transition-all duration-500"
                  style={{ width: `${((step + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                />
              </div>

              <h3 className="font-serif text-xl sm:text-2xl font-bold text-text-main mb-5 flex items-start gap-2.5">
                <HelpCircle size={22} className="text-primary shrink-0 mt-1" />
                <span>{lang === 'hi' ? current.q_hi : current.q_en}</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                {(lang === 'hi' ? current.options_hi : current.options_en).map((opt, idx) => {
                  const isAnswered = selected !== null;
                  const isCorrect = idx === current.answerIndex;
                  const isChosen = idx === selected;

                  let btnClass = 'bg-[#FAF7F2] border-border hover:border-primary text-text-main';
                  if (isAnswered) {
                    if (isCorrect) btnClass = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                    else if (isChosen) btnClass = 'bg-rose-50 border-rose-400 text-rose-900';
                    else btnClass = 'bg-gray-50 border-gray-200 text-gray-400';
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSelect(idx)}
                      disabled={isAnswered}
                      className={`text-left p-4 rounded-2xl border text-sm transition ${btnClass}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {selected !== null && (
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-2.5 text-sm text-amber-950">
                    <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                    <p>{lang === 'hi' ? current.fact_hi : current.fact_en}</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-primary text-white text-xs sm:text-sm font-bold hover:bg-primary-dark transition shrink-0"
                  >
                    <span>{step + 1 < QUIZ_QUESTIONS.length ? t('Next', 'अगला') : t('Finish', 'परिणाम देखें')}</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-4 space-y-4">
              <p className="text-xs font-bold uppercase tracking-widest text-[#855B0A]">
                {t('Quiz Completed', 'प्रश्नोत्तरी पूर्ण')}
              </p>
              <h3 className="font-serif text-3xl font-bold text-text-main">
                {t(`You scored ${score} out of ${QUIZ_QUESTIONS.length}!`, `आपने ${QUIZ_QUESTIONS.length} में से ${score} सही उत्तर दिए!`)}
              </h3>
              <p className="text-sm text-text-muted max-w-lg mx-auto">
                {t(
                  'Continue your journey through Jain cosmology in the Learning Centre or take the 360° Virtual Tour.',
                  'जैन ज्ञान केंद्र या 360° वर्चुअल दर्शन के माध्यम से अपनी आध्यात्मिक यात्रा जारी रखें।'
                )}
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-primary/30 text-primary text-sm font-bold hover:bg-primary/5 transition"
                >
                  <RotateCcw size={15} />
                  <span>{t('Play Again', 'पुनः खेलें')}</span>
                </button>
                <Link
                  to="/learn"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-bold hover:bg-primary-dark transition"
                >
                  <span>{t('Explore Learning Centre', 'जैन ज्ञान केंद्र देखें')}</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
