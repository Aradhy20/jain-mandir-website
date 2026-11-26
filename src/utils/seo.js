import { useEffect } from 'react';

/**
 * Dynamically updates document title, meta description, canonical link,
 * and optional JSON-LD structured data for route-level SEO.
 */
export function useDocumentMeta({ title, description, canonicalUrl, structuredData }) {
  useEffect(() => {
    const prevTitle = document.title;
    if (title) {
      document.title = title;
    }

    let metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc ? metaDesc.getAttribute('content') : null;
    if (metaDesc && description) {
      metaDesc.setAttribute('content', description);
    }

    let canonical = document.querySelector('link[rel="canonical"]');
    const prevCanonical = canonical ? canonical.getAttribute('href') : null;
    if (canonical && canonicalUrl) {
      canonical.setAttribute('href', canonicalUrl);
    }

    let scriptEl = null;
    if (structuredData) {
      scriptEl = document.createElement('script');
      scriptEl.type = 'application/ld+json';
      scriptEl.id = 'dynamic-route-jsonld';
      scriptEl.textContent = JSON.stringify(structuredData);
      const existing = document.getElementById('dynamic-route-jsonld');
      if (existing) existing.remove();
      document.head.appendChild(scriptEl);
    }

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) metaDesc.setAttribute('content', prevDesc);
      if (canonical && prevCanonical) canonical.setAttribute('href', prevCanonical);
      if (scriptEl && scriptEl.parentNode) scriptEl.parentNode.removeChild(scriptEl);
    };
  }, [title, description, canonicalUrl, structuredData]);
}

/**
 * Generates an accurate Schema.org ItemList of VideoObject entries
 * only for videos that satisfy mandatory VideoObject fields.
 */
export function buildVideoListStructuredData(videos = []) {
  const validEntries = videos
    .filter((v) => v && v.video_id && v.title && v.description)
    .slice(0, 12)
    .map((v, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'VideoObject',
        name: v.title,
        description: v.description,
        thumbnailUrl: v.thumbnail_url || `https://img.youtube.com/vi/${v.video_id}/hqdefault.jpg`,
        embedUrl: `https://www.youtube-nocookie.com/embed/${v.video_id}?rel=0&modestbranding=1`,
        contentUrl: `https://www.youtube.com/watch?v=${v.video_id}`,
        uploadDate: v.published_at || '2026-01-01T00:00:00Z',
        publisher: {
          '@type': 'Organization',
          name: v.attribution || 'Shri Digambar Jain Atishaya Kshetra, Jambudweep',
        },
      },
    }));

  if (validEntries.length === 0) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Devotional Videos, Bhajans & Pravachans — Jambudweep Hastinapur',
    itemListElement: validEntries,
  };
}
