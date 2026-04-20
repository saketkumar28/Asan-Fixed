import React, { useState, useEffect, useRef } from 'react';
import { Download, X, FileText } from 'lucide-react';

const BROCHURE_FILE = '/ASAN-Innovators-Brochure.pdf';

const BrochurePopup = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Show after 10 seconds — less intrusive than 3 seconds
    const timer = setTimeout(() => setIsVisible(true), 10000);
    return () => clearTimeout(timer);
  }, []);

  // Focus close button when popup opens
  useEffect(() => {
    if (isVisible) {
      closeButtonRef.current?.focus();
    }
  }, [isVisible]);

  // Trap focus inside dialog and handle Escape key
  useEffect(() => {
    if (!isVisible) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsVisible(false);
        return;
      }
      if (e.key !== 'Tab') return;

      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === first) { e.preventDefault(); last.focus(); }
      } else {
        if (document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isVisible]);

  const handleDownload = () => {
    setIsDownloading(true);
    const link = document.createElement('a');
    link.href = BROCHURE_FILE;
    link.download = 'ASAN-Innovators-Brochure.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => {
      setIsDownloading(false);
      setIsVisible(false);
    }, 800);
  };

  if (!isVisible) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-start justify-center pt-20 px-4"
      onClick={(e) => { if (e.target === e.currentTarget) setIsVisible(false); }}
      aria-modal="true"
      role="dialog"
      aria-labelledby="brochure-dialog-title"
      aria-describedby="brochure-dialog-desc"
    >
      <div
        ref={dialogRef}
        className="relative bg-white rounded-2xl shadow-2xl p-6 sm:p-8 max-w-md w-full"
      >
        <button
          ref={closeButtonRef}
          onClick={() => setIsVisible(false)}
          aria-label="Close brochure popup"
          className="absolute top-4 right-4 w-8 h-8 bg-slate-100 hover:bg-slate-200 rounded-full flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400"
        >
          <X className="w-4 h-4 text-slate-600" aria-hidden="true" />
        </button>

        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <FileText className="w-8 h-8 text-white" aria-hidden="true" />
          </div>

          <h3 id="brochure-dialog-title" className="text-2xl font-bold text-slate-900 mb-2">
            Download Our Brochure
          </h3>

          <p id="brochure-dialog-desc" className="text-slate-600 mb-6 leading-relaxed">
            See our full service portfolio, approach, and contact details in a single PDF.
          </p>

          <div className="bg-slate-50 rounded-xl p-4 mb-6 text-left">
            <div className="space-y-2">
              {['Full service portfolio', 'Our development approach', 'Technology expertise', 'Contact & location details'].map((item, i) => (
                <div key={i} className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0" aria-hidden="true"></div>
                  <span className="text-sm text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={handleDownload}
            disabled={isDownloading}
            className="w-full bg-gradient-to-r from-blue-500 to-orange-500 text-white py-3 px-6 rounded-xl font-semibold hover:shadow-xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-105 disabled:opacity-60 disabled:hover:scale-100 flex items-center justify-center space-x-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            {isDownloading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" aria-hidden="true"></div>
                <span>Downloading…</span>
              </>
            ) : (
              <>
                <Download className="w-5 h-5" aria-hidden="true" />
                <span>Download PDF Brochure</span>
              </>
            )}
          </button>

          <p className="text-xs text-slate-500 mt-3">Free PDF download · No sign-up required</p>
        </div>
      </div>
    </div>
  );
};

export default BrochurePopup;
