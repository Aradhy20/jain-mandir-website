import React, { useState } from 'react';
import { X, ZoomIn, ZoomOut, RotateCcw, Maximize2, Minimize2, Download, ExternalLink, ShieldCheck } from 'lucide-react';

export default function PdfReaderModal({ book, isOpen, onClose }) {
  const [zoom, setZoom] = useState(100);
  const [isFullscreen, setIsFullscreen] = useState(false);

  if (!isOpen || !book || !book.can_read_online || book.access_mode !== 'authorized_pdf') {
    return null;
  }

  const streamUrl = `/api/library/books/${encodeURIComponent(book.slug)}/pdf`;
  const downloadUrl = `/api/library/books/${encodeURIComponent(book.slug)}/download`;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Online Reader: ${book.english_title}`}
    >
      <div
        className={`bg-[#FFFBF0] text-text-main rounded-2xl border border-secondary/30 shadow-2xl flex flex-col overflow-hidden transition-all duration-300 ${
          isFullscreen ? 'w-full h-full' : 'w-full max-w-6xl h-[90vh]'
        }`}
      >
        {/* Top Toolbar */}
        <div className="bg-primary-dark text-white px-4 py-3 flex flex-wrap items-center justify-between gap-3 border-b border-white/10">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 text-[11px] text-secondary font-semibold uppercase tracking-wider">
              <ShieldCheck size={14} />
              <span>Authorized Publication Reader</span>
            </div>
            <h3 className="text-sm sm:text-base font-serif font-bold text-white truncate">
              {book.hindi_title} {book.english_title ? `— ${book.english_title}` : ''}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(70, z - 15))}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition"
              title="Zoom Out"
              aria-label="Zoom Out"
            >
              <ZoomOut size={16} />
            </button>
            <span className="px-2 text-xs font-mono text-white/90 min-w-[46px] text-center">
              {zoom}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(160, z + 15))}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition"
              title="Zoom In"
              aria-label="Zoom In"
            >
              <ZoomIn size={16} />
            </button>
            <button
              type="button"
              onClick={() => setZoom(100)}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition"
              title="Reset Zoom"
              aria-label="Reset Zoom"
            >
              <RotateCcw size={16} />
            </button>

            <button
              type="button"
              onClick={() => setIsFullscreen((v) => !v)}
              className="hidden sm:inline-flex p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition"
              title="Toggle Fullscreen Size"
              aria-label="Toggle Fullscreen Size"
            >
              {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
            </button>

            <a
              href={streamUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-semibold text-white transition"
            >
              <ExternalLink size={14} />
              <span className="hidden md:inline">Open Tab</span>
            </a>

            {book.can_download && (
              <a
                href={downloadUrl}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-secondary text-primary-dark hover:bg-secondary/90 text-xs font-bold transition"
              >
                <Download size={14} />
                <span>Download PDF</span>
              </a>
            )}

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg bg-white/10 hover:bg-red-500/80 text-white transition"
              title="Close Reader"
              aria-label="Close Reader"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Attribution & Mobile notice */}
        <div className="px-4 py-2 bg-[#f5efe6] border-b border-primary/10 text-xs text-text-muted flex flex-wrap items-center justify-between gap-2">
          <span>
            Rights Holder: <strong className="text-text-main">{book.rights_holder || 'Institutional Archive'}</strong>
            {book.license_type ? ` • ${book.license_type}` : ''}
          </span>
          <span className="text-[11px]">
            Tip: On mobile browsers, use <strong>Open Tab</strong> or <strong>Download PDF</strong> for native pinch-zoom scrolling.
          </span>
        </div>

        {/* Embedded PDF Viewer */}
        <div className="flex-1 overflow-auto bg-neutral-900 p-2 sm:p-4 flex justify-center">
          <div
            style={{ width: `${zoom}%`, minWidth: '100%', maxWidth: zoom > 100 ? `${zoom}%` : '100%' }}
            className="h-full min-h-[65vh] transition-all duration-200"
          >
            <iframe
              src={`${streamUrl}#toolbar=1&navpanes=0`}
              title={`PDF Reader - ${book.english_title}`}
              className="w-full h-full min-h-[65vh] rounded-lg bg-white border border-neutral-700"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
