export interface TrainingStat {
  value: string;
  label: string;
  detail: string;
}

export interface TrainingFeatureItem {
  label: string;
  included: boolean;
}

export interface TrainingTier {
  id: 'free' | 'comprehensive' | 'customised';
  tierLabel: string;
  badge?: string;
  name: string;
  duration: string;
  price: string;
  priceSub: string;
  features: TrainingFeatureItem[];
  ctaLabel: string;
  ctaType: 'contact-form' | 'mailto';
  ctaTarget: string;
}

export interface TrainingAudience {
  title: string;
  description: string;
  icon: 'globe' | 'finance' | 'gov' | 'research' | 'data' | 'map';
}

export interface TrainingOutcome {
  number: string;
  title: string;
  description: string;
}

export interface TrainingQuickOption {
  id: string;
  title: string;
  subtitle: string;
  ctaType: 'contact-form' | 'mailto';
  ctaTarget: string;
}

export interface BulletinStat {
  value: string;
  label: string;
}

export interface BulletinChannelLink {
  label: string;
  href: string;
}

export interface BulletinMetric {
  value: string;
  description: string;
}

export interface BulletinArchiveItem {
  issueLabel: string;
  dateBadge: string;
  title: string;
  subtitle: string;
  downloadLabel: string;
  pdfUrl: string;
}

export interface DigitalHighlightCard {
  title: string;
  detail: string;
  icon: 'chart' | 'map' | 'phone' | 'alert';
}

export interface DigitalSystemItem {
  number: string;
  title: string;
  description: string;
}

export interface DigitalTechItem {
  name: string;
  role: string;
}

export interface DigitalProcessStage {
  stage: string;
  title: string;
  description: string;
}

export const TRAINING_PAGE_DATA = {
  eyebrow: 'Hands-On Training',
  title: "Learn to Read Afghanistan's Climate and Water Risk",
  subtitle:
    'Hands-on training on the Chashma-Sar platform: 51 hazard indices (single risk measures) across all 34 provinces. From a free 30-minute introduction to a full two-day practical course.',
  primaryCtaLabel: 'Request to Join — Free',
  primaryCtaTopic: 'Free Platform Overview (30 minutes)',
  secondaryCtaLabel: 'View All Options',
  stats: [
    {
      value: '51',
      label: 'Hazard Indices',
      detail: 'Single risk measures · all categories',
    },
    {
      value: '34',
      label: 'Provinces Covered',
      detail: 'National to district scale',
    },
    {
      value: '30min',
      label: 'Free Introduction',
      detail: 'Platform overview · open to all',
    },
    {
      value: '2 days',
      label: 'Comprehensive Course',
      detail: '10 seats only · most chosen',
    },
  ] satisfies TrainingStat[],
  tutorial: {
    eyebrow: 'See the Platform in Action',
    title: 'Platform Overview | Chashma-Sar Training',
    thumbnailSrc: '/assets/training/tutorial-dust-storm.jpg',
    thumbnailAlt:
      'Platform tutorial — 5-day dust storm forecast animation on the Chashma-Sar platform',
    videoUrl: 'https://www.youtube.com/watch?v=SaS0ANcT1SU',
    tag: 'Tutorial · Dust Storm Forecast',
    heading: 'See the Platform in Action',
    description:
      'An introductory training on the Chashma-Sar Afghanistan Multi-Hazard Climate and Water Intelligence Platform, recorded on 17 August 2026.',
    channelNote:
      'More tutorials are on our YouTube channel. New videos are added as the platform grows. Each tutorial is designed to be practical and immediately applicable to your work.',
    channelCtaLabel: 'Explore All Tutorials on YouTube',
    channelUrl: 'https://www.youtube.com/@Chashma-Sar',
  },
  optionsSection: {
    eyebrow: 'Training Options',
    heading:
      'Whether you want a quick overview or deep practical skills, there is an option for you and your team.',
    description:
      'Choose the format that fits your goals — from a free 30-minute live session to a comprehensive 2-day practical course, or a fully customised programme for your team.',
    tiers: [
      {
        id: 'free',
        tierLabel: 'Free',
        name: 'Platform Overview',
        duration: '30 minutes · open to all',
        price: 'FREE',
        priceSub: 'No cost · no commitment',
        features: [
          { label: 'Live online session', included: true },
          { label: 'Platform overview', included: true },
          { label: '15-question quiz', included: true },
          { label: 'Digital certificate', included: true },
          { label: 'You build the maps yourself', included: false },
          { label: 'All hazard workflows', included: false },
          { label: 'Export for your reports', included: false },
          { label: 'A report you can submit', included: false },
          { label: 'Evidence for proposals', included: false },
          { label: 'Small group, few seats', included: false },
          { label: 'Your provinces and indicators', included: false },
          { label: 'Your dates and format', included: false },
        ],
        ctaLabel: 'Request to Join',
        ctaType: 'contact-form',
        ctaTarget: 'Free Platform Overview (30 minutes)',
      },
      {
        id: 'comprehensive',
        tierLabel: 'Most Chosen',
        badge: 'Most Chosen',
        name: 'Comprehensive',
        duration: '2 days · 10 seats only',
        price: 'Contact for Price',
        priceSub: 'Limited seats · high demand',
        features: [
          { label: 'Live online session', included: true },
          { label: 'Platform overview', included: true },
          { label: '15-question quiz', included: true },
          { label: 'Digital certificate', included: true },
          { label: 'You build the maps yourself', included: true },
          { label: 'All hazard workflows', included: true },
          { label: 'Export for your reports', included: true },
          { label: 'A report you can submit', included: true },
          { label: 'Evidence for proposals', included: true },
          { label: 'Small group, few seats', included: true },
          { label: 'Your provinces and indicators', included: false },
          { label: 'Your dates and format', included: false },
        ],
        ctaLabel: 'Request Details',
        ctaType: 'contact-form',
        ctaTarget: 'Comprehensive Training Course (2 days · 10 seats)',
      },
      {
        id: 'customised',
        tierLabel: 'For Your Team',
        name: 'Customised',
        duration: 'On request',
        price: 'On Request',
        priceSub: "Tailored to your team's needs",
        features: [
          { label: 'Live online session', included: true },
          { label: 'Platform overview', included: true },
          { label: '15-question quiz', included: true },
          { label: 'Digital certificate', included: true },
          { label: 'You build the maps yourself', included: true },
          { label: 'All hazard workflows', included: true },
          { label: 'Export for your reports', included: true },
          { label: 'A report you can submit', included: true },
          { label: 'Evidence for proposals', included: true },
          { label: 'Small group, few seats', included: true },
          { label: 'Your provinces and indicators', included: true },
          { label: 'Your dates and format', included: true },
        ],
        ctaLabel: 'Contact Us',
        ctaType: 'mailto',
        ctaTarget: 'mailto:info@chashma-sar.com',
      },
    ] satisfies TrainingTier[],
    compareNote:
      'All training options include a live online session, platform overview, 15-question quiz, and a digital certificate upon completion. The Comprehensive and Customised options additionally include hands-on map building, all hazard workflows, report-ready export functions, and evidence packages suitable for humanitarian proposals and funding applications.',
  },
  whoSection: {
    eyebrow: 'Who Is It For',
    heading: 'Built for Practitioners Working in Afghanistan',
    audiences: [
      {
        title: 'UN Agencies & INGOs',
        description:
          'OCHA, WFP, FAO, UNICEF, UNDP cluster coordinators and field staff who need hazard maps for situation reports, needs assessments, and emergency response planning.',
        icon: 'globe',
      },
      {
        title: 'Climate Finance Teams',
        description:
          'GCF, GEF, LDCF, ADB, and World Bank project developers who need satellite-based climate baselines and risk evidence packages for proposal development.',
        icon: 'finance',
      },
      {
        title: 'Government & ANDMA',
        description:
          'Afghan national and provincial government staff, ANDMA disaster management officers, and NEPA environmental analysts who monitor hazard conditions across provinces.',
        icon: 'gov',
      },
      {
        title: 'Researchers & Academia',
        description:
          'Afghan and international researchers studying climate change, water resources, food security, or displacement who need free, high-quality satellite data for analysis.',
        icon: 'research',
      },
      {
        title: 'M&E & Data Professionals',
        description:
          'Monitoring and evaluation teams, information managers, and data analysts who need to incorporate hazard indices into programme reporting and indicator frameworks.',
        icon: 'data',
      },
      {
        title: 'GIS & IM Specialists',
        description:
          'Information management and GIS professionals who want to expand their satellite data repertoire with 51 validated hazard indices without complex software installation.',
        icon: 'map',
      },
    ] satisfies TrainingAudience[],
  },
  learnSection: {
    eyebrow: 'What You Will Learn',
    heading: 'Practical Skills You Can Use Immediately',
    outcomes: [
      {
        number: '01',
        title: 'Navigate the Platform',
        description:
          'Master the four-tab interface, search for indices by name or category, and understand the difference between dynamic hazard layers and static terrain layers.',
      },
      {
        number: '02',
        title: 'Build Drought & Flood Maps',
        description:
          'Generate VHI, SPI-3, MNDWI, and AHP composite maps for any province or district. Use smart date presets to avoid empty-map errors on slow connections.',
      },
      {
        number: '03',
        title: 'Analyse Trends Over Time',
        description:
          'Create time series charts, compare years side-by-side, run province ranking tables, and compute district-level statistics for multi-year climate trend analysis.',
      },
      {
        number: '04',
        title: 'Export for Reports & Proposals',
        description:
          'Download PNG maps, copy CSV tables to Excel, and export GeoTIFF rasters for ArcGIS or QGIS. Format outputs ready for cluster submissions and donor reports.',
      },
    ] satisfies TrainingOutcome[],
  },
  registrationSection: {
    eyebrow: 'Get Started',
    sectionTitle: 'Request Training',
    heading: 'Start with the Free 30-Minute Session',
    paragraphs: [
      'The free Platform Overview is the fastest way to see what Chashma-Sar can do for your work. In 30 minutes you will cover the interface, explore live hazard maps, and complete a quiz to earn your digital certificate — at no cost, with no commitment.',
      'Ready to go deeper? The Comprehensive 2-day course gives you hands-on map-building across all hazard workflows, report-ready exports, and evidence packages suitable for humanitarian proposals. Only 10 seats per cohort.',
    ],
    highlights: [
      'Live online session — no travel required',
      'Platform overview across all 51 hazard indices',
      '15-question quiz with instant results',
      'Digital certificate upon completion',
      'No software installation — browser-based',
      'Works on 256 kbps connections',
    ],
    chooseTitle: 'Choose Your Training',
    chooseSubtitle:
      "Select the option that matches your goals and your team's needs.",
    quickOptions: [
      {
        id: 'quick-free',
        title: 'Free Platform Overview',
        subtitle: '30 minutes · live online · open to all · free',
        ctaType: 'contact-form',
        ctaTarget: 'Free Platform Overview (30 minutes)',
      },
      {
        id: 'quick-comp',
        title: 'Comprehensive Course',
        subtitle: '2 days · 10 seats · hands-on · contact for price',
        ctaType: 'contact-form',
        ctaTarget: 'Comprehensive Training Course (2 days · 10 seats)',
      },
      {
        id: 'quick-custom',
        title: 'Customised Team Training',
        subtitle: 'Your provinces · your dates · your format · on request',
        ctaType: 'mailto',
        ctaTarget:
          'mailto:info@chashma-sar.com?subject=Customised%20Training%20Request',
      },
    ] satisfies TrainingQuickOption[],
  },
};

export const BULLETINS_PAGE_DATA = {
  eyebrow: 'Chashma-Sar · Multi-Hazard Intelligence',
  title: 'Afghanistan Bulletins',
  subtitle:
    'Bi-weekly satellite-based flood, drought, and groundwater bulletins covering all 34 provinces and 400+ districts. Built on NASA, ECMWF, and ESA data — free, open, and independent.',
  stats: [
    { value: '9', label: 'Issues Published' },
    { value: '16', label: 'Day Frequency' },
    { value: '51', label: 'Satellite Indices' },
    { value: '34', label: 'Provinces Covered' },
  ] satisfies BulletinStat[],
  subscription: {
    title: 'Subscribe for Public Bulletins',
    description:
      'Receive every bulletin automatically — follow our channels for instant alerts when new bulletins or emergency briefs are published.',
    channels: [
      { label: 'Telegram', href: 'https://t.me/chashmasar' },
      {
        label: 'WhatsApp',
        href: 'https://whatsapp.com/channel/0029Vb7okUP3LdQOZl4NhD2C',
      },
      {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/sayed-abdul-baset-rahmani-01a912b4/',
      },
    ] satisfies BulletinChannelLink[],
    subscribeLabel: 'Subscribe',
    subscribeUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLSeBHuOspnZ1NcuSI98Alg9JUl0V3-A24rvWiwAgrSNOHLhrNA/viewform',
  },
  latestIssue: {
    eyebrow: 'Latest Issue',
    heading: 'Afghanistan Multi-Hazard Climate & Water Intelligence Bulletin',
    badgeLeft: 'Latest · Issue #9',
    badgeRight: 'ISSUE #9 · October 2026',
    subheading:
      'Afghanistan Multi-Hazard Climate & Water Intelligence Bulletin',
    summary:
      "A new water year started on 1 October, and it opens under a very strong El Niño (a warming of the tropical Pacific Ocean that shifts rain patterns worldwide). NOAA reported on 8 October that El Niño is still strengthening, with an 83% chance that October-December 2026 becomes the strongest event since 1950. For Afghanistan this raises the chance of a wetter than normal winter and spring. It does not guarantee it. On the ground, the country enters the new water year divided. 10 provinces in the north and west-central highlands (Samangan, Balkh, Ghor, Sare-Pul, Faryab, Uruzgan, Kunduz, Bamyan, Jawzjan, Badghis) recorded a severe to extreme summer rain deficit. 12 provinces in the east and northeast, from Kapisa to Kunar, stayed extremely wet. The heat season is over: no province reaches 38°C. Autumn rain is arriving in the east, led by Kunar at 21.3 mm and Nangarhar at 18.6 mm, and 12 eastern districts are forecast 25 mm or more on ground that is already very wet. The deficit provinces get only 0.4 to 4 mm. Plan for both outcomes: sow and manage water as if the dry conditions continue, and prepare flood defences as if the wet winter arrives.",
    metrics: [
      { value: '10', description: 'provinces need action now' },
      {
        value: '83%',
        description: 'chance of a record-strength El Niño in Oct-Dec 2026',
      },
      {
        value: '12',
        description:
          'districts forecast 25 mm of rain or more, in Nangarhar, Kunar, Nuristan and Badakhshan',
      },
      {
        value: '0',
        description: 'provinces reach 38°C, down from 5 in Issue #8',
      },
    ] satisfies BulletinMetric[],
    downloadLabel: 'View (#9) — English (PDF)',
    downloadUrl: 'https://chashma-sar.com/documents/issue-9.pdf',
    editionFooter: 'Issue #9 · October 2026 · 34 Provinces · Free Public Edition',
  },
  emergencyBulletin: {
    tag: 'Emergency',
    date: 'April 3, 2026',
    heading: 'Emergency Flash Bulletin · April 3, 2026',
    title: 'District-Level Flood Alert — East & South Afghanistan',
    description:
      'Urgent district-level flood alert for eastern and southern Afghanistan. Immediate action recommended for humanitarian responders and affected communities.',
    downloads: [
      {
        label: 'View — English (PDF)',
        href: 'https://chashma-sar.com/documents/emergency.pdf',
        isRtl: false,
      },
      {
        label: 'مشاهده — فارسی / دری (PDF)',
        href: 'https://chashma-sar.com/documents/emergency-farsi.pdf',
        isRtl: true,
      },
    ],
  },
  archive: {
    eyebrow: 'Archive',
    heading: 'All Published Issues',
    issues: [
      {
        issueLabel: 'Issue #8',
        dateBadge: 'Sep 2026',
        title:
          'Afghanistan Multi-Hazard Climate & Water Intelligence Bulletin',
        subtitle: 'Issue #8 · July 2026',
        downloadLabel: 'View (#8) — English (PDF)',
        pdfUrl: 'https://chashma-sar.com/documents/issue-8.pdf',
      },
      {
        issueLabel: 'Issue #7',
        dateBadge: 'July 2026',
        title:
          'Afghanistan Multi-Hazard Climate & Water Intelligence Bulletin',
        subtitle: 'Issue #7 · July 2026',
        downloadLabel: 'View (#7) — English (PDF)',
        pdfUrl: 'https://chashma-sar.com/documents/issue-7.pdf',
      },
      {
        issueLabel: 'Issue #6',
        dateBadge: 'July 2026',
        title:
          'Afghanistan Multi-Hazard Climate & Water Intelligence Bulletin',
        subtitle: 'Issue #6 · July 2026',
        downloadLabel: 'View (#6) — English (PDF)',
        pdfUrl: 'https://chashma-sar.com/documents/issue-6.pdf',
      },
      {
        issueLabel: 'Issue #5',
        dateBadge: 'June 2026',
        title:
          'Afghanistan Multi-Hazard Climate & Water Intelligence Bulletin',
        subtitle: 'Issue #5 · June 2026 — Drought Outlook & Forecast Model',
        downloadLabel: 'View (#5) — English (PDF)',
        pdfUrl: 'https://chashma-sar.com/documents/issue-5.pdf',
      },
      {
        issueLabel: 'Issue #4',
        dateBadge: 'May 2026',
        title:
          'Afghanistan Multi-Hazard Climate & Water Intelligence Bulletin',
        subtitle: 'Issue #4 · May 2026',
        downloadLabel: 'View (#4) — English (PDF)',
        pdfUrl: 'https://chashma-sar.com/documents/issue-4.pdf',
      },
      {
        issueLabel: 'Issue #3',
        dateBadge: 'June 2026',
        title:
          'Afghanistan Multi-Hazard Climate & Water Intelligence Bulletin',
        subtitle: 'Issue #3 · June 2026',
        downloadLabel: 'View (#3) — English (PDF)',
        pdfUrl: 'https://chashma-sar.com/documents/issue-3.pdf',
      },
      {
        issueLabel: 'Issue #2',
        dateBadge: 'April 2026',
        title:
          'Afghanistan Multi-Hazard Climate & Water Intelligence Bulletin',
        subtitle: 'Issue #2 · April 2026',
        downloadLabel: 'View (#2) — English (PDF)',
        pdfUrl: 'https://chashma-sar.com/documents/issue-2.pdf',
      },
      {
        issueLabel: 'Issue #1',
        dateBadge: 'April 2, 2026',
        title:
          'Afghanistan Multi-Hazard Climate & Water Intelligence Bulletin',
        subtitle: 'Issue #1 · April 2, 2026 — First edition',
        downloadLabel: 'View (#1) — English (PDF)',
        pdfUrl: 'https://chashma-sar.com/documents/issue-1.pdf',
      },
    ] satisfies BulletinArchiveItem[],
  },
};

export const DIGITAL_SOLUTIONS_DATA = {
  eyebrow: 'Software and Information Systems',
  title: 'Dashboards, Web Maps and Data Systems',
  subtitle:
    'Our in-house development team builds the digital tools that turn field data into decisions: live dashboards, web GIS portals, offline mobile forms and information systems for organisations working in Afghanistan and the region.',
  primaryCtaLabel: 'Request a Proposal',
  secondaryCtaLabel: 'See What We Built',
  highlights: [
    {
      title: 'Live Dashboards',
      detail: 'KoboToolbox / ODK integrated — updates itself automatically',
      icon: 'chart',
    },
    {
      title: 'Web GIS Portals',
      detail: 'Project maps with hazard overlays for coordination & donors',
      icon: 'map',
    },
    {
      title: 'Mobile Data Collection',
      detail: 'Offline-first, Dari & Pashto, on basic Android phones',
      icon: 'phone',
    },
    {
      title: 'Hazard Data Portals',
      detail: 'Your branding, your layers, your users — fully handed over',
      icon: 'alert',
    },
  ] satisfies DigitalHighlightCard[],
  systemsSection: {
    eyebrow: 'What We Build',
    heading: 'Six systems most organisations need',
    description:
      'You already have the projects, the staff and the field data. What is usually missing is the system that holds it together and shows it clearly to management, to your cluster and to your donor.',
    systems: [
      {
        number: '01',
        title: 'Live dashboards for reporting',
        description:
          'We connect your existing survey tools such as KoboToolbox or ODK to a dashboard that updates itself, so monthly and donor reporting stops being a manual Excel job.',
      },
      {
        number: '02',
        title: 'Web GIS portals and project maps',
        description:
          'An online map showing where your project works, which communities are covered and which areas are exposed to drought, flood or landslide. Built for coordination meetings and donor visits.',
      },
      {
        number: '03',
        title: 'Mobile data collection',
        description:
          'Forms that work offline, meaning the enumerator needs no internet in the village and the data syncs later. Dari, Pashto and English, on basic Android phones.',
      },
      {
        number: '04',
        title: 'Project and indicator tracking systems',
        description:
          'One place for activities, targets, achievements, distribution records and documents, with separate access for field, provincial and country office staff.',
      },
      {
        number: '05',
        title: 'Your own hazard data portal',
        description:
          'A map and hazard data portal installed under your organisation name, with your layers, your branding and your users. We build, install, train and hand over. You own the system.',
      },
      {
        number: '06',
        title: 'Websites built for low bandwidth',
        description:
          'Fast, light, bilingual websites that open properly on a slow connection in a provincial office, not only on office internet in a capital city.',
      },
    ] satisfies DigitalSystemItem[],
  },
  technologySection: {
    eyebrow: 'Technology',
    heading: 'What we work with',
    description:
      'Standard, open and maintainable technology, so your system does not depend on one vendor after handover.',
    technologies: [
      { name: 'KoboToolbox / ODK', role: 'Survey data integration' },
      { name: 'PostgreSQL / PostGIS', role: 'Spatial databases' },
      { name: 'Leaflet / Mapbox', role: 'Web mapping' },
      { name: 'Google Earth Engine', role: 'Satellite analysis' },
      { name: 'Power BI / custom web', role: 'Dashboards' },
      { name: 'Android', role: 'Offline field applications' },
      { name: 'QGIS / ArcGIS', role: 'Spatial data preparation' },
      { name: 'Python / JavaScript', role: 'Processing and automation' },
    ] satisfies DigitalTechItem[],
  },
  industrySection: {
    eyebrow: 'Industry and Commercial',
    heading: 'For engineering, mining, energy and infrastructure clients',
    description:
      'We also support private sector clients who need environmental data integrated with their operational and investment decisions across Afghanistan and the region.',
    points: [
      'Site screening reports covering terrain, water availability, seismic setting and hazard exposure for a licence area or a proposed plant.',
      'Flood and landslide screening for factories, roads, canals, substations and solar farms, for use in design, siting and insurance decisions.',
      'Operational dashboards for companies watching several sites at once: water levels, weather risk, dust conditions and asset status on one screen.',
    ],
  },
  processSection: {
    eyebrow: 'Process',
    heading: 'How we work',
    description: 'Four stages, fixed scope, written at every step.',
    stages: [
      {
        stage: 'Stage 1',
        title: 'Scoping call',
        description:
          'Thirty to forty five minutes. We ask what decision the system must support and who will use it. No cost.',
      },
      {
        stage: 'Stage 2',
        title: 'Written proposal',
        description:
          'Scope, deliverables, timeline, team and budget in one document your procurement office can process.',
      },
      {
        stage: 'Stage 3',
        title: 'Build with review points',
        description:
          'You see working versions at agreed stages, so corrections happen early instead of at handover.',
      },
      {
        stage: 'Stage 4',
        title: 'Handover and training',
        description:
          'Documentation, source files, admin access and staff training, with an optional support agreement.',
      },
    ] satisfies DigitalProcessStage[],
  },
  dataResponsibility: {
    heading: 'Data responsibility',
    statement:
      'We do not sell data about communities, and we do not build systems that hold personal data of affected people as a commercial product. Where a client system must store sensitive information, the client keeps full ownership and control of the database.',
  },
  planningSection: {
    eyebrow: 'Planning a System',
    heading: 'Planning a system this year?',
    description:
      'Send a short message describing your organisation, the problem and your timeline. Our team responds with a tailored proposal within 48 hours, in English or Dari.',
    ctaLabel: 'Request a Proposal',
    email: 'info@chashma-sar.com',
  },
};
