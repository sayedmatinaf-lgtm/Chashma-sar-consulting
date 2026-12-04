import { SiteContent } from './types';

export const BRAND_DATA: SiteContent['brand'] = {
  name: 'CHASHMA-SAR',
  subtitle: 'CONSULTATION · ENGINEERING',
};

export const BREADCRUMBS_DATA: SiteContent['breadcrumbs'] = {
  home: 'Home',
};

export const NAV_DATA: SiteContent['nav'] = {
  items: [
    { id: 'services', label: 'Services', route: 'services' },
    { id: 'team', label: 'Team', route: 'team' },
    { id: 'projects', label: 'Projects', route: 'projects' },
    { id: 'platform', label: 'Platform', route: 'platform' },
    { id: 'training', label: 'Training', route: 'training' },
    { id: 'bulletins', label: 'Bulletins', route: 'bulletins' },
    { id: 'digital-solutions', label: 'Digital Solutions', route: 'digital-solutions' },
    { id: 'contact', label: 'Contact Us', route: 'contact' },
  ],
  aboutGroupLabel: 'Company',
  resourcesGroupLabel: 'Resources',
  launchPlatform: 'Launch Platform',
  menuLabel: 'Open navigation menu',
  closeMenuLabel: 'Close navigation menu',
};

export const HERO_DATA: SiteContent['hero'] = {
  eyebrow: "Afghanistan's Premier Consultancy",
  headlinePrefix: 'Climate, Water and Disaster Risk & Intelligence for ',
  headlineHighlight: 'Afghanistan',
  description:
    "Chashma-Sar operates Afghanistan's multi-hazard climate and water intelligence platform — 51 satellite-based indices covering all 34 provinces and 400+ districts. We deliver climate vulnerability assessments, disaster risk reduction, water resources management, hydrological modelling, and remote sensing analysis for UN agencies, INGOs, government, and the private sector.",
  primaryCta: 'Request Technical Proposal',
  secondaryCta: 'Explore Services',
  modelHint: 'Drag to explore',
  modelReset: 'Reset View',
  modelTitle: 'Interactive 3D Watershed Cutaway Model',
  modelFallbackNote: 'Watershed terrain & river basin cross-section',
};

export const STATS_DATA: SiteContent['stats'] = [
  { value: '51', label: 'Climate & Hazard Indices', icon: 'layers' },
  { value: 'Bi-Weekly', label: 'Climate & Water Bulletin', icon: 'calendar' },
  { value: '400+', label: 'Districts', icon: 'pin' },
];

export const REASONS_DATA: SiteContent['reasons'] = {
  heading: 'Why Choose Chashma-Sar',
  items: [
    {
      id: 'crisis-leadership',
      title: 'Crisis-Tested Leadership',
      description:
        'Multidisciplinary leadership delivering operational climate, water, and engineering decisions under complex field conditions.',
      icon: 'shield',
    },
    {
      id: 'academic-policy',
      title: 'Academic-Policy Integration',
      description:
        'Rigorous peer-grounded research translated directly into actionable guidance for UN agencies, INGOs, and public institutions.',
      icon: 'layers',
    },
    {
      id: 'media-validated',
      title: 'Media-Validated Expertise',
      description:
        "Recognized technical insight on Afghanistan's climate stress, river basins, and disaster preparedness.",
      icon: 'radio',
    },
    {
      id: 'proven-training',
      title: 'Proven Training Impact',
      description:
        'Structured GIS, hydrology, and disaster risk capacity building that strengthens local technical teams.',
      icon: 'graduation',
    },
  ],
};
