import React from 'react';
import { SuiteId, EquipmentItem } from '../data/catalog';

export const EcgPulseLine: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 480 44"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M0 24H128L142 24L150 12L158 34L168 4L178 40L186 20L196 24H310L322 24L329 14L336 32L344 7L352 38L360 21L368 24H480"
      stroke="url(#ecgGrad)"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="ecg-line-animate"
    />
    <defs>
      <linearGradient id="ecgGrad" x1="0" y1="22" x2="480" y2="22" gradientUnits="userSpaceOnUse">
        <stop stopColor="#0D47A1" stopOpacity="0.2" />
        <stop offset="0.35" stopColor="#0D47A1" />
        <stop offset="0.7" stopColor="#0E9F4D" />
        <stop offset="1" stopColor="#0E9F4D" stopOpacity="0.2" />
      </linearGradient>
    </defs>
  </svg>
);

export const SuiteGraphic: React.FC<{ id: SuiteId }> = ({ id }) => {
  switch (id) {
    case 'ot':
      return (
        <svg viewBox="0 0 260 130" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="8" y="8" width="244" height="114" rx="8" fill="#F0F7FF" stroke="#BFDBFE" />
          {/* Dual Surgical Dome Lights */}
          <path d="M90 16V26M90 26L68 38H112L90 26Z" stroke="#0D47A1" strokeWidth="2" fill="#DBEAFE" />
          <path d="M170 16V26M170 26L148 38H192L170 26Z" stroke="#0D47A1" strokeWidth="2" fill="#DBEAFE" />
          {/* Light beams */}
          <path d="M72 38L95 78H165L188 38" fill="#3B82F6" fillOpacity="0.08" />
          {/* OT Surgical Table */}
          <rect x="74" y="78" width="112" height="10" rx="3" fill="#0B2559" />
          <rect x="120" y="88" width="20" height="22" fill="#334155" />
          <rect x="102" y="108" width="56" height="6" rx="2" fill="#0B2559" />
          {/* Anesthesia Machine */}
          <rect x="26" y="54" width="32" height="58" rx="4" fill="#FFFFFF" stroke="#0D47A1" strokeWidth="1.75" />
          <rect x="31" y="60" width="22" height="14" rx="2" fill="#0F172A" />
          <path d="M34 67H39L41 63L44 71L46 67H50" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" />
          {/* Vital Tower */}
          <rect x="202" y="50" width="32" height="62" rx="4" fill="#FFFFFF" stroke="#0E9F4D" strokeWidth="1.75" />
          <rect x="207" y="56" width="22" height="16" rx="2" fill="#0B2559" />
          <circle cx="212" cy="82" r="2.5" fill="#0E9F4D" />
          <circle cx="220" cy="82" r="2.5" fill="#0D47A1" />
          <circle cx="228" cy="82" r="2.5" fill="#0E9F4D" />
        </svg>
      );
    case 'icu':
      return (
        <svg viewBox="0 0 220 120" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="6" y="6" width="208" height="108" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
          {/* ICU Bed */}
          <path d="M36 82H138V92H36V82Z" fill="#0B2559" />
          <path d="M40 82L54 64H84L92 82" fill="#DBEAFE" stroke="#0D47A1" strokeWidth="1.5" />
          <rect x="92" y="74" width="44" height="8" rx="2" fill="#BFDBFE" stroke="#0D47A1" strokeWidth="1.5" />
          <circle cx="46" cy="96" r="4" fill="#475569" />
          <circle cx="128" cy="96" r="4" fill="#475569" />
          {/* Multipara Monitor */}
          <rect x="148" y="24" width="50" height="36" rx="4" fill="#0F172A" stroke="#0D47A1" strokeWidth="1.5" />
          <path d="M154 38H164L168 30L173 48L177 35L181 38H192" stroke="#10B981" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M154 50H192" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="3 2" />
          {/* Ventilator Column */}
          <rect x="166" y="60" width="14" height="36" fill="#CBD5E1" />
          <rect x="156" y="94" width="34" height="5" rx="2" fill="#0B2559" />
          {/* Wall Head Rail */}
          <rect x="26" y="26" width="106" height="12" rx="2" fill="#E2E8F0" stroke="#94A3B8" />
          <circle cx="42" cy="32" r="3" fill="#0E9F4D" />
          <circle cx="56" cy="32" r="3" fill="#0D47A1" />
          <circle cx="70" cy="32" r="3" fill="#F59E0B" />
        </svg>
      );
    case 'nicu':
      return (
        <svg viewBox="0 0 220 120" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="6" y="6" width="208" height="108" rx="8" fill="#F0FDF4" stroke="#BBF7D0" />
          {/* Infant Incubator Canopy */}
          <path d="M46 56C46 39 59 26 76 26H134C151 26 164 39 164 56V64H46V56Z" fill="#E0F2FE" fillOpacity="0.7" stroke="#0284C7" strokeWidth="1.75" />
          <circle cx="78" cy="48" r="7" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
          <circle cx="132" cy="48" r="7" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
          {/* Incubator Base */}
          <rect x="42" y="64" width="126" height="22" rx="4" fill="#FFFFFF" stroke="#0B2559" strokeWidth="1.75" />
          <rect x="122" y="69" width="38" height="12" rx="2" fill="#0B2559" />
          <text x="127" y="78" fill="#34D399" fontSize="8" fontFamily="monospace">36.8°C</text>
          {/* Stand */}
          <rect x="54" y="86" width="8" height="16" fill="#64748B" />
          <rect x="148" y="86" width="8" height="16" fill="#64748B" />
          <rect x="46" y="100" width="118" height="5" rx="2" fill="#0B2559" />
          {/* Phototherapy Overhead */}
          <rect x="82" y="12" width="46" height="7" rx="3" fill="#0D47A1" />
        </svg>
      );
    case 'lab':
      return (
        <svg viewBox="0 0 220 120" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="6" y="6" width="208" height="108" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
          {/* Lab Bench */}
          <rect x="24" y="92" width="172" height="10" rx="2" fill="#0B2559" />
          {/* Clinical Microscope */}
          <path d="M58 92H88M73 92V68M73 56C82 56 84 68 73 74" stroke="#0D47A1" strokeWidth="3" strokeLinecap="round" />
          <rect x="64" y="34" width="10" height="26" rx="2" transform="rotate(-18 64 34)" fill="#0D47A1" />
          <rect x="56" y="72" width="26" height="4" rx="1" fill="#334155" />
          {/* Auto Analyzer */}
          <rect x="108" y="42" width="76" height="50" rx="5" fill="#FFFFFF" stroke="#0D47A1" strokeWidth="1.75" />
          <rect x="116" y="50" width="34" height="22" rx="2" fill="#0F172A" />
          <rect x="120" y="55" width="10" height="12" rx="1" fill="#0E9F4D" />
          <rect x="134" y="58" width="12" height="9" rx="1" fill="#38BDF8" />
          <circle cx="164" cy="56" r="5" fill="#E2E8F0" stroke="#0D47A1" />
          <circle cx="164" cy="72" r="5" fill="#E2E8F0" stroke="#0E9F4D" />
          {/* Test tube rack */}
          <rect x="116" y="79" width="60" height="6" rx="1" fill="#DBEAFE" />
        </svg>
      );
    case 'gas':
      return (
        <svg viewBox="0 0 260 130" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="8" y="8" width="244" height="114" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
          {/* Color-coded copper pipeline rails */}
          <line x1="24" y1="30" x2="236" y2="30" stroke="#0E9F4D" strokeWidth="4" />
          <line x1="24" y1="44" x2="236" y2="44" stroke="#0D47A1" strokeWidth="4" />
          <line x1="24" y1="58" x2="236" y2="58" stroke="#F59E0B" strokeWidth="4" />
          {/* Vertical drops */}
          <line x1="76" y1="30" x2="76" y2="82" stroke="#0E9F4D" strokeWidth="3" />
          <line x1="130" y1="44" x2="130" y2="82" stroke="#0D47A1" strokeWidth="3" />
          <line x1="184" y1="58" x2="184" y2="82" stroke="#F59E0B" strokeWidth="3" />
          {/* Pressure Gauges & Outlets */}
          <rect x="60" y="80" width="32" height="30" rx="4" fill="#FFFFFF" stroke="#0B2559" strokeWidth="1.5" />
          <circle cx="76" cy="95" r="8" fill="#DCFCE7" stroke="#0E9F4D" strokeWidth="1.5" />
          <rect x="114" y="80" width="32" height="30" rx="4" fill="#FFFFFF" stroke="#0B2559" strokeWidth="1.5" />
          <circle cx="130" cy="95" r="8" fill="#DBEAFE" stroke="#0D47A1" strokeWidth="1.5" />
          <rect x="168" y="80" width="32" height="30" rx="4" fill="#FFFFFF" stroke="#0B2559" strokeWidth="1.5" />
          <circle cx="184" cy="95" r="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
          {/* Digital Alarm Box */}
          <rect x="208" y="22" width="32" height="44" rx="4" fill="#0B2559" />
          <circle cx="224" cy="34" r="3" fill="#10B981" />
          <circle cx="224" cy="44" r="3" fill="#38BDF8" />
          <circle cx="224" cy="54" r="3" fill="#FBBF24" />
        </svg>
      );
    case 'ward':
      return (
        <svg viewBox="0 0 220 120" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="6" y="6" width="208" height="108" rx="8" fill="#F0F7FF" stroke="#BFDBFE" />
          {/* Motorized Ward Bed */}
          <rect x="34" y="46" width="8" height="48" rx="2" fill="#0B2559" />
          <rect x="138" y="54" width="8" height="40" rx="2" fill="#0B2559" />
          <rect x="42" y="72" width="96" height="10" rx="2" fill="#1E3A8A" />
          <path d="M44 72L56 58H82L88 72" fill="#FFFFFF" stroke="#0D47A1" strokeWidth="1.5" />
          <rect x="88" y="64" width="48" height="8" rx="2" fill="#DBEAFE" stroke="#0D47A1" strokeWidth="1.5" />
          <circle cx="44" cy="98" r="4" fill="#475569" />
          <circle cx="136" cy="98" r="4" fill="#475569" />
          {/* Bedside Locker */}
          <rect x="158" y="56" width="32" height="40" rx="3" fill="#FFFFFF" stroke="#0D47A1" strokeWidth="1.5" />
          <line x1="158" y1="70" x2="190" y2="70" stroke="#93C5FD" strokeWidth="1.5" />
          <rect x="164" y="76" width="20" height="14" rx="2" fill="#DBEAFE" />
        </svg>
      );
  }
};

export const EquipmentGraphic: React.FC<{ graphicKey: EquipmentItem['graphicKey'] }> = ({
  graphicKey,
}) => {
  switch (graphicKey) {
    case 'pipeline':
      return (
        <svg viewBox="0 0 120 72" fill="none" className="w-full h-full" aria-hidden="true">
          <path d="M12 22H108M12 36H108" stroke="#0D47A1" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M36 22V56M84 36V56" stroke="#0E9F4D" strokeWidth="3" strokeLinecap="round" />
          <rect x="48" y="14" width="24" height="30" rx="4" fill="#FFFFFF" stroke="#0B2559" strokeWidth="1.75" />
          <circle cx="60" cy="29" r="6" fill="#DCFCE7" stroke="#0E9F4D" strokeWidth="1.5" />
          <rect x="26" y="48" width="20" height="14" rx="2" fill="#0B2559" />
          <rect x="74" y="48" width="20" height="14" rx="2" fill="#0B2559" />
        </svg>
      );
    case 'outlets':
      return (
        <svg viewBox="0 0 120 72" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="14" y="14" width="26" height="44" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <circle cx="27" cy="36" r="8" fill="#0E9F4D" />
          <circle cx="27" cy="36" r="3" fill="#FFFFFF" />
          <rect x="47" y="14" width="26" height="44" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <circle cx="60" cy="36" r="8" fill="#F59E0B" />
          <circle cx="60" cy="36" r="3" fill="#FFFFFF" />
          <rect x="80" y="14" width="26" height="44" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <circle cx="93" cy="36" r="8" fill="#0D47A1" />
          <circle cx="93" cy="36" r="3" fill="#FFFFFF" />
        </svg>
      );
    case 'pendant':
      return (
        <svg viewBox="0 0 120 72" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="26" y="8" width="18" height="8" rx="2" fill="#0B2559" />
          <path d="M35 16V26H24V58H46V26H35" fill="#EFF6FF" stroke="#0D47A1" strokeWidth="1.75" />
          <circle cx="31" cy="36" r="2.5" fill="#0E9F4D" />
          <circle cx="39" cy="36" r="2.5" fill="#0D47A1" />
          <rect x="60" y="22" width="48" height="16" rx="3" fill="#FFFFFF" stroke="#0D47A1" strokeWidth="1.75" />
          <circle cx="70" cy="30" r="3" fill="#0E9F4D" />
          <circle cx="82" cy="30" r="3" fill="#0D47A1" />
          <rect x="92" y="27" width="10" height="6" rx="1" fill="#0B2559" />
        </svg>
      );
    case 'stands':
      return (
        <svg viewBox="0 0 120 72" fill="none" className="w-full h-full" aria-hidden="true">
          {/* Monitor Stand */}
          <rect x="22" y="12" width="32" height="22" rx="3" fill="#0F172A" stroke="#0D47A1" strokeWidth="1.5" />
          <path d="M26 23H33L35 18L38 28L41 22H49" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="38" y1="34" x2="38" y2="58" stroke="#475569" strokeWidth="2.5" />
          <path d="M24 58H52" stroke="#0B2559" strokeWidth="2.5" strokeLinecap="round" />
          {/* IV Stand */}
          <path d="M74 16H94" stroke="#0D47A1" strokeWidth="2" strokeLinecap="round" />
          <line x1="84" y1="16" x2="84" y2="58" stroke="#475569" strokeWidth="2.5" />
          <rect x="75" y="20" width="7" height="11" rx="2" fill="#BAE6FD" stroke="#0284C7" />
          <path d="M70 58H98" stroke="#0B2559" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'cssd':
      return (
        <svg viewBox="0 0 120 72" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="24" y="10" width="72" height="52" rx="5" fill="#FFFFFF" stroke="#0B2559" strokeWidth="1.75" />
          <circle cx="52" cy="36" r="15" fill="#EFF6FF" stroke="#0D47A1" strokeWidth="2" />
          <circle cx="52" cy="36" r="6" fill="#0B2559" />
          <rect x="74" y="18" width="15" height="10" rx="2" fill="#0E9F4D" />
          <line x1="74" y1="36" x2="89" y2="36" stroke="#94A3B8" strokeWidth="2" />
          <line x1="74" y1="44" x2="89" y2="44" stroke="#94A3B8" strokeWidth="2" />
        </svg>
      );
    case 'furniture':
      return (
        <svg viewBox="0 0 120 72" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="16" y="26" width="6" height="32" rx="1.5" fill="#0B2559" />
          <rect x="76" y="32" width="6" height="26" rx="1.5" fill="#0B2559" />
          <rect x="22" y="42" width="54" height="7" rx="1.5" fill="#0D47A1" />
          <path d="M24 42L32 32H52L56 42" fill="#DBEAFE" stroke="#0D47A1" strokeWidth="1.5" />
          <rect x="90" y="32" width="18" height="26" rx="2" fill="#FFFFFF" stroke="#0D47A1" strokeWidth="1.5" />
          <line x1="90" y1="42" x2="108" y2="42" stroke="#93C5FD" strokeWidth="1.5" />
        </svg>
      );
    case 'diagnostic':
      return (
        <svg viewBox="0 0 120 72" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="34" y="10" width="44" height="26" rx="3" fill="#0F172A" stroke="#0D47A1" strokeWidth="1.75" />
          <path d="M44 30C49 20 63 20 68 30" stroke="#38BDF8" strokeWidth="2" fill="#0284C7" fillOpacity="0.25" />
          <rect x="38" y="38" width="36" height="22" rx="3" fill="#FFFFFF" stroke="#0B2559" strokeWidth="1.75" />
          <circle cx="48" cy="47" r="2.5" fill="#0E9F4D" />
          <circle cx="56" cy="47" r="2.5" fill="#0D47A1" />
          <rect x="84" y="22" width="12" height="26" rx="3" fill="#DBEAFE" stroke="#0D47A1" strokeWidth="1.5" />
        </svg>
      );
    case 'waste':
      return (
        <svg viewBox="0 0 120 72" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="14" y="22" width="18" height="36" rx="3" fill="#EF4444" />
          <rect x="12" y="18" width="22" height="5" rx="1.5" fill="#B91C1C" />
          <rect x="39" y="22" width="18" height="36" rx="3" fill="#F59E0B" />
          <rect x="37" y="18" width="22" height="5" rx="1.5" fill="#B45309" />
          <rect x="64" y="22" width="18" height="36" rx="3" fill="#0D47A1" />
          <rect x="62" y="18" width="22" height="5" rx="1.5" fill="#0B2559" />
          <rect x="89" y="22" width="18" height="36" rx="3" fill="#0E9F4D" />
          <rect x="87" y="18" width="22" height="5" rx="1.5" fill="#15803D" />
        </svg>
      );
  }
};
