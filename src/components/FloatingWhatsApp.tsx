import React from 'react';
import { COMPANY } from '../data/catalog';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <a
      href={COMPANY.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with Planet VT on WhatsApp at ${COMPANY.phoneDisplay}`}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 h-12 px-4 sm:px-5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg border border-emerald-500 transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
    >
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-5 h-5 shrink-0"
        aria-hidden="true"
      >
        <path d="M12.03 2C6.51 2 2.02 6.49 2.02 12.01c0 1.76.46 3.49 1.34 5.01L2 22l5.1-1.34a9.97 9.97 0 0 0 4.93 1.3h.01c5.52 0 10.01-4.49 10.01-10.01C22.05 6.49 17.56 2 12.03 2Zm5.83 14.23c-.25.7-1.44 1.34-1.99 1.42-.52.08-1.19.11-1.92-.12-.45-.14-1.02-.33-1.75-.64-3.07-1.33-5.08-4.42-5.23-4.63-.15-.2-1.25-1.66-1.25-3.17 0-1.5.79-2.24 1.07-2.55.28-.31.61-.39.81-.39.2 0 .41 0 .59.01.19.01.44-.07.69.53.25.6.86 2.1.93 2.25.08.15.13.33.03.53-.1.2-.15.33-.31.51-.15.18-.32.4-.46.54-.15.15-.31.31-.13.62.18.31.79 1.3 1.7 2.11 1.17 1.04 2.15 1.36 2.46 1.52.31.15.49.13.67-.08.18-.2.77-.9.97-1.21.2-.31.41-.26.69-.15.28.1 1.78.84 2.09.99.31.15.51.23.59.36.07.13.07.75-.18 1.45Z" />
      </svg>
      <span className="text-sm font-semibold whitespace-nowrap">WhatsApp</span>
    </a>
  );
};
