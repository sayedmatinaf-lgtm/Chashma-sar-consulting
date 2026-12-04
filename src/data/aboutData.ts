export interface DetailedTeamMember {
  id: string;
  name: string;
  role: string;
  credentials: string;
  domain: string;
  bioParagraphs: string[];
  areas: string[];
  photoSrc: string;
  photoAlt: string;
  linkedinUrl?: string;
  email?: string;
  isFeatured?: boolean;
}

export interface DetailedProjectMeta {
  label: string;
  value: string;
  icon: 'doc' | 'calendar' | 'layers' | 'building' | 'map';
}

export interface DetailedProjectItem {
  id: string;
  categoryLine: string;
  status: string;
  title: string;
  description: string;
  region: string;
  focus: string;
  imageSrc: string;
  imageAlt: string;
  secondaryImageSrc?: string;
  secondaryImageAlt?: string;
  meta: DetailedProjectMeta[];
  accessUrl?: string;
  accessLabel?: string;
  publicationUrl?: string;
  publicationLabel?: string;
}

export interface ResearchMethodItem {
  title: string;
  description: string;
  icon: 'map' | 'compass' | 'clipboard' | 'mic' | 'users' | 'thermometer';
}

export interface PublicationItem {
  number: string;
  venue: string;
  title: string;
  authors: string;
  description: string;
  externalUrl?: string;
  externalLabel?: string;
}

export const ABOUT_OVERVIEW = {
  eyebrow: "Afghanistan's Premier Consultancy",
  title: 'About Chashma-Sar',
  lead: "Chashma-Sar operates Afghanistan's multi-hazard climate and water intelligence platform — 51 satellite-based indices covering all 34 provinces and 400+ districts. We deliver climate vulnerability assessments, disaster risk reduction, water resources management, hydrological modelling, and remote sensing analysis for UN agencies, INGOs, government, and the private sector.",
  secondaryLead:
    'Evidence-based engineering, climate intelligence, and spatial analysis across all 34 provinces of Afghanistan.',
  registrationLine:
    'Officially Registered — Ministry of Industry and Commerce, Afghanistan · License #98486 · TIN: 9027757989',
  headquarters: 'Imam Fakhr St., Herat City, Afghanistan',
  email: 'info@chashma-sar.com',
  phone: '+93 796 645 685',
};

export const WHY_CHASHMA_SAR_DETAILS = [
  {
    id: 'crisis-leadership',
    title: 'Crisis-Tested Leadership',
    summary:
      'Multidisciplinary leadership delivering operational climate, water, and engineering decisions under complex field conditions.',
    detail:
      'When Afghanistan faces its greatest environmental challenges, organizations turn to Chashma-Sar for solutions that work in complex operational environments.',
    icon: 'shield' as const,
  },
  {
    id: 'academic-policy',
    title: 'Academic-Policy Integration',
    summary:
      'Rigorous peer-grounded research translated directly into actionable guidance for UN agencies, INGOs, and public institutions.',
    detail:
      'From university leadership to government advisory roles to international research partnerships — bridging academic excellence with practical policy implementation.',
    icon: 'layers' as const,
  },
  {
    id: 'media-validated',
    title: 'Media-Validated Expertise',
    summary:
      "Recognized technical insight on Afghanistan's climate stress, river basins, and disaster preparedness.",
    detail:
      "Recognized by VoA, The Guardian, RFE/RL, Afghanistan International TV, ToloNews, and 35+ media outlets as Afghanistan's leading voice on climate and environmental issues.",
    icon: 'radio' as const,
  },
  {
    id: 'proven-training',
    title: 'Proven Training Impact',
    summary:
      'Structured GIS, hydrology, and disaster risk capacity building that strengthens local technical teams.',
    detail:
      "Building Afghanistan's technical capacity through partnerships with iMMAP, UNDP, and leading humanitarian organizations — training 200+ professionals.",
    icon: 'graduation' as const,
  },
];

export const TEAM_PAGE_META = {
  eyebrow: 'Our People',
  title: 'Expert Leadership Team',
  subtitle:
    "A multidisciplinary team of water engineers, climate scientists, GIS specialists, hydrologists, structural engineers, and urban planners — united by a commitment to evidence-based solutions for Afghanistan's most critical environmental challenges.",
  homeSubheading:
    'Specialists uniting hydrology, GIS, remote sensing, urban planning, structural engineering, and research management.',
  stats: [
    {
      value: '7',
      label: 'Core Specialists',
      detail: 'Water · GIS · Climate · Engineering',
    },
    {
      value: '200+',
      label: 'Professionals Trained',
      detail: 'iMMAP · UNDP · humanitarian partners',
    },
    {
      value: '400+',
      label: 'Media Interviews',
      detail: 'VoA · Guardian · RFE/RL · ToloNews',
    },
    {
      value: '34',
      label: 'Provinces',
      detail: 'Nationwide field coverage',
    },
  ],
  partnershipsHeading: "Organizations We've Worked With",
  partnerships: [
    { name: 'iMMAP', role: 'Information Management' },
    { name: 'UNDP', role: 'Development Programme' },
    { name: 'OCHA', role: 'Humanitarian Affairs' },
    { name: 'TLO', role: 'The Liaison Office' },
    { name: 'ADAO', role: 'Afghan Development Organization' },
    { name: 'NEPA', role: 'National Environmental Protection Agency' },
    { name: 'HBS', role: 'Research Partner' },
    { name: 'ANDMA', role: 'Disaster Management Authority' },
  ],
  mediaHeading: "Afghanistan's Leading Voice on Climate",
  mediaDescription:
    'Recognized by national and international media as Afghanistan’s leading voice on climate change, water resources, and disaster risk. Our president has given over 400 interviews to outlets across the globe.',
  mediaOutlets: [
    'VoA (Voice of America)',
    'The Guardian',
    'RFE/RL',
    'Afghanistan International TV',
    'ToloNews',
    '+ 35 more outlets',
  ],
};

export const DETAILED_TEAM: DetailedTeamMember[] = [
  {
    id: 'rahmani',
    name: 'Eng. Sayed Abdul Baset Rahmani',
    role: 'President & Founder',
    credentials: 'Water Resources & DRR Specialist · M.Sc. Water Engineering',
    domain: 'Executive Leadership · Engineering & Disaster Resilience',
    isFeatured: true,
    bioParagraphs: [
      "Master's in Water Engineering. Former Senior Advisor at the State Ministry for Disaster Management. Published researcher in ACS ES&T Water (Q1, 2024). Google Earth Engine certified practitioner. University department head and academic leader with 12+ years of expertise in water resources, disaster risk reduction, climate change, and satellite intelligence for Central Asia.",
      "Recognized by VoA, The Guardian, RFE/RL, Afghanistan International TV, ToloNews, and 35+ media outlets as Afghanistan's leading voice on climate and environmental issues. Director of Afghanistan's only open-access multi-hazard satellite intelligence platform. Platform Director for the Chashma-Sar GEE Platform built on NASA, ECMWF, and ESA data.",
      '400+ national/international media interviews.',
    ],
    areas: [
      'Water Resources Management',
      'Disaster Risk Reduction',
      'Climate Vulnerability',
      'Google Earth Engine',
      'Hydrological Modeling',
      'Policy Advisory',
      'Remote Sensing',
      'Research & Publication',
    ],
    photoSrc: '/assets/team/baset-rahmani.jpg',
    photoAlt: 'Eng. Sayed Abdul Baset Rahmani',
    linkedinUrl:
      'https://www.linkedin.com/in/sayed-abdul-baset-rahmani-01a912b4/',
    email: 'b.rahmani@chashma-sar.com',
  },
  {
    id: 'loodin',
    name: 'Dr. Najibullah Loodin, PMP',
    role: 'Sr. Research Consultant',
    credentials: 'PhD Water Management · Texas A&M · PMP Certified',
    domain: 'Research Strategy · Water Policy & Project Management',
    bioParagraphs: [
      "PhD in Water Management from Texas A&M University and PMP certified project management professional. Expert in transboundary water management and policy development for Afghanistan and Central Asia. Brings international research and policy advisory experience to Chashma-Sar's most complex water resources engagements.",
    ],
    areas: [
      'Transboundary Water',
      'Policy Development',
      'Project Management',
      'Water Resources',
    ],
    photoSrc: '/assets/team/najibullah-loodin.jpg',
    photoAlt: 'Dr. Najibullah Loodin',
    linkedinUrl: 'https://www.linkedin.com/in/najibullah-l-a6bbb699/',
  },
  {
    id: 'rahim',
    name: 'Aenuddien Rahim',
    role: 'GIS & Remote Sensing Specialist',
    credentials: 'Bachelor in Geological Engineering',
    domain: 'Satellite Indices · Spatial Modeling & Earth Observation',
    bioParagraphs: [
      "Remote Sensing, GIS, Information Management, environmental and natural risk assessment, data analysis, visualization, and infographics. Provides spatial intelligence underpinning Chashma-Sar's hazard mapping, groundwater analysis, and multi-hazard bulletin production across all 34 provinces.",
    ],
    areas: [
      'Remote Sensing',
      'GIS',
      'Risk Assessment',
      'Data Visualization',
      'Infographics',
    ],
    photoSrc: '/assets/team/aenuddien-rahim.jpg',
    photoAlt: 'Aenuddien Rahim',
  },
  {
    id: 'fatah',
    name: 'Sayed Ab. Fatah',
    role: 'Hydrology & GIS Specialist',
    credentials: 'Bachelor in Water and Environmental Engineering',
    domain: 'Watershed Hydrology · Basin Mapping & Spatial Analysis',
    bioParagraphs: [
      "GIS and remote sensing, disaster risk reduction, hydrology, hydraulic structures, and graphic design. Core contributor to Chashma-Sar's hydrological modeling outputs, flood mapping, and disaster preparedness assessments serving UN agencies and humanitarian organizations across Afghanistan.",
    ],
    areas: ['GIS', 'Hydrology', 'DRR', 'Hydraulic Structures', 'Graphic Design'],
    photoSrc: '/assets/team/fatah.png',
    photoAlt: 'Sayed Ab. Fatah',
  },
  {
    id: 'mirzahi',
    name: 'Shakib Mirzahi',
    role: 'Urban Planning & GIS Specialist',
    credentials:
      'Bachelor Urban Planning · Advanced Diploma Research Data Management',
    domain: 'Urban Resilience · Land-Use & Spatial Planning',
    bioParagraphs: [
      "Spatial analysis and community surveys. Combines urban planning expertise with advanced research data management skills to deliver community-level vulnerability assessments, settlement mapping, and participatory GIS surveys — critical for Chashma-Sar's gender-sensitive climate research programmes.",
    ],
    areas: [
      'Urban Planning',
      'Spatial Analysis',
      'Community Surveys',
      'Research Data Management',
    ],
    photoSrc: '/assets/team/shakib-mirzahi.jpg',
    photoAlt: 'Shakib Mirzahi',
  },
  {
    id: 'obaid',
    name: 'Dr. Samim Obaid',
    role: 'Water Supply & Infrastructure Specialist',
    credentials: 'PhD Civil Engineering · Bachelor of Geology',
    domain: 'Water Supply Systems · Civil & Hydraulic Infrastructure',
    bioParagraphs: [
      "PhD in Civil Engineering with a Bachelor of Geology, specializing in GIS, Remote Sensing, and environmental risk assessment for water and mining infrastructure. Brings deep technical expertise in water supply infrastructure design, geological assessment, and environmental risk evaluation to Chashma-Sar's engineering portfolio.",
    ],
    areas: [
      'Civil Engineering',
      'GIS',
      'Remote Sensing',
      'Water Infrastructure',
      'Geology',
    ],
    photoSrc: '/assets/team/samim-obaid.png',
    photoAlt: 'Dr. Samim Obaid',
    linkedinUrl: 'https://www.linkedin.com/in/samim-obaid-b52b80230',
  },
];

export const PROJECTS_PAGE_META = {
  eyebrow: 'Our Work',
  title: 'Featured Project Portfolio',
  subtitle:
    "From climate-induced displacement research spanning six provinces to groundwater mapping of the Hari-Rud basin — Chashma-Sar delivers evidence that informs policy, funds humanitarian response, and reaches Afghan communities in their own language.",
  homeSubheading:
    'Selected research, basin-scale GIS mapping, and bilingual technical publications.',
  stats: [
    { value: '1453', label: 'Household Surveys' },
    { value: '9', label: 'Provinces Studied' },
    { value: '60', label: 'Expert Interviews' },
    { value: '2', label: 'Languages Published' },
  ],
  focusHeading: 'Research & Water-Management Focus',
  focusItems: [
    {
      title: 'Applied Research',
      description:
        'Evidence-based studies on climate, water, and environmental challenges in Afghanistan.',
      icon: 'layers' as const,
    },
    {
      title: 'Water-Management Solutions',
      description:
        'GIS- and data-driven assessments to support sustainable water resource management.',
      icon: 'droplet' as const,
    },
  ],
};

export const DETAILED_PROJECTS: DetailedProjectItem[] = [
  {
    id: 'climate-women-children',
    categoryLine: 'Climate Vulnerability · Gender · Current Research · TLO & HBS',
    status: 'Complete',
    title: 'Research on the Impact of Climate Change on Women and Children',
    description:
      "Investigating climate change impacts on women and children in Logar and Wardak provinces, Afghanistan. The 3-month study (September 9 – December 10, 2025) addresses critical knowledge gaps concerning climate-induced vulnerabilities among Afghanistan's most at-risk populations within the current complex cultural and governance context.",
    region: 'Logar and Wardak provinces, Afghanistan',
    focus: 'Climate Vulnerability Assessment · Social & Gender Resilience',
    imageSrc: '/assets/projects/impact-women-children.png',
    imageAlt: 'Impact of Climate Change on Women and Children study preview',
    secondaryImageSrc: '/assets/projects/climate-change-impact.jpg',
    secondaryImageAlt:
      'Study area map — Research on the Impact of Climate Change on Women and Children',
    meta: [
      {
        label: 'Study',
        value: 'HBS & TLO Climate-Migration Study (Client: TLO & HBS)',
        icon: 'doc',
      },
      {
        label: 'Provinces',
        value: 'Logar, Wardak',
        icon: 'map',
      },
      {
        label: 'Timeline',
        value: 'September 9 – December 10, 2025 (Start: Sep 2025 / Jan 2025)',
        icon: 'calendar',
      },
      {
        label: 'Field Data',
        value: 'Surveys: 400 households · FGDs: 4',
        icon: 'layers',
      },
    ],
    accessUrl:
      'https://tloafghanistan.org/impact-of-climate-change-on-women-children-logar-maidan-wardak-afghanistan/',
    accessLabel: 'Access Research',
  },
  {
    id: 'climate-migration',
    categoryLine: 'Climate Migration · Displacement',
    status: 'Complete',
    title: 'Impacts of Climate Change on Migration and Internal Displacement',
    description:
      'This comprehensive climate-induced displacement study spans six provinces in southwestern Afghanistan, incorporating 675 household surveys, 30 expert interviews, 6 focus group discussions, and extensive environmental analysis to examine climate-migration patterns. Funded by The Liaison Office (TLO) and published in ACS ES&T Water (Q1 journal, 2024).',
    region: 'Six provinces in southwestern Afghanistan',
    focus: 'Climate Migration · Household & Environmental Analysis',
    imageSrc: '/assets/projects/climate-migration.png',
    imageAlt: 'Climate-Induced Displacement Study',
    meta: [
      { label: 'Funder', value: 'TLO', icon: 'building' },
      { label: 'Surveys', value: '675 households', icon: 'layers' },
      { label: 'Interviews', value: '30 experts', icon: 'doc' },
      { label: 'FGDs', value: '6', icon: 'layers' },
    ],
    accessUrl: 'https://tloafghanistan.org/1611-2/',
    accessLabel: 'Access Research',
    publicationUrl:
      'https://afpak.boell.org/en/2025/03/06/impacts-climate-change-migration-and-internal-displacement',
    publicationLabel: 'Read Report',
  },
  {
    id: 'harirud-groundwater',
    categoryLine: 'Groundwater · GIS · AHP · ADAO Groundwater Mapping',
    status: 'Complete',
    title: 'Groundwater Potential Zone Mapping for L-Hari-Rud River Basin',
    description:
      'Technical report presenting methodology and results for identifying groundwater potential zones (GWPZ) in the Lower Hari-Rud River Basin, Afghanistan, using Geographic Information Systems (GIS) and the Analytic Hierarchy Process (AHP). The study integrates seven thematic parameters to generate a comprehensive groundwater potential map for sustainable water resource management in this arid region.',
    region: 'L-Hari-Rud River Basin',
    focus: 'GIS & Remote Sensing · Hydrogeology & Water Resources',
    imageSrc: '/assets/projects/groundwater-potential.png',
    imageAlt: 'Groundwater Potential Zone Mapping',
    meta: [
      { label: 'Client', value: 'ADAO', icon: 'building' },
      { label: 'Method', value: 'GIS + AHP', icon: 'layers' },
      {
        label: 'Parameters',
        value: '7 thematic layers',
        icon: 'layers',
      },
    ],
  },
  {
    id: 'climate-women-children-dari',
    categoryLine: 'Bridging Languages · Expanding Impact',
    status: 'Translation',
    title:
      'Research on the Impact of Climate Change on Women and Children — Farsi-Dari Translation',
    description:
      'Originally published in English and funded by The Liaison Office (TLO), "Impacts of Climate Change on Migration and Internal Displacement" has been professionally translated into Farsi-Dari and submitted to the National Environmental Protection Agency (NEPA). This bilingual approach ensures critical findings reach Afghan policymakers, government agencies, and local communities in their native language, facilitating informed environmental policy and decision-making.',
    region: 'Afghanistan (Farsi-Dari Edition)',
    focus: 'Bilingual Technical Dissemination · Climate Adaptation',
    imageSrc: '/assets/projects/climate-migration-farsi.png',
    imageAlt: 'Farsi-Dari Translation for NEPA',
    meta: [
      {
        label: 'Funded by',
        value: 'The Liaison Office (TLO)',
        icon: 'building',
      },
      { label: 'Submitted to', value: 'NEPA', icon: 'doc' },
      { label: 'Publication', value: 'Aug 2025', icon: 'calendar' },
    ],
    accessUrl:
      'https://tloafghanistan.org/dari-translation-impacts-of-climate-change-migration-and-internal-displacement/',
    accessLabel: 'Access Research',
  },
];

export const RESEARCH_METHODS: ResearchMethodItem[] = [
  {
    title: 'GIS & Remote Sensing',
    description:
      'ArcGIS, QGIS, Google Earth Engine for spatial analysis and satellite data processing',
    icon: 'map',
  },
  {
    title: 'Analytic Hierarchy Process',
    description:
      'Multi-criteria decision analysis integrating seven thematic parameters for groundwater mapping',
    icon: 'compass',
  },
  {
    title: 'Household Surveys',
    description:
      '675+ structured surveys using KoboToolbox with trained field enumerators across six provinces',
    icon: 'clipboard',
  },
  {
    title: 'Expert Interviews',
    description:
      '30 semi-structured interviews with government officials, NGO staff, and community leaders',
    icon: 'mic',
  },
  {
    title: 'Focus Group Discussions',
    description:
      'Gender-sensitive FGDs with women-led sessions in Dari and Pashto across study provinces',
    icon: 'users',
  },
  {
    title: 'IPCC Vulnerability Framework',
    description:
      'Systematic assessment of exposure, sensitivity, and adaptive capacity using AR6 methodology',
    icon: 'thermometer',
  },
];

export const PROJECT_PUBLICATIONS: PublicationItem[] = [
  {
    number: '1',
    venue: 'ACS ES&T Water · Q1 Journal · 2024',
    title:
      'Impacts of Climate Change on Migration and Internal Displacement in Afghanistan',
    authors:
      'Rahmani, S.A.B. et al. · American Chemical Society · Environmental Science & Technology Water',
    description:
      'This comprehensive climate-induced displacement study spans six provinces in southwestern Afghanistan, incorporating 675 household surveys, 30 expert interviews, 6 focus group discussions, and extensive environmental analysis to examine climate-migration patterns. Published in a Q1 peer-reviewed journal and funded by The Liaison Office (TLO).',
    externalUrl:
      'https://afpak.boell.org/en/2025/03/06/impacts-climate-change-migration-and-internal-displacement',
    externalLabel: 'Read Report',
  },
  {
    number: '2',
    venue: 'Technical Report · ADAO · 2024',
    title:
      'Groundwater Potential Zone Mapping for the Lower Hari-Rud River Basin, Afghanistan',
    authors:
      'Rahmani, S.A.B. et al. · ADAO (Afghan Development Association Organization)',
    description:
      'Technical report presenting the methodology and results for identifying groundwater potential zones (GWPZ) in the Lower Hari-Rud River Basin, Afghanistan, using GIS and the Analytic Hierarchy Process (AHP). The study integrates seven thematic parameters to generate a comprehensive groundwater potential map for sustainable water resource management in this arid region.',
  },
  {
    number: '3',
    venue: 'Policy Brief · NEPA Submission · August 2025',
    title:
      'Impacts of Climate Change on Migration and Internal Displacement — Farsi-Dari Edition',
    authors:
      'Rahmani, S.A.B. et al. · Translated for National Environmental Protection Agency (NEPA)',
    description:
      "Professional Farsi-Dari translation of the TLO-funded climate-migration research, submitted to Afghanistan's National Environmental Protection Agency (NEPA). This bilingual approach ensures critical findings reach Afghan policymakers, government agencies, and local communities in their native language, facilitating informed environmental policy and decision-making.",
    externalUrl:
      'https://afpak.boell.org/en/2025/03/06/impacts-climate-change-migration-and-internal-displacement',
    externalLabel: 'English Original',
  },
];
