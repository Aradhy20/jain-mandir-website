import { useEffect } from 'react';

function upsertMeta(selector, attrName, attrValue, content) {
  let el = document.querySelector(selector);
  let created = false;
  const prevContent = el ? el.getAttribute('content') : null;
  if (!el && content) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
    created = true;
  }
  if (el && content) {
    el.setAttribute('content', content);
  }
  return () => {
    if (!el) return;
    if (created && el.parentNode) {
      el.parentNode.removeChild(el);
    } else if (prevContent !== null) {
      el.setAttribute('content', prevContent);
    }
  };
}

/**
 * Dynamically updates document title, meta description, canonical link,
 * Open Graph / Twitter metadata, and optional JSON-LD structured data for route-level SEO.
 */
export function useDocumentMeta({ title, description, canonicalUrl, ogImage, structuredData }) {
  useEffect(() => {
    const prevTitle = document.title;
    if (title) {
      document.title = title;
    }

    const cleanups = [
      upsertMeta('meta[name="description"]', 'name', 'description', description),
      upsertMeta('meta[property="og:title"]', 'property', 'og:title', title),
      upsertMeta('meta[property="og:description"]', 'property', 'og:description', description),
      upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl),
      upsertMeta('meta[property="og:image"]', 'property', 'og:image', ogImage),
      upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title),
      upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description),
    ];

    let canonical = document.querySelector('link[rel="canonical"]');
    let createdCanonical = false;
    const prevCanonical = canonical ? canonical.getAttribute('href') : null;
    if (!canonical && canonicalUrl) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
      createdCanonical = true;
    }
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
      cleanups.forEach((fn) => fn());
      if (createdCanonical && canonical && canonical.parentNode) {
        canonical.parentNode.removeChild(canonical);
      } else if (canonical && prevCanonical) {
        canonical.setAttribute('href', prevCanonical);
      }
      if (scriptEl && scriptEl.parentNode) scriptEl.parentNode.removeChild(scriptEl);
    };
  }, [title, description, canonicalUrl, ogImage, structuredData]);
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
