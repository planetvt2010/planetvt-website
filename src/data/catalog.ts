export const COMPANY = {
  name: 'Planet VT Biomedical Equipment Services',
  shortName: 'Planet VT',
  tagline: 'Technology That Heals. Service That Cares.',
  subTagline: 'Complete Hospital Solution Under One Roof',
  location: 'Dhangadhi, Kailali, Nepal',
  since: '2010',
  phoneDisplay: '+977-9848429384',
  phoneRaw: '9779848429384',
  phoneTel: 'tel:+9779848429384',
  email: 'planetvt2010@gmail.com',
  whatsappUrl:
    'https://wa.me/9779848429384?text=Hello%20Planet%20VT%20Biomedical%20Equipment%20Services%2C%20I%20would%20like%20to%20inquire%20about%20biomedical%20equipment%20and%20services.',
  assets: {
    logo: '/assets/aistudio/PlanetVT_Logo_ef908799.jpg',
    servicePoster: '/assets/aistudio/Logo_1_c0dea245.png',
    bannerMain: '/assets/aistudio/Planet_VT_Banner_2_1743b74a.png',
    bannerCard: '/assets/aistudio/Planet_VT_Final_b4fd333f.png',
    stamp: '/assets/aistudio/Stamp_Print_3d0ddfad.png',
    locationQr: '/assets/aistudio/PlanetVT_Location_1_03308a2b.jpg',
  },
} as const;

export type SuiteId = 'ot' | 'icu' | 'nicu' | 'lab' | 'gas' | 'ward';

export interface TurnkeySuite {
  id: SuiteId;
  title: string;
  shortDesc: string;
  highlights: string[];
  featured?: boolean;
}

export const TURNKEY_SUITES: TurnkeySuite[] = [
  {
    id: 'ot',
    title: 'Operation Theater (OT)',
    shortDesc: 'Modular surgical suites, LED lights, OT tables, and anesthesia stations.',
    highlights: ['Hydraulic OT Tables', 'Shadowless LED Lights', 'Anesthesia Workstations'],
    featured: true,
  },
  {
    id: 'icu',
    title: 'Intensive Care Unit (ICU)',
    shortDesc: 'Life-support ventilators, multipara monitors, and infusion systems.',
    highlights: ['ICU Ventilators', 'Multipara Monitors', 'Syringe & Infusion Pumps'],
  },
  {
    id: 'nicu',
    title: 'Neonatal ICU (NICU)',
    shortDesc: 'Precision infant incubators, radiant warmers, and phototherapy.',
    highlights: ['Infant Incubators', 'Radiant Warmers', 'LED Phototherapy'],
  },
  {
    id: 'lab',
    title: 'Laboratory Equipment',
    shortDesc: 'Automated analyzers, centrifuges, and clinical microscopes.',
    highlights: ['Biochemistry Analyzers', 'Hematology Systems', 'Clinical Microscopes'],
  },
  {
    id: 'gas',
    title: 'Medical Gas Pipeline',
    shortDesc: 'Central oxygen manifolds, copper piping, and alarm panels.',
    highlights: ['Copper Pipeline Networks', 'Area Valve & Alarm Boxes', 'BS / DIN / AMICO Outlets'],
    featured: true,
  },
  {
    id: 'ward',
    title: 'General Wards',
    shortDesc: 'Motorized beds, bedside cabinets, and ergonomic ward furniture.',
    highlights: ['Fowler & ICU Beds', 'Overbed Tables', 'Ward Crash Carts'],
  },
];

export type EquipmentCategory =
  | 'all'
  | 'critical'
  | 'gas'
  | 'lab-cssd'
  | 'ward';

export interface EquipmentItem {
  id: string;
  name: string;
  category: Exclude<EquipmentCategory, 'all'>;
  categoryLabel: string;
  shortDesc: string;
  graphicKey:
    | 'pipeline'
    | 'outlets'
    | 'pendant'
    | 'stands'
    | 'cssd'
    | 'furniture'
    | 'diagnostic'
    | 'waste';
}

export const EQUIPMENT_FILTERS: { id: EquipmentCategory; label: string }[] = [
  { id: 'all', label: 'All Equipment' },
  { id: 'gas', label: 'Gas & Panels' },
  { id: 'critical', label: 'Critical & Diagnostic' },
  { id: 'lab-cssd', label: 'CSSD & Sterilization' },
  { id: 'ward', label: 'Ward & Waste' },
];

export const EQUIPMENT_CATALOG: EquipmentItem[] = [
  {
    id: 'gas-pipeline',
    name: 'Medical Gas Pipeline System',
    category: 'gas',
    categoryLabel: 'Gas Infrastructure',
    shortDesc: 'Copper manifolds, zone valves, and central O2/vacuum supply.',
    graphicKey: 'pipeline',
  },
  {
    id: 'gas-outlets',
    name: 'Gas Outlets (BS / DIN / AMICO)',
    category: 'gas',
    categoryLabel: 'Gas Infrastructure',
    shortDesc: 'Color-coded wall outlets for oxygen, vacuum, and medical air.',
    graphicKey: 'outlets',
  },
  {
    id: 'pendants',
    name: 'Pendant & Bed Head Panels',
    category: 'gas',
    categoryLabel: 'Gas Infrastructure',
    shortDesc: 'OT ceiling pendants and horizontal ICU bed head units.',
    graphicKey: 'pendant',
  },
  {
    id: 'monitor-stands',
    name: 'Monitor Stand & IV Stand',
    category: 'critical',
    categoryLabel: 'Clinical Support',
    shortDesc: 'Rolling stainless monitor trolleys and adjustable IV poles.',
    graphicKey: 'stands',
  },
  {
    id: 'cssd-sterilization',
    name: 'CSSD & Sterilization',
    category: 'lab-cssd',
    categoryLabel: 'Sterile Processing',
    shortDesc: 'High-pressure steam autoclaves and sterile storage units.',
    graphicKey: 'cssd',
  },
  {
    id: 'hospital-furniture',
    name: 'Hospital Furniture & Accessories',
    category: 'ward',
    categoryLabel: 'Patient Care',
    shortDesc: 'Electric ICU beds, semi-Fowler beds, and bedside lockers.',
    graphicKey: 'furniture',
  },
  {
    id: 'diagnostic-equipment',
    name: 'Diagnostic Equipment',
    category: 'critical',
    categoryLabel: 'Imaging & Labs',
    shortDesc: 'Ultrasound scanners, ECG machines, and clinical diagnostics.',
    graphicKey: 'diagnostic',
  },
  {
    id: 'waste-management',
    name: 'Waste Management Solutions',
    category: 'ward',
    categoryLabel: 'Bio-Safety',
    shortDesc: 'Color-coded biohazard segregation bins for safe disposal.',
    graphicKey: 'waste',
  },
];

export interface LifecycleService {
  number: string;
  title: string;
  shortDesc: string;
}

export const LIFECYCLE_SERVICES: LifecycleService[] = [
  {
    number: '01.',
    title: 'Sales & Supply',
    shortDesc: 'Certified hospital and diagnostic equipment delivered across Nepal.',
  },
  {
    number: '02.',
    title: 'Installation',
    shortDesc: 'Precision site mounting, pipeline brazing, and electrical integration.',
  },
  {
    number: '03.',
    title: 'Commissioning',
    shortDesc: 'Full safety testing, calibration, and clinical readiness handover.',
  },
  {
    number: '04.',
    title: 'Repair & Maintenance',
    shortDesc: 'Rapid on-site fault diagnostics and genuine spare parts replacement.',
  },
  {
    number: '05.',
    title: 'AMC / CMC Contracts',
    shortDesc: 'Scheduled preventive maintenance for uninterrupted hospital uptime.',
  },
  {
    number: '06.',
    title: 'Training & Support',
    shortDesc: 'Hands-on operator training and dedicated biomedical technical support.',
  },
];
