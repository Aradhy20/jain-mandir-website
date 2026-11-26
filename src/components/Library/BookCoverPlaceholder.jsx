import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';

export default function BookCoverPlaceholder({ book, className = 'aspect-[3/4]' }) {
  const [imgError, setImgError] = useState(false);

  const hasValidCover =
    Boolean(book?.cover_image_url) &&
    !book?.is_cover_placeholder &&
    !imgError;

  if (hasValidCover) {
    return (
      <div className={`relative overflow-hidden rounded-2xl bg-[#f5efe6] border border-primary/15 ${className}`}>
        <img
          src={book.cover_image_url}
          alt={book.english_title || book.hindi_title}
          loading="lazy"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded-md bg-black/70 text-[10px] text-white font-medium tracking-wide">
          {book.access_mode === 'external_link_only' ? 'Jainebooks Cover' : 'Archival Cover'}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#5C323E] via-[#7E4555] to-[#4A2530] text-white p-5 flex flex-col justify-between border border-secondary/30 shadow-inner ${className}`}
    >
      {/* Decorative border inner frame */}
      <div className="absolute inset-2.5 border border-secondary/25 rounded-xl pointer-events-none" />

      <div className="relative z-10 flex items-center justify-between gap-2 text-[10px] uppercase tracking-wider text-secondary/90 font-semibold">
        <span className="truncate">{book?.category || 'Jain Literature'}</span>
        {book?.bibliography_number ? (
          <span className="shrink-0 px-1.5 py-0.5 rounded bg-white/10 text-white">
            #{book.bibliography_number}
          </span>
        ) : (
          <BookOpen size={14} className="shrink-0 text-secondary" />
        )}
      </div>

      <div className="relative z-10 my-auto py-3 text-center">
        <p className="text-base sm:text-lg font-bold text-[#FFFBF0] leading-snug line-clamp-3 mb-2">
          {book?.hindi_title || book?.english_title}
        </p>
        {book?.english_title && book?.hindi_title !== book?.english_title && (
          <p className="text-xs font-serif text-secondary/90 line-clamp-2 leading-relaxed">
            {book.english_title}
          </p>
        )}
      </div>

      <div className="relative z-10 pt-2 border-t border-white/15 text-center">
        <p className="text-[10px] text-white/80 font-medium truncate">
          {book?.author || 'Pujya Gyanmati Mataji'}
        </p>
        <p className="text-[9px] text-secondary/75 uppercase tracking-wider mt-0.5">
          Metadata Record • No Cover Scan
        </p>
      </div>
    </div>
  );
}
