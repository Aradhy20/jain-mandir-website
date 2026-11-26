import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import {
  ArrowLeft, BookOpen, Download, ExternalLink, ShieldCheck, Globe,
  Info, Copy, Check, FileText, BookMarked, Layers
} from 'lucide-react';
import { useDocumentMeta } from '../utils/seo';
import BookCoverPlaceholder from '../components/Library/BookCoverPlaceholder';
import PdfReaderModal from '../components/Library/PdfReaderModal';

export default function LibraryBookDetail() {
  const { slug } = useParams();
  const [book, setBook] = useState(null);
  const [related, setRelated] = useState([]);
  const [loadedSlug, setLoadedSlug] = useState(null);
  const [error, setError] = useState(null);
  const [readerOpen, setReaderOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const loading = loadedSlug !== slug;

  useEffect(() => {
    let active = true;
    axios
      .get(`/api/library/books/${encodeURIComponent(slug)}`)
      .then((res) => {
        if (!active) return;
        setBook(res.data?.book || null);
        setRelated(res.data?.related || []);
        setError(null);
        setLoadedSlug(slug);
      })
      .catch((err) => {
        if (!active) return;
        console.error('Error loading library book:', err);
        setBook(null);
        setError('This publication record could not be found.');
        setLoadedSlug(slug);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  useDocumentMeta({
    title: book
      ? `${book.english_title} (${book.hindi_title}) — Jain Digital Knowledge Library`
      : 'Publication Record — Jain Digital Knowledge Library',
    description:
      book?.description ||
      'Authentic Jain scripture catalog record authored by Pujya Ganini Pramukh Shri Gyanmati Mataji at Jambudweep Hastinapur.',
    canonicalUrl: `https://jambudweephastinapur.com/jain-library/${slug}`,
    structuredData: book
      ? {
          '@context': 'https://schema.org',
          '@type': 'Book',
          name: book.english_title,
          alternateName: book.hindi_title,
          inLanguage: book.language || 'Hindi',
          bookEdition: book.volume_part || undefined,
          numberOfPages: book.pages_count || undefined,
          author: {
            '@type': 'Person',
            name: book.author || 'Pujya Ganini Pramukh Shri Gyanmati Mataji',
          },
          publisher: {
            '@type': 'Organization',
            name: book.publisher || 'Veer Gyanoday Granthmala / DJICR Hastinapur',
          },
          url: `https://jambudweephastinapur.com/jain-library/${book.slug}`,
        }
      : undefined,
  });

  const handleCopyCitation = () => {
    if (!book) return;
    const text = `${book.hindi_title} (${book.english_title}). Author: ${book.author}. Category: ${book.category}. Source: ${
      book.digital_catalogue_url || book.bibliography_source_url || window.location.href
    }`;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FFFBF0] pt-32 pb-20 px-4">
        <div className="max-w-5xl mx-auto rounded-3xl bg-white p-10 border border-primary/15 animate-pulse h-96" />
      </div>
    );
  }

  if (error || !book) {
    return (
      <div className="min-h-screen bg-[#FFFBF0] pt-32 pb-20 px-4">
        <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-primary/15 p-10 text-center shadow-sm">
          <BookMarked size={36} className="mx-auto text-primary/40 mb-3" />
          <h1 className="text-2xl font-serif font-bold text-text-main mb-2">Publication Not Found</h1>
          <p className="text-sm text-text-muted mb-6">{error || 'This catalog entry is unavailable.'}</p>
          <Link
            to="/jain-library"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary-dark transition"
          >
            <ArrowLeft size={16} />
            <span>Back to Knowledge Library</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFBF0] text-text-main pt-28 pb-20 overflow-x-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-text-muted mb-6">
          <Link to="/" className="hover:text-primary">Home</Link>
          <span>/</span>
          <Link to="/jain-library" className="hover:text-primary font-medium">Jain Digital Knowledge Library</Link>
          <span>/</span>
          <Link
            to={`/jain-library?category=${encodeURIComponent(book.category)}`}
            className="hover:text-primary"
          >
            {book.category}
          </Link>
          <span>/</span>
          <span className="text-text-main font-semibold truncate max-w-xs">{book.english_title}</span>
        </nav>

        {/* Main Book Profile Card */}
        <div className="bg-white rounded-3xl border border-primary/15 shadow-sm p-6 sm:p-10 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Cover */}
            <div className="md:col-span-4 max-w-xs mx-auto md:mx-0 w-full">
              <BookCoverPlaceholder book={book} className="aspect-[3/4] shadow-md" />
            </div>

            {/* Details */}
            <div className="md:col-span-8 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold">
                  {book.category}
                </span>
                {book.bibliography_number && (
                  <span className="px-3 py-1 rounded-full bg-secondary/20 text-primary-dark text-xs font-mono font-bold">
                    Granth Suchi #{book.bibliography_number}
                  </span>
                )}
                <span className="px-3 py-1 rounded-full bg-neutral-100 text-text-muted text-xs font-semibold">
                  {book.language}
                </span>
              </div>

              <div>
                <h1 className="text-2xl sm:text-4xl font-bold text-text-main leading-tight mb-2">
                  {book.hindi_title}
                </h1>
                {book.english_title && book.english_title !== book.hindi_title && (
                  <p className="text-lg sm:text-2xl font-serif text-primary font-semibold">
                    {book.english_title}
                  </p>
                )}
              </div>

              <p className="text-sm sm:text-base text-text-muted leading-relaxed">
                {book.description}
              </p>

              {/* Metadata Table */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-2xl bg-[#FFFBF0] border border-primary/10 text-xs sm:text-sm">
                <div>
                  <span className="text-text-muted block text-[11px] uppercase font-bold tracking-wider">Author</span>
                  <span className="font-semibold text-text-main">{book.author}</span>
                </div>
                <div>
                  <span className="text-text-muted block text-[11px] uppercase font-bold tracking-wider">Publisher</span>
                  <span className="font-semibold text-text-main">{book.publisher || 'Veer Gyanoday Granthmala'}</span>
                </div>
                {book.volume_part && (
                  <div>
                    <span className="text-text-muted block text-[11px] uppercase font-bold tracking-wider">Volume / Part</span>
                    <span className="font-semibold text-text-main">{book.volume_part}</span>
                  </div>
                )}
                {book.pages_count && (
                  <div>
                    <span className="text-text-muted block text-[11px] uppercase font-bold tracking-wider">Page Count</span>
                    <span className="font-semibold text-text-main">{book.pages_count} pages</span>
                  </div>
                )}
                <div>
                  <span className="text-text-muted block text-[11px] uppercase font-bold tracking-wider">Rights Holder</span>
                  <span className="font-semibold text-text-main">{book.rights_holder || 'Institutional Archive'}</span>
                </div>
                <div>
                  <span className="text-text-muted block text-[11px] uppercase font-bold tracking-wider">License / Access Status</span>
                  <span className="font-semibold text-text-main">{book.license_type || 'Metadata Record'}</span>
                </div>
              </div>

              {/* Mode A / B / C Strict Reading & Access Controls */}
              <div className="pt-2 space-y-3">
                {book.access_mode === 'authorized_pdf' && book.can_read_online ? (
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setReaderOpen(true)}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-bold text-sm hover:bg-primary-dark transition shadow"
                    >
                      <BookOpen size={17} />
                      <span>Read Online (Interactive Viewer)</span>
                    </button>
                    {book.can_download && (
                      <a
                        href={`/api/library/books/${encodeURIComponent(book.slug)}/download`}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 text-white font-bold text-sm hover:bg-emerald-700 transition shadow"
                      >
                        <Download size={17} />
                        <span>Download Authorized PDF</span>
                      </a>
                    )}
                  </div>
                ) : book.access_mode === 'external_link_only' && book.digital_catalogue_url ? (
                  <div className="space-y-3">
                    <div className="flex flex-wrap gap-3">
                      <a
                        href={book.digital_catalogue_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-bold text-sm hover:bg-primary-dark transition shadow"
                      >
                        <ExternalLink size={17} />
                        <span>Read on Jainebooks</span>
                      </a>
                      {book.bibliography_source_url && (
                        <a
                          href={book.bibliography_source_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary/10 text-primary font-bold text-sm hover:bg-primary/20 transition"
                        >
                          <Globe size={16} />
                          <span>Official Granth Suchi</span>
                        </a>
                      )}
                    </div>
                    <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5 flex items-start gap-2">
                      <Info size={15} className="shrink-0 mt-0.5" />
                      <span>
                        This edition is hosted on the official Jainebooks portal (sign-in may be requested on Jainebooks). In strict compliance with publishing rights, no third-party PDF copy is mirrored on this server.
                      </span>
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="flex flex-wrap gap-3">
                      {book.bibliography_source_url && (
                        <a
                          href={book.bibliography_source_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-bold text-sm hover:bg-primary-dark transition shadow"
                        >
                          <ExternalLink size={17} />
                          <span>Verify in Official Granth Suchi</span>
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={handleCopyCitation}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary/10 text-primary font-bold text-sm hover:bg-primary/20 transition"
                      >
                        {copied ? <Check size={16} /> : <Copy size={16} />}
                        <span>{copied ? 'Citation Copied' : 'Copy Citation'}</span>
                      </button>
                    </div>
                    <p className="text-xs text-primary bg-primary/5 border border-primary/15 rounded-xl px-4 py-2.5 flex items-start gap-2">
                      <ShieldCheck size={15} className="shrink-0 mt-0.5" />
                      <span>
                        Verified bibliographic catalog entry. A downloadable local PDF is not yet released pending rights-holder upload through the temple library CMS; physical volumes are archived at Veer Gyanoday Granthmala, Jambudweep Hastinapur.
                      </span>
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Related Works */}
        {related.length > 0 && (
          <section>
            <div className="flex items-center gap-2 mb-5">
              <Layers size={18} className="text-primary" />
              <h2 className="text-2xl font-serif font-bold text-text-main">
                Related Works & Companion Volumes
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/jain-library/${rel.slug}`}
                  className="rounded-2xl bg-white border border-primary/15 p-4 hover:border-primary/40 hover:shadow-md transition flex items-start gap-3.5"
                >
                  <FileText size={20} className="text-primary shrink-0 mt-1" />
                  <div className="min-w-0">
                    <p className="font-bold text-sm text-text-main line-clamp-1">{rel.hindi_title}</p>
                    <p className="text-xs font-serif text-text-muted line-clamp-1">{rel.english_title}</p>
                    <p className="text-[11px] text-primary font-medium mt-1">
                      {rel.volume_part || rel.category}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>

      <PdfReaderModal
        book={book}
        isOpen={readerOpen}
        onClose={() => setReaderOpen(false)}
      />
    </div>
  );
}
