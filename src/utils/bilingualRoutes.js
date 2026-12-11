export const BILINGUAL_ROUTE_PAIRS = [
  { root: '/', en: '/en/', hi: '/hi/' },
  { root: '/about', en: '/en/about-jambudweep', hi: '/hi/jambudweep-parichay' },
  { root: '/history', en: '/en/history-of-hastinapur', hi: '/hi/hastinapur-ka-itihas' },
  { root: '/gyanmati-mataji', en: '/en/gyanmati-mataji', hi: '/hi/gyanmati-mataji' },
  { root: '/leaders', en: '/en/leaders', hi: '/hi/adhyatmik-margdarshak' },
  { root: '/jambudweep', en: '/en/jambudweep', hi: '/hi/jambudweep' },
  { root: '/virtual-tour', en: '/en/virtual-tour', hi: '/hi/virtual-darshan' },
  { root: '/pilgrim-guide', en: '/en/plan-your-visit', hi: '/hi/hastinapur-yatra' },
  { root: '/learn', en: '/en/learn-jainism', hi: '/hi/jain-dharma-seekhen' },
  { root: '/jain-library', en: '/en/jain-library', hi: '/hi/jain-granth-sangrah' },
  { root: '/bhajans', en: '/en/bhajans', hi: '/hi/bhajans' },
  { root: '/events', en: '/en/events', hi: '/hi/dharmik-karyakram' },
  { root: '/gallery', en: '/en/gallery', hi: '/hi/gallery' },
  { root: '/sister-sites', en: '/en/sister-sites', hi: '/hi/sahayogi-tirth' },
  { root: '/contact', en: '/en/contact', hi: '/hi/sampark' },
  { root: '/donations', en: '/en/donations', hi: '/hi/seva-daan' },
  { root: '/news', en: '/en/news', hi: '/hi/samachar' },
  { root: '/privacy-policy', en: '/en/privacy-policy', hi: '/hi/privacy-policy' },
  { root: '/terms', en: '/en/terms', hi: '/hi/terms' },
];

export function getLangFromPath(pathname = '/') {
  if (pathname === '/hi' || pathname.startsWith('/hi/')) return 'hi';
  return 'en';
}

export function getLocalizedPath(pathname = '/', targetLang = 'en') {
  const str = String(pathname || '/');
  const qIndex = str.search(/[?#]/);
  const rawPath = qIndex >= 0 ? str.slice(0, qIndex) : str;
  const suffix = qIndex >= 0 ? str.slice(qIndex) : '';
  const clean = rawPath === '/' ? '/' : rawPath.replace(/\/+$/, '');

  // Dynamic prefixes
  const heritageMatch = clean.match(/^\/(?:en\/heritage|hi\/jain-virasat|heritage|temples)\/([^/]+)$/);
  if (heritageMatch) {
    const slug = heritageMatch[1];
    return (targetLang === 'hi' ? `/hi/jain-virasat/${slug}` : `/en/heritage/${slug}`) + suffix;
  }

  const learnMatch = clean.match(/^\/(?:en\/learn-jainism|hi\/jain-dharma-seekhen|learn)\/([^/]+)$/);
  if (learnMatch) {
    const slug = learnMatch[1];
    return (targetLang === 'hi' ? `/hi/jain-dharma-seekhen/${slug}` : `/en/learn-jainism/${slug}`) + suffix;
  }

  const libMatch = clean.match(/^\/(?:en\/jain-library|hi\/jain-granth-sangrah|jain-library)\/([^/]+)$/);
  if (libMatch) {
    const slug = libMatch[1];
    return (targetLang === 'hi' ? `/hi/jain-granth-sangrah/${slug}` : `/en/jain-library/${slug}`) + suffix;
  }

  const match = BILINGUAL_ROUTE_PAIRS.find((pair) => {
    const enClean = pair.en === '/en/' ? '/en' : pair.en;
    const hiClean = pair.hi === '/hi/' ? '/hi' : pair.hi;
    return clean === pair.root || clean === enClean || clean === hiClean;
  });

  if (match) {
    return (targetLang === 'hi' ? match.hi : match.en) + suffix;
  }

  return (targetLang === 'hi' ? '/hi/' : '/en/') + suffix;
}
