import React, { useState } from 'react';
import { Download, FileText, Loader2 } from 'lucide-react';

const FloatingBrochureButton = () => {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = () => {
    setIsDownloading(true);
    const link = document.createElement('a');
    link.href = '/ASAN-Innovators-Brochure.pdf';
    link.download = 'ASAN-Innovators-Brochure.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => setIsDownloading(false), 1000);
  };

  return (
    <div className="fixed bottom-6 right-4 sm:right-6 z-40 group">
      <button
        onClick={handleDownload}
        disabled={isDownloading}
        aria-label="Download company brochure (PDF)"
        className="bg-gradient-to-r from-blue-500 to-orange-500 text-white p-3 sm:p-4 rounded-full shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        {isDownloading ? (
          <Loader2 className="w-5 h-5 sm:w-6 sm:h-6 animate-spin" aria-hidden="true" />
        ) : (
          <div className="relative" aria-hidden="true">
            <FileText className="w-5 h-5 sm:w-6 sm:h-6" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full flex items-center justify-center">
              <Download className="w-2 h-2 text-white" />
            </div>
          </div>
        )}
      </button>

      {/* Tooltip — rendered inside the group div so group-hover works correctly */}
      <div
        role="tooltip"
        className="pointer-events-none absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-slate-900 text-white px-3 py-2 rounded-lg text-sm font-medium opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-300 whitespace-nowrap"
      >
        Download Brochure
        <span className="absolute left-full top-1/2 -translate-y-1/2 border-4 border-transparent border-l-slate-900" aria-hidden="true"></span>
      </div>
    </div>
  );
};

export default FloatingBrochureButton;
