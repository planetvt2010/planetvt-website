import React, { useState } from 'react';
import { ArrowRight, Maximize2, ShieldCheck } from 'lucide-react';
import {
  COMPANY,
  EQUIPMENT_CATALOG,
  EQUIPMENT_FILTERS,
  EquipmentCategory,
  LIFECYCLE_SERVICES,
} from '../data/catalog';
import { EquipmentGraphic } from './BiomedicalGraphics';

interface EquipmentAndServicesSectionProps {
  onSelectInterest: (topic: string) => void;
  onInspectImage: (src: string, alt: string, caption: string) => void;
}

export const EquipmentAndServicesSection: React.FC<EquipmentAndServicesSectionProps> = ({
  onSelectInterest,
  onInspectImage,
}) => {
  const [filter, setFilter] = useState<EquipmentCategory>('all');
  const [stampError, setStampError] = useState(false);

  const visibleItems =
    filter === 'all'
      ? EQUIPMENT_CATALOG
      : EQUIPMENT_CATALOG.filter((item) => item.category === filter);

  return (
    <>
      {/* Section 2: Interactive Equipment Catalog */}
      <section id="equipment" className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-sm font-semibold text-blue-900 mb-1.5">
                Core Equipment Catalog
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight [text-wrap:balance]">
                Hospital Infrastructure & Diagnostics
              </h2>
            </div>

            {/* Interactive Category Filter Buttons */}
            <div
              className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-lg"
              role="group"
              aria-label="Filter equipment categories"
            >
              {EQUIPMENT_FILTERS.map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-blue-950 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {visibleItems.map((item) => (
              <article
                key={item.id}
                className="bg-slate-50/70 border border-slate-200 rounded-xl p-5 flex flex-col justify-between hover:bg-white hover:border-blue-300 transition-colors"
              >
                <div>
                  <div className="h-24 mb-4 bg-white border border-slate-200/70 rounded-lg p-2 flex items-center justify-center">
                    <EquipmentGraphic graphicKey={item.graphicKey} />
                  </div>
                  <p className="text-xs font-medium text-emerald-700 mb-1">
                    {item.categoryLabel}
                  </p>
                  <h3 className="font-display text-base font-bold text-slate-950 mb-1.5">
                    {item.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-snug mb-4">
                    {item.shortDesc}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectInterest(item.name)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-900 hover:text-emerald-700 transition-colors self-start cursor-pointer"
                >
                  <span>Request Pricing</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Architectural Contrast Lifecycle Services Band */}
      <section id="services" className="py-16 lg:py-20 bg-[#0B2559] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left: Heritage Seal & Visual Overview */}
            <div className="lg:col-span-4 space-y-6">
              <div>
                <p className="text-sm font-semibold text-emerald-400 tracking-wide mb-2">
                  End-to-End Engineering
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white [text-wrap:balance]">
                  Full Biomedical Lifecycle Care.
                </h2>
                <p className="text-sm sm:text-base text-blue-100/90 mt-3 leading-relaxed">
                  From initial site planning to multi-year AMC/CMC uptime guarantees.
                </p>
              </div>

              <div className="flex items-center gap-5 p-4 rounded-xl bg-white/10 border border-white/15">
                <div className="w-20 h-20 rounded-full bg-white p-1.5 shrink-0 flex items-center justify-center overflow-hidden">
                  {!stampError ? (
                    <img
                      src={COMPANY.assets.stamp}
                      alt="Planet VT Biomedical Equipment Services official stamp since 2010"
                      referrerPolicy="no-referrer"
                      onError={() => setStampError(true)}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <ShieldCheck className="w-8 h-8 text-blue-900" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="font-display text-sm font-bold text-white">
                    {COMPANY.shortName} Seal
                  </p>
                  <p className="text-xs text-blue-100 mt-0.5">
                    Reliable · Professional · Innovative
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      onInspectImage(
                        COMPANY.assets.bannerCard,
                        'Planet VT Corporate Card',
                        `${COMPANY.name} — ${COMPANY.location}`
                      )
                    }
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-emerald-300 hover:text-emerald-200 cursor-pointer"
                  >
                    <Maximize2 className="w-3 h-3" />
                    <span>View Company Card</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right: 6 Editorial Numbered Services */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {LIFECYCLE_SERVICES.map((service) => (
                <div
                  key={service.number}
                  className="p-5 rounded-xl bg-white/[0.06] border border-white/15 hover:bg-white/[0.1] transition-colors"
                >
                  <div className="flex items-baseline gap-2.5 mb-1.5">
                    <span className="font-mono text-sm font-semibold text-emerald-400 tabular-nums">
                      {service.number}
                    </span>
                    <h3 className="font-display text-base font-bold text-white tracking-wide">
                      {service.title}
                    </h3>
                  </div>
                  <p className="text-sm text-blue-100/85 leading-snug">
                    {service.shortDesc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
