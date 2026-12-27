export type GalleryCategory = 'all' | 'home' | 'engine' | 'history' | 'periodic' | 'scidata';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  year: string;
  captureType: string;
  imageSrc: string;
  imageAlt: string;
  description: string;
  aspect: 'wide' | 'standard' | 'square';
  featured?: boolean;
}

export const HERO_IMAGE = {
  src: '/assets/aistudio/home_8f807c0d.png',
  alt: 'Atom Engine Home overview showing Hydrogen-1 probability cross-section and core engine capabilities',
};

export const EMBLEM_IMAGE = {
  src: '/assets/aistudio/Picsart_26-11-27_10-24-08-790_dfbcb06e.png',
  alt: 'Ind Scorpion official circular logo featuring black shield, grey geometric pattern, and orange mark',
};

export const GALLERY_CATEGORIES: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All Frames' },
  { id: 'home', label: 'Home' },
  { id: 'engine', label: 'Engine' },
  { id: 'history', label: 'History' },
  { id: 'periodic', label: 'Periodic' },
  { id: 'scidata', label: 'SciData' },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'home',
    title: 'Home Overview',
    category: 'home',
    categoryLabel: 'Home',
    year: '2026',
    captureType: 'Landing View',
    imageSrc: '/assets/aistudio/home_8f807c0d.png',
    imageAlt: 'Atom Engine Home overview screen displaying engine capabilities list and Hydrogen-1 orbital cross-section',
    description:
      'Primary landing overview of Atom Engine featuring the Hydrogen-1 analytical probability cross-section, solver summary, and quick capability directory.',
    aspect: 'wide',
    featured: true,
  },
  {
    id: 'engine',
    title: '3D Engine Workspace',
    category: 'engine',
    categoryLabel: 'Engine',
    year: '2026',
    captureType: 'Simulation View',
    imageSrc: '/assets/aistudio/engine_e2c40b92.png',
    imageAlt: 'Atom Engine 3D workspace showing Hydrogen-1 electron cloud simulation, inspector panel, and analysis area',
    description:
      'Interactive workspace capture presenting the H-1 particle cloud viewport, system parameter inspector, calculation status, and analysis plot area.',
    aspect: 'wide',
  },
  {
    id: 'history',
    title: 'History & Discoveries',
    category: 'history',
    categoryLabel: 'History',
    year: '2026',
    captureType: 'Archive View',
    imageSrc: '/assets/aistudio/history_75a4d1f8.png',
    imageAlt: 'Atom Engine History and Discoveries view with 3D nucleus preview, saved particles, and searchable timeline',
    description:
      'Curated timeline and discovery archive pairing a 3D nucleus viewport with saved particle records, reference data cards, and filter controls.',
    aspect: 'standard',
  },
  {
    id: 'periodic',
    title: 'Periodic Table Archive',
    category: 'periodic',
    categoryLabel: 'Periodic',
    year: '2026',
    captureType: 'Elements View',
    imageSrc: '/assets/aistudio/periodic_80daed91.png',
    imageAlt: 'Atom Engine Periodic Table Discovery Archive displaying all 118 elements with Oganesson detail drawer',
    description:
      'Full 118-element Periodic Table layout alongside an element detail sidebar and historical change log tracking key periodic milestones.',
    aspect: 'standard',
  },
  {
    id: 'scidata',
    title: 'Scientific Data Center',
    category: 'scidata',
    categoryLabel: 'SciData',
    year: '2026',
    captureType: 'Data View',
    imageSrc: '/assets/aistudio/scidata_d9c34a22.png',
    imageAlt: 'Atom Engine Scientific Data Center panel showing storage allocation, validation breakdown, and authoritative sources',
    description:
      'Scientific Data Center interface illustrating validation categories across 118 elements, completion status cards, and source provenance summary.',
    aspect: 'standard',
  },
];

export const OVERVIEW_PILLARS = [
  {
    index: '01',
    title: 'Stark Contrast & Framing',
    detail:
      'Every frame pairs deep obsidian grounds and clean neutral surfaces with focused Ind Scorpion orange highlights for instant readability.',
  },
  {
    index: '02',
    title: 'Real Interface Captures',
    detail:
      'The gallery presents five full-resolution Atom Engine screens in sequence: Home, Engine, History, Periodic Table, and SciData.',
  },
  {
    index: '03',
    title: 'Minimal Visual Showcase',
    detail:
      'Built strictly as a portfolio viewer — zero live engine execution, no distracting chrome, and full-frame inspection inside the lightbox.',
  },
];
