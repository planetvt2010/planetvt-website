import React, { useState } from 'react';
import { ArrowRight, Maximize2, Phone, ShieldCheck } from 'lucide-react';
import { COMPANY } from '../data/catalog';
import { EcgPulseLine } from './BiomedicalGraphics';

interface HeroSectionProps {
  onRequestQuote: () => void;
  onInspectImage: (src: string, alt: string, caption: string) => void;
}

type ShowcaseTab = 'banner' | 'logo' | 'pillars';

const SHOWCASE_OPTIONS: {
  id: ShowcaseTab;
  label: string;
  src: string;
  alt: string;
  caption: string;
}[] = [
  {
    id: 'banner',
    label: 'Hospital Solutions',
    src: COMPANY.assets.bannerMain,
    alt: 'Planet VT complete hospital biomedical solutions banner',
    caption: 'Planet VT Biomedical Equipment Services — Complete Hospital Solutions',
  },
  {
    id: 'logo',
    label: 'Brand Identity',
    src: COMPANY.assets.logo,
    alt: 'Planet VT Biomedical Equipment Services official logo since 2010',
    caption: 'Planet VT — Technology That Heals. Service That Cares.',
  },
  {
    id: 'pillars',
    label: 'Service Pillars',
    src: COMPANY.assets.servicePoster,
    alt: 'Planet VT six core biomedical service pillars',
    caption: 'Sales, Installation, Maintenance, AMC/CMC, Consultancy & Training',
  },
];

const PROOF_METRICS = [
  { value: 'Since 2010', label: '16+ Years in Healthcare Engineering' },
  { value: '6 Suites', label: 'OT, ICU, NICU, Lab, Gas & Wards' },
  { value: '8 Verticals', label: 'Medical Gas to Diagnostic Systems' },
  { value: '24/7 Support', label: 'Dhangadhi, Kailali & Across Nepal' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onRequestQuote,
  onInspectImage,
}) => {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>('banner');
  const [imgError, setImgError] = useState<Record<string, boolean>>({});

  const currentSlide =
    SHOWCASE_OPTIONS.find((item) => item.id === activeTab) || SHOWCASE_OPTIONS[0];

  return (
    <section id="top" className="relative bg-white border-b border-slate-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Crisp Editorial Proposition */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs sm:text-sm font-medium text-blue-900 tracking-wide mb-4">
                {COMPANY.location} <span aria-hidden="true">·</span> Est. {COMPANY.since}
              </p>

              <h1
                className="font-display font-bold text-slate-950 tracking-tight leading-[1.08] mb-4 [text-wrap:balance]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
              >
                Complete Hospital Solutions Under One Roof.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-lg mb-6">
                Biomedical supply, turnkey OT/ICU setup, medical gas pipelines, and rapid engineering support.
              </p>

              {/* Primary & Secondary Action */}
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <button
                  type="button"
                  onClick={onRequestQuote}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-blue-900 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900"
                >
                  <span>Request Equipment Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={COMPANY.phoneTel}
                  className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 font-mono tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900"
                >
                  <Phone className="w-4 h-4 text-emerald-700" />
                  <span>{COMPANY.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Signature Biomedical ECG Graphic */}
            <div className="pt-4 border-t border-slate-100">
              <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5">
                <span>{COMPANY.tagline}</span>
                <span className="font-medium text-emerald-700">ISO-Aligned Service</span>
              </div>
              <EcgPulseLine className="w-full h-9" />
            </div>
          </div>

          {/* Right Column: Interactive Visual Showcase Frame */}
          <div className="lg:col-span-7 flex flex-col bg-slate-50 border border-slate-200 rounded-2xl p-3 sm:p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div
                className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg"
                role="tablist"
                aria-label="Planet VT brand showcase"
              >
                {SHOWCASE_OPTIONS.map((tab) => {
                  const isActive = tab.id === activeTab;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-white text-blue-950 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() =>
                  onInspectImage(currentSlide.src, currentSlide.alt, currentSlide.caption)
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-300 hover:text-blue-900 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                aria-label="Expand visual preview"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Full View</span>
              </button>
            </div>

            <div className="relative flex-1 min-h-[260px] sm:min-h-[340px] bg-white border border-slate-200/80 rounded-xl overflow-hidden flex items-center justify-center">
              {!imgError[currentSlide.id] ? (
                <img
                  src={currentSlide.src}
                  alt={currentSlide.alt}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setImgError((prev) => ({ ...prev, [currentSlide.id]: true }))
                  }
                  onClick={() =>
                    onInspectImage(currentSlide.src, currentSlide.alt, currentSlide.caption)
                  }
                  className="w-full h-full max-h-[410px] object-contain p-2 cursor-zoom-in transition-transform duration-200 hover:scale-[1.01]"
                />
              ) : (
                <div className="flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-blue-50 to-emerald-50 w-full h-full">
                  <ShieldCheck className="w-10 h-10 text-blue-900 mb-3" />
                  <p className="font-display font-bold text-slate-900">{COMPANY.name}</p>
                  <p className="text-sm text-slate-600 mt-1">{currentSlide.caption}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip */}
        <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {PROOF_METRICS.map((metric) => (
            <div key={metric.value} className="space-y-1">
              <div className="font-display text-xl sm:text-2xl font-bold text-blue-950 tabular-nums">
                {metric.value}
              </div>
              <div className="text-xs sm:text-sm text-slate-600">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
