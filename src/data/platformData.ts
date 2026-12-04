export interface PlatformLinkSet {
  launchUrl: string;
  manualPdfUrl: string;
  contactEmailUrl: string;
}

export interface PlatformStatCard {
  value: string;
  label: string;
  detail: string;
}

export interface PlatformDataGapFeature {
  id: string;
  title: string;
  description: string;
  meta: string;
  icon: 'map' | 'calendar' | 'sliders' | 'gauge';
}

export interface PlatformIndexBadge {
  code: string;
  layerType: 'dynamic' | 'static';
}

export interface PlatformIndexCategory {
  id: string;
  title: string;
  countLabel: string;
  description: string;
  indices: PlatformIndexBadge[];
}

export interface PlatformPresetExample {
  id: 'ndvi' | 'pdsi' | 'gws';
  indexLabel: string;
  presets: string[];
  startDate: string;
  endDate: string;
  note: string;
}

export interface PlatformUsageStep {
  step: string;
  title: string;
  description: string;
}

export interface PlatformServiceOffering {
  id: string;
  title: string;
  description: string;
  audience: string;
  actionLabel: string;
  icon: 'report' | 'climate' | 'alert' | 'geotiff' | 'risk' | 'research';
}

export interface PlatformTeamAttribution {
  id: string;
  name: string;
  role: string;
  description: string;
  linkLabel: string;
  href: string;
  isExternal: boolean;
}

export interface PlatformManualChapter {
  chapter: string;
  title: string;
  summary: string;
}

export const PLATFORM_LINKS: PlatformLinkSet = {
  launchUrl: 'https://chashma-490208.projects.earthengine.app/view/chashma-sar',
  manualPdfUrl: 'https://chashma-sar.com/documents/Platform-documentation.pdf',
  contactEmailUrl: 'mailto:b.rahmani@chashma-sar.com',
};

export const PLATFORM_HERO = {
  eyebrow: 'Open Access · Google Earth Engine',
  title: "Afghanistan's Multi-Hazard Intelligence Platform",
  subtitle:
    '50 climate, drought, flood, and hazard indices — national, provincial, and district scale. Satellite data from 1950 to the present. Built for humanitarian practitioners, DRR specialists, and climate finance teams.',
  accessNote: 'Open Access · Browser-based · No login required',
  launchLabel: 'Launch Platform',
  requestServicesLabel: 'Request Services',
  manualLabel: 'View Manual (PDF)',
  mapCaption: 'chashma-sar · GEE Platform · Live',
  mapImageSrc: '/assets/platform/Multi-hazard-climate.gif',
  mapImageAlt:
    'Multi-hazard climate and water intelligence map showing precipitation forecasts over Afghanistan and surrounding regions.',
};

export const PLATFORM_HERO_STATS: PlatformStatCard[] = [
  {
    value: '51',
    label: 'Indices',
    detail: '7 categories · dynamic + static',
  },
  {
    value: '400+',
    label: 'Districts',
    detail: '34 provinces · national scale',
  },
  {
    value: '1950',
    label: 'Data From',
    detail: 'ERA5-Land · 75 year record',
  },
];

export const PLATFORM_MONITORS: string[] = [
  'Drought',
  'Flood',
  'Snow',
  'Dust',
  'Forecast monitoring',
];

export const PLATFORM_DATA_SOURCES: string[] = [
  'MODIS / NASA',
  'CHIRPS / UCSB',
  'ERA5-Land / ECMWF',
  'FLDAS / NASA',
  'GRACE / NASA',
  'TerraClimate',
  'Sentinel-5P / ESA',
  'SRTM / USGS',
  'HydroSHEDS / WWF',
  'MERIT Hydro',
  'WorldPop',
  'Google Earth Engine',
  'GFS / NOAA',
  'JRC / European Commission',
];

export const PLATFORM_DATA_GAPS = {
  eyebrow: 'About the Platform',
  heading: "Built for Afghanistan's most critical data gaps",
  description:
    'Where rain gauge networks are sparse, ground stations are absent, and field surveys are impossible — satellite intelligence fills the gap. Chashma-Sar provides free, authoritative, actionable data at national scale.',
  features: [
    {
      id: 'indices-categories',
      title: '50 Indices · 7 Categories',
      description:
        'Where rain gauge networks are sparse, ground stations are absent, and field surveys are impossible — satellite intelligence fills the gap. Chashma-Sar provides free, authoritative, actionable data at national scale.',
      meta: 'Agricultural · Meteorological · Hydrological · Forecast · AHP · Physical · Climate',
      icon: 'map',
    },
    {
      id: 'admin-scales',
      title: 'National · Provincial · District',
      description:
        'National overviews, 34-province zonal statistics, and 400+ district-level analysis. Export PNG maps, CSV tables, and GeoTIFF rasters for ArcGIS/QGIS.',
      meta: '34 provinces · 400+ districts · custom polygons',
      icon: 'calendar',
    },
    {
      id: 'smart-presets',
      title: 'Smart Date Presets',
      description:
        "Every index shows 4 tailored date presets anchored to its dataset's confirmed coverage — preventing empty-map errors on slow connections without any guesswork.",
      meta: 'Dataset-aware anchoring · one-click setting',
      icon: 'sliders',
    },
    {
      id: 'low-bandwidth',
      title: 'Optimised for 256 kbps',
      description:
        'Province and district selection reduces tile loading 4–12×. Two-phase loading banner keeps users informed. Works on any modern browser — no installation.',
      meta: 'Chrome · Safari · Firefox · Android · iPhone',
      icon: 'gauge',
    },
  ] satisfies PlatformDataGapFeature[],
};

export const PLATFORM_INDEX_REFERENCE = {
  heading: 'Index Reference',
  countSummary: '51 indices · 7 categories',
  layerOverview:
    'Two types of layer: dynamic indices update with your date selection; static terrain layers are fixed and do not change with dates.',
  coverageNote:
    'Data coverage: Most indices (MODIS-based) cover 2000–present · CHIRPS precipitation: 1981–present · ERA5-Land (temperature, ColdSpell, RSPI): 1950–present · FLDAS soil moisture: 1982–Jan 2024 · GRACE groundwater: 2002–Sep 2024 · TerraClimate PDSI: 1958–Dec 2023',
  dynamicLegend: 'Dynamic — changes with date selection',
  staticLegend: 'Static — fixed terrain, date does not apply',
  categories: [
    {
      id: 'agricultural-drought',
      title: 'Agricultural Drought',
      countLabel: '10 indices',
      description:
        'VHI below 40 = moderate drought; below 20 = extreme. AVI (Agricultural Vulnerability Index) combines NDVI anomaly, SPI, WSI, LST anomaly, and soil moisture — designed for food security targeting.',
      indices: [
        { code: 'NDVI', layerType: 'dynamic' },
        { code: 'IDSI', layerType: 'dynamic' },
        { code: 'NDVI_Anom', layerType: 'dynamic' },
        { code: 'AVI', layerType: 'dynamic' },
        { code: 'PCC', layerType: 'dynamic' },
        { code: 'NDWI', layerType: 'dynamic' },
        { code: 'TCI', layerType: 'dynamic' },
        { code: 'VCI', layerType: 'dynamic' },
        { code: 'VHI', layerType: 'dynamic' },
        { code: 'EVI', layerType: 'dynamic' },
      ],
    },
    {
      id: 'meteorological-drought',
      title: 'Meteorological Drought',
      countLabel: '3 indices',
      description:
        'CHIRPS-based precipitation (1981–present). ERA5-Land temperature indices. SPI-3 < −2.0 = extreme drought. HeatIdx > 40°C = human health hazard — best used for summer months (Jun–Aug).',
      indices: [
        { code: 'SPI-3', layerType: 'dynamic' },
        { code: 'ColdSpell', layerType: 'dynamic' },
        { code: 'Precip', layerType: 'dynamic' },
      ],
    },
    {
      id: 'forecast-reanalysis',
      title: 'Forecast & Reanalysis',
      countLabel: '4 indices',
      description:
        'SeasonalFcst (GFS): 16-day precipitation forecast, best accuracy Days 1–7. ERA5 reanalysis: 1950–present, ~11 km — the only dataset covering 75 years. Ideal for long-term trend analysis and GCF/GEF evidence packages.',
      indices: [
        { code: 'ECMWF_Precip', layerType: 'dynamic' },
        { code: 'ECMWF_Temp', layerType: 'dynamic' },
        { code: 'SeasonalFcst', layerType: 'dynamic' },
        { code: 'ESI', layerType: 'dynamic' },
      ],
    },
    {
      id: 'multi-hazard-ahp',
      title: 'Multi-Hazard Composites (AHP)',
      countLabel: '4 indices',
      description:
        'AHP composites combine 3–5 satellite datasets with peer-reviewed weights to produce 0–100 risk scores. FloodRiverAHP uses MERIT Hydro river proximity — includes all rivers (Helmand, Kabul, Arghandab). Use Quick Date presets to ensure all components have data.',
      indices: [
        { code: 'NHI', layerType: 'dynamic' },
        { code: 'FloodRiverAHP', layerType: 'dynamic' },
        { code: 'WSDI', layerType: 'dynamic' },
        { code: 'AVI', layerType: 'dynamic' },
      ],
    },
    {
      id: 'physical-hazards',
      title: 'Physical Hazards',
      countLabel: '9 indices',
      description:
        'MNDWI = near-real-time flood extent (MODIS, 500 m). Static terrain layers are proxy indices for relative risk planning — not certified hazard maps. Date selection does not affect static layers.',
      indices: [
        { code: 'MNDWI', layerType: 'dynamic' },
        { code: 'AOD', layerType: 'dynamic' },
        { code: 'ARI', layerType: 'dynamic' },
        { code: 'LST', layerType: 'dynamic' },
        { code: 'LST_Anom', layerType: 'dynamic' },
        { code: 'HeatIdx', layerType: 'dynamic' },
        { code: 'SeismicHazard', layerType: 'static' },
        { code: 'AvalancheSusc', layerType: 'static' },
        { code: 'LandslideSusc', layerType: 'static' },
      ],
    },
    {
      id: 'climate-change-indicators',
      title: 'Climate Change Indicators',
      countLabel: '9 indices',
      description:
        'PET now uses ERA5-Land — covers all land surfaces including arid desert. ARI (Sentinel-5P): negative = clean air, positive = absorbing aerosol/dust. PDSI data ends December 2023.',
      indices: [
        { code: 'PDSI', layerType: 'dynamic' },
        { code: 'Albedo', layerType: 'dynamic' },
        { code: 'BSI', layerType: 'dynamic' },
        { code: 'NDDI', layerType: 'dynamic' },
        { code: 'WSI', layerType: 'dynamic' },
        { code: 'ET', layerType: 'dynamic' },
        { code: 'PET', layerType: 'dynamic' },
        { code: 'Precip_Anom', layerType: 'dynamic' },
        { code: 'DrySpells', layerType: 'dynamic' },
      ],
    },
    {
      id: 'hydrological-drought',
      title: 'Hydrological Drought',
      countLabel: '9 indices',
      description:
        'PSC and SWE include elevation mask (500m+) to remove false snow signals from Sistan Basin salt flats. GWS_Anom (GRACE) shows groundwater trends at ~300 km resolution — regional use only.',
      indices: [
        { code: 'SoilMoi', layerType: 'dynamic' },
        { code: 'Snow_Anom', layerType: 'dynamic' },
        { code: 'GWS_Anom', layerType: 'dynamic' },
        { code: 'SWA', layerType: 'dynamic' },
        { code: 'RSPI', layerType: 'dynamic' },
        { code: 'SWE', layerType: 'dynamic' },
        { code: 'PSC', layerType: 'dynamic' },
        { code: 'SubSoilMoi', layerType: 'dynamic' },
        { code: 'SMCI', layerType: 'dynamic' },
      ],
    },
  ] satisfies PlatformIndexCategory[],
};

export const PLATFORM_SMART_PRESETS = {
  eyebrow: 'New Feature',
  heading: 'Smart Date Presets',
  description:
    "Every index now shows 4 tailored date preset buttons in the Region tab. They update automatically when you switch indices — anchored to each dataset's last confirmed available date, so users on slow connections never get empty-map errors.",
  coverageLine:
    'MODIS ends late 2025 · CHIRPS ends Feb 2026 · FLDAS ends Jan 2024 · GRACE ends Sep 2024 · TerraClimate ends Dec 2023 · JRC ends Jan 2022',
  highlights: [
    {
      title: 'Dataset-aware anchoring',
      detail:
        'MODIS ends late 2025 · CHIRPS ends Feb 2026 · FLDAS ends Jan 2024 · GRACE ends Sep 2024 · TerraClimate ends Dec 2023 · JRC ends Jan 2022',
    },
    {
      title: 'One-click date setting',
      detail:
        'Click any preset → start and end dates update instantly → click Show on Map — no manual date entry required.',
    },
    {
      title: 'Designed for Afghan users',
      detail:
        'Click any preset → start and end dates update instantly → click Show on Map — no manual date entry required.',
    },
  ],
  examples: [
    {
      id: 'ndvi',
      indexLabel: 'Example — NDVI selected',
      presets: ['1 month', '3 months', '1 year', '3 year'],
      startDate: '2025-11-01',
      endDate: '2025-11-30',
      note: 'MODIS-anchored 1-month window ending 2025-11-30.',
    },
    {
      id: 'pdsi',
      indexLabel: 'PDSI (TerraClimate) selected',
      presets: ['1 year', '3 years', '5 years', '20 years'],
      startDate: '2023-01-01',
      endDate: '2023-12-31',
      note: 'Presets automatically shift to 1 year · 3 years · 5 years · 20 years — anchored to the 2023-12 end date.',
    },
    {
      id: 'gws',
      indexLabel: 'GWS_Anom (GRACE) selected',
      presets: ['3 months', '1 year', '3 years', '5 years'],
      startDate: '2024-07-01',
      endDate: '2024-09-30',
      note: 'GWS_Anom shifts to 3 months · 1 year · 3 years · 5 years anchored to Sep 2024.',
    },
  ] satisfies PlatformPresetExample[],
  comparisonText:
    'Compare vs PDSI (TerraClimate): presets automatically shift to 1 year · 3 years · 5 years · 20 years — anchored to the 2023-12 end date. GWS_Anom shifts to 3 months · 1 year · 3 years · 5 years anchored to Sep 2024.',
};

export const PLATFORM_STEPS = {
  eyebrow: 'How to Use',
  heading: 'Four steps to your first map',
  subtitle:
    'No account required. No installation. Works on any browser including Chrome on Android and Safari on iPhone.',
  steps: [
    {
      step: '1',
      title: 'Open the Platform',
      description:
        'Click Launch Platform above or visit the URL. The platform loads directly — no login, no installation, no Google account needed.',
    },
    {
      step: '2',
      title: 'Select an Index',
      description:
        "Use the search bar (type 'vhi', 'flood', 'spi') or browse by category. Switch to the Region tab and click a Quick Date preset button.",
    },
    {
      step: '3',
      title: 'Show on Map',
      description:
        'Click "Show on Map". Phase 1 (amber) = server computing. Phase 2 (blue) = tiles streaming to your browser. On 256 kbps: 1–2 min for country, 20 sec for province.',
    },
    {
      step: '4',
      title: 'Export & Analyse',
      description:
        'Generate time series charts, compute province rankings, download PNG maps, copy CSV to Excel, or export GeoTIFF for ArcGIS/QGIS.',
    },
  ] satisfies PlatformUsageStep[],
  accessNotice:
    'Professional Registration Required for Access. The platform is open access and free to explore. Structured analysis, custom deliverables, and professional engagements require a service contract.',
};

export const PLATFORM_PRO_SERVICES = {
  eyebrow: 'Professional Services',
  heading: 'The platform is Open Access. Our expertise is not.',
  description:
    'Chashma-Sar is open access to explore. Structured analysis, custom deliverables, and professional engagements — designed for INGOs, UN agencies, development banks, and companies — require a service contract.',
  offerings: [
    {
      id: 'situation-reports',
      title: 'Situation Reports',
      description:
        'Province-level drought, flood, or multi-hazard situation reports. VHI, SPI, WSDI province rankings with maps and trend charts. Ready for cluster submissions or donor briefs.',
      audience: 'INGOs · UN · OCHA',
      actionLabel: 'Contact for pricing',
      icon: 'report',
    },
    {
      id: 'climate-finance',
      title: 'Climate Finance Baselines',
      description:
        'PDSI 20-year trend, groundwater depletion, desertification index, temperature time series — packaged as the "Climate Baseline" chapter for GCF, GEF, or LDCF proposals.',
      audience: 'GCF · GEF · LDCF · ADB · WB',
      actionLabel: 'Contact for pricing',
      icon: 'climate',
    },
    {
      id: 'ews-design',
      title: 'Early Warning System Design',
      description:
        'Index threshold design, alert logic, and integration with existing EWS workflows. MHDC province prioritisation for pre-positioning response. Protocol documentation included.',
      audience: 'UN · Government · ANDMA',
      actionLabel: 'Contact for pricing',
      icon: 'alert',
    },
    {
      id: 'geotiff-gis',
      title: 'GeoTIFF & GIS Data Packages',
      description:
        'Bulk exports of any index for any province, district, or custom polygon. Delivered as GeoTIFF for ArcGIS/QGIS or CSV tables for Excel. Annual or multi-year time series available.',
      audience:
        'INGOs · UN agencies · Development banks · Companies · Climate finance teams',
      actionLabel: 'Contact for pricing',
      icon: 'geotiff',
    },
    {
      id: 'environmental-risk',
      title: 'Environmental Risk Assessment',
      description:
        'Drought, flood, and climate risk assessment for project sites or investment portfolios in Afghanistan. Suitable for ESRS, IFC Performance Standards, and ESG screening frameworks.',
      audience: 'Banks · Private sector · IFC',
      actionLabel: 'Contact for pricing',
      icon: 'risk',
    },
    {
      id: 'research-collaboration',
      title: 'Research Collaboration',
      description:
        'Co-authorship on Afghanistan climate studies. Platform co-citation. Published researcher (ACS ES&T Water, Q1, 2024). National Hazard Atlas of Afghanistan (2020) co-author.',
      audience: 'Universities · Research institutions',
      actionLabel: 'Contact for pricing',
      icon: 'research',
    },
  ] satisfies PlatformServiceOffering[],
};

export const PLATFORM_TEAM_ATTRIBUTION = {
  eyebrow: 'Built By',
  heading: 'Platform Team',
  members: [
    {
      id: 'chashma-sar',
      name: 'Chashma-Sar Consulting Co.',
      role: 'Platform developer and technical lead',
      description:
        'Specialises in water resources, DRR, and satellite intelligence for Central Asia.',
      linkLabel: 'chashma-sar.com',
      href: 'https://chashma-sar.com',
      isExternal: true,
    },
    {
      id: 'gee',
      name: 'Google Earth Engine',
      role: 'Cloud computing infrastructure',
      description:
        'Enables planetary-scale satellite analysis without local hardware. Comparable capability to SERVIR / NASA FIRMS.',
      linkLabel: 'earthengine.google.com',
      href: 'https://earthengine.google.com',
      isExternal: true,
    },
    {
      id: 'rahmani',
      name: 'Sayed Abdul Baset Rahmani, M.Sc.',
      role: 'Platform Director',
      description:
        'Water Resources & DRR Specialist. Published researcher (ACS ES&T Water Q1, 2024). GEE-certified practitioner.',
      linkLabel: 'b.rahmani@chashma-sar.com',
      href: 'mailto:b.rahmani@chashma-sar.com',
      isExternal: false,
    },
    {
      id: 'mssado',
      name: 'MSSADO',
      role: 'Implementation partner',
      description:
        'Afghan civil society organisation working on sustainable development, water, and DRR across 34 provinces.',
      linkLabel: 'mssado.org',
      href: 'https://mssado.org',
      isExternal: true,
    },
  ] satisfies PlatformTeamAttribution[],
};

export const PLATFORM_DOCUMENTATION = {
  eyebrow: 'User Manual',
  heading: 'Platform documentation',
  description:
    'Where rain gauge networks are sparse, ground stations are absent, and field surveys are impossible — satellite intelligence fills the gap. Chashma-Sar provides free, authoritative, actionable data at national scale.',
  interfaceOverviewHeading: 'Interface Overview',
  interfaceOverviewText:
    'Four tabs · Search bar · Map toolbar · Two-phase loading banner · Quick Date Presets · About & Links footer',
  chapters: [
    {
      chapter: 'Chapter 1',
      title: 'Interface Overview',
      summary:
        'Four tabs · Search bar · Map toolbar · Two-phase loading banner · Quick Date Presets · About & Links footer',
    },
    {
      chapter: 'Chapter 2',
      title: 'Index Reference (50 Indices)',
      summary:
        'All 7 categories · Dynamic vs static · Sub-category descriptions · Data sources and coverage limits',
    },
    {
      chapter: 'Chapter 3',
      title: 'Charts & Analysis',
      summary:
        'Time series charts · Pixel charts · Province ranking · District statistics · Split view year comparison',
    },
    {
      chapter: 'Chapter 4',
      title: 'Exporting Data',
      summary:
        'PNG map images · CSV to Excel (step-by-step) · GeoTIFF for ArcGIS / QGIS',
    },
    {
      chapter: 'Chapter 5',
      title: 'Use Case Guides',
      summary:
        'Food security & drought reports (WFP/FAO/OCHA) · Flood early warning · DRR priority assessment · GCF/GEF climate finance evidence',
    },
    {
      chapter: 'Chapter 6 + Appendices',
      title: 'Troubleshooting & Reference',
      summary:
        '8 FAQ entries · Data availability table · Dataset limitations · Citation · Contact · Glossary (40+ terms)',
    },
  ] satisfies PlatformManualChapter[],
  downloadLabel: 'View Manual (PDF)',
};

export const PLATFORM_FINAL_CTA = {
  heading: 'Open the Platform Now',
  description:
    'Professional Registration Required for Access. Free, browser-based, no account needed — satellite intelligence for Afghanistan at your fingertips.',
  launchLabel: 'Launch Platform',
  servicesLabel: 'Request Professional Services',
  facts: [
    'Open Access',
    'No account needed',
    'ERA5 from 1950',
    '400+ districts',
    '50 indices',
  ],
};
