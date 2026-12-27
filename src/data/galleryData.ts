export interface GalleryItem {
  id: string;
  title: string;
  imageSrc: string;
  imageAlt: string;
  description: string;
}

const assetUrl = (relativePath: string): string =>
  `${import.meta.env.BASE_URL}${relativePath.replace(/^\/+/, '')}`;

export const HERO_IMAGE = {
  src: assetUrl('assets/aistudio/home_8f807c0d.png'),
  alt: 'Atom Engine Home overview showing Hydrogen-1 probability cross-section and core engine capabilities',
};

export const EMBLEM_IMAGE = {
  src: assetUrl('assets/aistudio/Picsart_26-11-27_10-24-08-790_dfbcb06e.png'),
  alt: 'Ind Scorpion official circular logo featuring black shield, grey geometric pattern, and orange mark',
};

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'home',
    title: 'Home Overview',
    imageSrc: assetUrl('assets/aistudio/home_8f807c0d.png'),
    imageAlt: 'Atom Engine Home overview screen displaying engine capabilities list and Hydrogen-1 orbital cross-section',
    description:
      'Primary landing overview of Atom Engine featuring the Hydrogen-1 analytical probability cross-section, solver summary, and quick capability directory.',
  },
  {
    id: 'engine',
    title: '3D Engine Workspace',
    imageSrc: assetUrl('assets/aistudio/engine_e2c40b92.png'),
    imageAlt: 'Atom Engine 3D workspace showing Hydrogen-1 electron cloud simulation, inspector panel, and analysis area',
    description:
      'Interactive workspace capture presenting the H-1 particle cloud viewport, system parameter inspector, calculation status, and analysis plot area.',
  },
  {
    id: 'history',
    title: 'History & Discoveries',
    imageSrc: assetUrl('assets/aistudio/history_75a4d1f8.png'),
    imageAlt: 'Atom Engine History and Discoveries view with 3D nucleus preview, saved particles, and searchable timeline',
    description:
      'Curated timeline and discovery archive pairing a 3D nucleus viewport with saved particle records, reference data cards, and filter controls.',
  },
  {
    id: 'periodic',
    title: 'Periodic Table Archive',
    imageSrc: assetUrl('assets/aistudio/periodic_80daed91.png'),
    imageAlt: 'Atom Engine Periodic Table Discovery Archive displaying all 118 elements with Oganesson detail drawer',
    description:
      'Full 118-element Periodic Table layout alongside an element detail sidebar and historical change log tracking key periodic milestones.',
  },
  {
    id: 'scidata',
    title: 'Scientific Data Center',
    imageSrc: assetUrl('assets/aistudio/scidata_d9c34a22.png'),
    imageAlt: 'Atom Engine Scientific Data Center panel showing storage allocation, validation breakdown, and authoritative sources',
    description:
      'Scientific Data Center interface illustrating validation categories across 118 elements, completion status cards, and source provenance summary.',
  },
];
