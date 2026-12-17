import React from 'react';
import { COMPANY } from '../data/catalog';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-base font-bold text-slate-950">
              {COMPANY.name}
            </p>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              {COMPANY.location} <span aria-hidden="true">·</span> {COMPANY.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600">
            <a
              href={COMPANY.phoneTel}
              className="font-mono font-medium text-slate-800 hover:text-blue-900 transition-colors tabular-nums"
            >
              {COMPANY.phoneDisplay}
            </a>
            <a
              href={`mailto:${COMPANY.email}`}
              className="hover:text-blue-900 transition-colors"
            >
              {COMPANY.email}
            </a>
            <a href="#solutions" className="hover:text-blue-900 transition-colors">
              Solutions
            </a>
            <a href="#equipment" className="hover:text-blue-900 transition-colors">
              Equipment
            </a>
            <a href="#services" className="hover:text-blue-900 transition-colors">
              Services
            </a>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
          </p>
          <p>Reliable Service · Better Healthcare · Brighter Tomorrow</p>
        </div>
      </div>
    </footer>
  );
};
