import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { TURNKEY_SUITES } from '../data/catalog';
import { SuiteGraphic } from './BiomedicalGraphics';

interface TurnkeySuitesSectionProps {
  onSelectInterest: (topic: string) => void;
}

export const TurnkeySuitesSection: React.FC<TurnkeySuitesSectionProps> = ({
  onSelectInterest,
}) => {
  return (
    <section id="solutions" className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-semibold text-emerald-700 mb-1.5">
              Turnkey Clinical Setup
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight [text-wrap:balance]">
              Six Hospital Departments. Zero Gaps.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md">
            Ready-to-operate clinical environments supplied, installed, and commissioned by our engineers.
          </p>
        </div>

        {/* Asymmetric 4-Column Bento Grid: 2+1+1 on Row 1, 1+1+2 on Row 2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {TURNKEY_SUITES.map((suite) => {
            const spanClass = suite.featured ? 'lg:col-span-2' : 'lg:col-span-1';

            return (
              <article
                key={suite.id}
                className={`${spanClass} group bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between hover:border-blue-300 transition-colors`}
              >
                <div>
                  <div className="h-32 sm:h-36 mb-4 rounded-lg overflow-hidden">
                    <SuiteGraphic id={suite.id} />
                  </div>

                  <h3 className="font-display text-lg font-bold text-slate-950 mb-1.5">
                    {suite.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-snug mb-4">
                    {suite.shortDesc}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                  <p className="text-xs text-slate-500 truncate">
                    {suite.highlights.join(' · ')}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectInterest(suite.title)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-900 hover:text-emerald-700 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                  >
                    <span>Inquire</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
