export type PageRoute =
  | 'home'
  | 'services'
  | 'team'
  | 'projects'
  | 'platform'
  | 'training'
  | 'bulletins'
  | 'digital-solutions'
  | 'contact';

export interface NavItem {
  id: string;
  label: string;
  route: PageRoute;
  anchor?: string;
}

export interface StatItem {
  value: string;
  label: string;
  icon: 'layers' | 'calendar' | 'pin';
}

export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  details: string;
  deliverables: string[];
  icon:
    | 'thermometer'
    | 'droplet'
    | 'triangle'
    | 'building'
    | 'users'
    | 'waves'
    | 'compass'
    | 'barchart';
  accent: 'lime' | 'river';
}

export interface ReasonItem {
  id: string;
  title: string;
  description: string;
  icon: 'shield' | 'layers' | 'radio' | 'graduation';
}

export interface ProjectItem {
  id: string;
  title: string;
  scope: string;
  region: string;
  focus: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  domain: string;
}

export interface SiteContent {
  brand: {
    name: string;
    subtitle: string;
  };
  nav: {
    items: NavItem[];
    aboutGroupLabel: string;
    resourcesGroupLabel: string;
    launchPlatform: string;
    menuLabel: string;
    closeMenuLabel: string;
  };
  hero: {
    eyebrow: string;
    headlinePrefix: string;
    headlineHighlight: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    modelHint: string;
    modelReset: string;
    modelTitle: string;
    modelFallbackNote: string;
  };
  stats: StatItem[];
  services: {
    heading: string;
    subheading: string;
    viewDetails: string;
    items: ServiceItem[];
  };
  reasons: {
    heading: string;
    items: ReasonItem[];
  };
  projects: {
    heading: string;
    subheading: string;
    inspectLabel: string;
    items: ProjectItem[];
  };
  team: {
    heading: string;
    subheading: string;
    items: TeamMember[];
  };
  contact: {
    heading: string;
    subheading: string;
    emailLabel: string;
    phoneLabel: string;
    addressLabel: string;
    licenseLabel: string;
    tinLabel: string;
    email: string;
    phone: string;
    address: string;
    license: string;
    tin: string;
    formTitle: string;
    nameLabel: string;
    orgLabel: string;
    emailInputLabel: string;
    serviceSelectLabel: string;
    messageLabel: string;
    submitLabel: string;
    draftTitle: string;
    draftBody: string;
    resetFormLabel: string;
    validationError: string;
  };
  subpages: {
    backHome: string;
    servicesPage: {
      breadcrumbHome: string;
      breadcrumbCurrent: string;
      pageTitle: string;
      pageSubtitle: string;
      sectionHeading: string;
      deliverablesHeading: string;
      howWeWorkHeading: string;
      howWeWorkSteps: {
        id: string;
        title: string;
        description: string;
        icon: 'search' | 'chart' | 'layers' | 'graduation';
      }[];
      supportHeading: string;
      proposalBtn: string;
      contactBtn: string;
    };
    platform: {
      eyebrow: string;
      title: string;
      description: string;
      coverageTitle: string;
      coveragePoints: { metric: string; label: string; detail: string }[];
      indexGroupsTitle: string;
      indexGroups: {
        id: string;
        name: string;
        description: string;
        examples: string[];
      }[];
      ctaTitle: string;
      ctaBody: string;
      ctaButton: string;
    };
    training: {
      eyebrow: string;
      title: string;
      description: string;
      tracksTitle: string;
      tracks: {
        id: string;
        title: string;
        audience: string;
        focus: string;
      }[];
      ctaButton: string;
    };
    bulletins: {
      eyebrow: string;
      title: string;
      description: string;
      cadenceLabel: string;
      cadenceValue: string;
      scopeLabel: string;
      scopeValue: string;
      coverageLabel: string;
      coverageValue: string;
      highlightsTitle: string;
      highlights: { title: string; detail: string }[];
      requestTitle: string;
      requestBody: string;
      requestButton: string;
    };
    digitalSolutions: {
      eyebrow: string;
      title: string;
      description: string;
      capabilitiesTitle: string;
      capabilities: {
        id: string;
        title: string;
        detail: string;
      }[];
      ctaButton: string;
    };
  };
  modal: {
    close: string;
    requestProposalFor: string;
    deliverablesTitle: string;
    projectScopeTitle: string;
    projectRegionLabel: string;
    projectFocusLabel: string;
  };
  footer: {
    rights: string;
  };
}

export const SITE_CONTENT: SiteContent = {
  brand: {
    name: 'CHASHMA-SAR',
    subtitle: 'CONSULTATION · ENGINEERING',
  },
  nav: {
    items: [
      { id: 'services', label: 'Services', route: 'services' },
      { id: 'platform', label: 'Platform', route: 'platform' },
      { id: 'team', label: 'Team', route: 'team' },
      { id: 'projects', label: 'Projects', route: 'projects' },
      { id: 'training', label: 'Training', route: 'training' },
      { id: 'bulletins', label: 'Bulletins', route: 'bulletins' },
      {
        id: 'digital-solutions',
        label: 'Digital Solutions',
        route: 'digital-solutions',
      },
      { id: 'contact', label: 'Contact Us', route: 'contact' },
    ],
    aboutGroupLabel: 'Company',
    resourcesGroupLabel: 'Resources',
    launchPlatform: 'Launch Platform',
    menuLabel: 'Open navigation menu',
    closeMenuLabel: 'Close navigation menu',
  },
    hero: {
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
    },
    stats: [
      {
        value: '51',
        label: 'Climate & Hazard Indices',
        icon: 'layers',
      },
      {
        value: 'Bi-Weekly',
        label: 'Climate & Water Bulletin',
        icon: 'calendar',
      },
      {
        value: '400+',
        label: 'Districts',
        icon: 'pin',
      },
    ],
    services: {
      heading: 'Comprehensive Environmental Services',
      subheading:
        'Evidence-based engineering, climate intelligence, and spatial analysis across all 34 provinces of Afghanistan.',
      viewDetails: 'Technical Scope',
      items: [
        {
          id: 'climate-vulnerability',
          title: 'Climate Vulnerability Assessment',
          summary:
            'District-level and basin-wide climate risk, exposure, and adaptive capacity evaluations informed by satellite indices and field research.',
          details:
            'IPCC vulnerability framework implementation, community-level climate risk analysis, gender-sensitive climate impact studies, and multi-provincial research capabilities.',
          deliverables: [
            'Climate vulnerability & exposure profiling across 34 provinces and 400+ districts',
            'Socio-economic impact analysis including impacts on women and children',
            'Adaptation planning for UN agencies, INGOs, government, and private sector partners',
          ],
          icon: 'thermometer',
          accent: 'lime',
        },
        {
          id: 'water-resources',
          title: 'Water Resources Management',
          summary:
            'Integrated surface and groundwater planning, basin water balance assessments, and sustainable water supply advisory.',
          details:
            'Comprehensive groundwater and surface water assessment, mapping, and sustainable management solutions using advanced GIS and remote sensing technologies.',
          deliverables: [
            'River basin water availability and allocation assessments',
            'Groundwater potential zone mapping and recharge evaluation',
            'Water supply and hydraulic infrastructure planning',
          ],
          icon: 'droplet',
          accent: 'river',
        },
        {
          id: 'natural-hazard',
          title: 'Natural Hazard Assessment',
          summary:
            'Multi-hazard susceptibility mapping for floods, droughts, landslides, and seismic risk across vulnerable Afghan watersheds.',
          details:
            'Multi-hazard risk assessment covering floods, droughts, avalanches, landslides, and extreme weather events with early warning system development.',
          deliverables: [
            'Multi-hazard spatial risk mapping using 51 satellite-based indices',
            'Flash flood, riverine flood, and agricultural drought monitoring',
            'Hazard zoning to guide humanitarian preparedness and infrastructure siting',
          ],
          icon: 'triangle',
          accent: 'lime',
        },
        {
          id: 'structural-earthquake',
          title: 'Structural Assessment & Earthquake Resilience',
          summary:
            'Engineering evaluation of existing infrastructure, seismic vulnerability diagnostics, and structural resilience recommendations.',
          details:
            'Building resilience through comprehensive structural assessments, seismic vulnerability evaluation, and earthquake-resistant design recommendations.',
          deliverables: [
            'Field structural inspections and seismic resilience evaluations',
            'Retrofit and safety prioritization for critical community assets',
            'Engineering compliance reporting and technical design review',
          ],
          icon: 'building',
          accent: 'river',
        },
        {
          id: 'cbdrm',
          title: 'Community-Based Disaster Risk Management',
          summary:
            'Participatory disaster preparedness, local hazard mapping, and community-level resilience frameworks tailored to local realities.',
          details:
            'Empowering communities with emergency planning, early warning systems, participatory risk mapping, and capacity building programs.',
          deliverables: [
            'Participatory community hazard and capacity assessments',
            'Early warning communication and local preparedness planning',
            'Inclusive resilience programming prioritizing women and children',
          ],
          icon: 'users',
          accent: 'river',
        },
        {
          id: 'hydrological-modeling',
          title: 'Advanced Hydrological Modeling',
          summary:
            'Watershed rainfall-runoff simulation, snowmelt dynamics, and basin-scale hydrological modelling for water and flood planning.',
          details:
            'State-of-the-art hydrological modeling using RS MINERVE, HEC-RAS, WEAP, and other international standard methodologies.',
          deliverables: [
            'Catchment delineation and runoff simulation across Afghan river basins',
            'Groundwater and surface-water interaction analysis',
            'Scenario modeling under changing climate and precipitation regimes',
          ],
          icon: 'waves',
          accent: 'lime',
        },
        {
          id: 'survey-engineering',
          title: 'Survey & Engineering Services',
          summary:
            'Topographic field surveying, civil and water infrastructure engineering design, and site feasibility investigations.',
          details:
            'Professional land surveying using Total Station, GPS/GNSS positioning, digital instruments, topographic mapping, construction layout, engineering design, and boundary demarcation services.',
          deliverables: [
            'Topographic, hydrological, and site engineering surveys',
            'Technical feasibility studies and engineering specifications',
            'Urban planning and infrastructure GIS integration',
          ],
          icon: 'compass',
          accent: 'river',
        },
        {
          id: 'data-capacity',
          title: 'Data Analysis & Capacity Building',
          summary:
            'Applied remote sensing analytics, spatial data pipelines, and hands-on technical training for institutional teams.',
          details:
            'Statistical analysis using SPSS, R, Python, data visualization, survey research, GIS training, technical skills transfer, and institutional capacity development programs.',
          deliverables: [
            'GIS, remote sensing, and hydrological data analysis workflows',
            'Bilingual technical knowledge products including Farsi-Dari translations',
            'Practical capacity building workshops for humanitarian and technical staff',
          ],
          icon: 'barchart',
          accent: 'lime',
        },
      ],
    },
    reasons: {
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
            'Recognized technical insight on Afghanistan’s climate stress, river basins, and disaster preparedness.',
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
    },
    projects: {
      heading: 'Featured Project Portfolio',
      subheading:
        'Selected research, basin-scale GIS mapping, and bilingual technical publications.',
      inspectLabel: 'View Project Brief',
      items: [
        {
          id: 'climate-women-children',
          title: 'Research on the Impact of Climate Change on Women and Children',
          scope:
            'Applied climate vulnerability assessment examining how climate variability, water scarcity, and extreme hazards disproportionately affect women and children, informing gender-responsive adaptation and disaster risk reduction.',
          region: 'Afghanistan',
          focus: 'Climate Vulnerability Assessment · Social & Gender Resilience',
        },
        {
          id: 'harirud-groundwater',
          title: 'Groundwater Potential Zone Mapping for L-Hari-Rud River Basin',
          scope:
            'Remote sensing, GIS spatial multi-criteria analysis, and hydrogeological mapping to delineate groundwater potential zones across the Lower Hari-Rud (L-Hari-Rud) River Basin for sustainable water resources management.',
          region: 'L-Hari-Rud River Basin',
          focus: 'GIS & Remote Sensing · Hydrogeology & Water Resources',
        },
        {
          id: 'climate-women-children-dari',
          title:
            'Research on the Impact of Climate Change on Women and Children — Farsi-Dari Translation',
          scope:
            'Full technical Farsi-Dari translation and localization of climate change research on women and children, ensuring accessible policy and community uptake across Dari-speaking stakeholders.',
          region: 'Afghanistan (Farsi-Dari Edition)',
          focus: 'Bilingual Technical Dissemination · Climate Adaptation',
        },
      ],
    },
    team: {
      heading: 'Expert Leadership Team',
      subheading:
        'Specialists uniting hydrology, GIS, remote sensing, urban planning, structural engineering, and research management.',
      items: [
        {
          id: 'rahmani',
          name: 'Eng. Sayed Abdul Baset Rahmani',
          role: 'President & Founder',
          domain: 'Executive Leadership · Engineering & Disaster Resilience',
        },
        {
          id: 'loodin',
          name: 'Dr. Najibullah Loodin, PMP',
          role: 'Sr. Research Consultant',
          domain: 'Research Strategy · Water Policy & Project Management',
        },
        {
          id: 'rahim',
          name: 'Aenuddien Rahim',
          role: 'GIS & Remote Sensing Specialist',
          domain: 'Satellite Indices · Spatial Modeling & Earth Observation',
        },
        {
          id: 'fatah',
          name: 'Sayed Ab. Fatah',
          role: 'Hydrology & GIS Specialist',
          domain: 'Watershed Hydrology · Basin Mapping & Spatial Analysis',
        },
        {
          id: 'mirzahi',
          name: 'Shakib Mirzahi',
          role: 'Urban Planning & GIS Specialist',
          domain: 'Urban Resilience · Land-Use & Spatial Planning',
        },
        {
          id: 'obaid',
          name: 'Dr. Samim Obaid',
          role: 'Water Supply & Infrastructure Specialist',
          domain: 'Water Supply Systems · Civil & Hydraulic Infrastructure',
        },
      ],
    },
    contact: {
      heading: 'Work With Us',
      subheading:
        'Partner with Chashma-Sar for technical proposals, climate & water intelligence briefings, and engineering advisory.',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      addressLabel: 'Office Address',
      licenseLabel: 'Registration',
      tinLabel: 'Tax Identification',
      email: 'info@chashma-sar.com',
      phone: '+93 796 645 685',
      address: 'Imam Fakhr St., Herat City, Afghanistan',
      license: 'License #98486',
      tin: 'TIN: 9027757989',
      formTitle: 'Request Technical Proposal',
      nameLabel: 'Full Name',
      orgLabel: 'Organization (UN Agency, INGO, Government, or Private Sector)',
      emailInputLabel: 'Work Email',
      serviceSelectLabel: 'Service or Platform Inquiry',
      messageLabel: 'Project Scope or Geographic Focus',
      submitLabel: 'Prepare Email',
      draftTitle: 'Inquiry Email Draft',
      draftBody:
        'To send your inquiry, open this draft in your email app and select Send. You can also copy the draft into a new email and send it from there.',
      resetFormLabel: 'Send Another Inquiry',
      validationError:
        'Please enter your name, a valid email address, and a brief project summary.',
    },
    subpages: {
      backHome: 'Back to Overview',
      servicesPage: {
        breadcrumbHome: 'Home',
        breadcrumbCurrent: 'Services',
        pageTitle: 'Comprehensive Environmental Services',
        pageSubtitle:
          "A complete range of climate, water, disaster risk, and environmental services designed to address Afghanistan's pressing challenges through science-based analysis, engineering expertise, and capacity development.",
        sectionHeading: 'Our Services',
        deliverablesHeading: 'Key Capabilities & Deliverables',
        howWeWorkHeading: 'How We Work',
        howWeWorkSteps: [
          {
            id: 'assess',
            title: 'Assess',
            description: 'Understand the context and define the need.',
            icon: 'search',
          },
          {
            id: 'analyze',
            title: 'Analyze',
            description: 'Apply scientific and technical analysis.',
            icon: 'chart',
          },
          {
            id: 'plan',
            title: 'Plan',
            description: 'Develop practical, context-appropriate solutions.',
            icon: 'layers',
          },
          {
            id: 'build-capacity',
            title: 'Build Capacity',
            description:
              'Strengthen skills and institutional capabilities for lasting impact.',
            icon: 'graduation',
          },
        ],
        supportHeading: 'Need Technical Support?',
        proposalBtn: 'Request Technical Proposal',
        contactBtn: 'Contact Us',
      },
      platform: {
        eyebrow: 'Multi-Hazard Intelligence Platform',
        title: "Afghanistan's Climate & Water Intelligence Platform",
        description:
          'Chashma-Sar operates Afghanistan’s multi-hazard climate and water intelligence platform — 51 satellite-based indices covering all 34 provinces and 400+ districts for UN agencies, INGOs, government, and the private sector.',
        coverageTitle: 'Operational Spatial Coverage',
        coveragePoints: [
          {
            metric: '51',
            label: 'Satellite-Based Indices',
            detail:
              'Continuous multi-hazard climate, drought, flood, vegetation, and hydrological indicators.',
          },
          {
            metric: '34',
            label: 'Provinces Covered',
            detail:
              'Complete national monitoring spanning every province across Afghanistan.',
          },
          {
            metric: '400+',
            label: 'Districts Monitored',
            detail:
              'Sub-provincial resolution supporting targeted humanitarian and engineering decisions.',
          },
          {
            metric: 'Bi-Weekly',
            label: 'Climate & Water Bulletin',
            detail:
              'Regular operational reporting synthesizing emerging climate and basin conditions.',
          },
        ],
        indexGroupsTitle: 'Core Intelligence Domains',
        indexGroups: [
          {
            id: 'hydro-climate',
            name: 'Hydrological & Drought Monitoring',
            description:
              'Tracks precipitation anomalies, snow cover dynamics, soil moisture deficits, and watershed runoff stress.',
            examples: [
              'Precipitation & dry-spell tracking',
              'Snowpack & meltwater availability',
              'Surface water & basin moisture indicators',
            ],
          },
          {
            id: 'hazard-watch',
            name: 'Natural Hazard & Flood Susceptibility',
            description:
              'Identifies high-risk corridors for seasonal flooding, flash flood triggers, and terrain instability.',
            examples: [
              'Extreme rainfall & runoff thresholds',
              'Watershed flood susceptibility profiling',
              'District-level multi-hazard exposure',
            ],
          },
          {
            id: 'groundwater-land',
            name: 'Remote Sensing & Basin Diagnostics',
            description:
              'Supports groundwater potential zone mapping, vegetation stress assessment, and land-use change analysis.',
            examples: [
              'Groundwater potential zone delineation',
              'Vegetation & agricultural stress indices',
              'River basin spatial planning layers',
            ],
          },
        ],
        ctaTitle: 'Institutional Platform Access & Briefings',
        ctaBody:
          'Contact our technical team in Herat City to arrange institutional access, custom district extractions, or a platform walkthrough.',
        ctaButton: 'Request Platform Access',
      },
      training: {
        eyebrow: 'Data Analysis & Capacity Building',
        title: 'Technical Training & Institutional Capacity Building',
        description:
          'Grounded in Proven Training Impact, Chashma-Sar equips engineers, researchers, and humanitarian practitioners with practical skills in GIS, remote sensing, hydrological modeling, and disaster risk reduction.',
        tracksTitle: 'Core Training & Capacity Tracks',
        tracks: [
          {
            id: 'gis-rs',
            title: 'GIS & Remote Sensing for Climate & Water Analysis',
            audience: 'UN agencies, INGOs, technical ministries & engineering teams',
            focus:
              'Hands-on geospatial workflows, satellite index interpretation, watershed delineation, and groundwater mapping.',
          },
          {
            id: 'hydro-mod',
            title: 'Applied Hydrological Modeling & Basin Assessment',
            audience: 'Water resources engineers & basin planners',
            focus:
              'Rainfall-runoff modeling, water balance assessment, and climate scenario analysis across Afghan river basins.',
          },
          {
            id: 'cbdrm-train',
            title: 'Community-Based Disaster Risk Management & Structural Resilience',
            audience: 'DRR practitioners, field engineers & local planners',
            focus:
              'Participatory hazard assessment, climate vulnerability analysis, and earthquake resilience inspection fundamentals.',
          },
        ],
        ctaButton: 'Inquire About Training Programs',
      },
      bulletins: {
        eyebrow: 'Operational Climate Reporting',
        title: 'Bi-Weekly Climate & Water Bulletin',
        description:
          'Synthesizing outputs from 51 satellite-based climate and hazard indices across all 34 provinces and 400+ districts to support timely humanitarian, water management, and disaster risk decisions.',
        cadenceLabel: 'Publication Cadence',
        cadenceValue: 'Bi-Weekly',
        scopeLabel: 'Analytical Basis',
        scopeValue: '51 Climate & Hazard Indices',
        coverageLabel: 'Geographic Coverage',
        coverageValue: '34 Provinces · 400+ Districts',
        highlightsTitle: 'What Each Bi-Weekly Bulletin Covers',
        highlights: [
          {
            title: 'Multi-Hazard Climate & Precipitation Tracking',
            detail:
              'District-level overview of rainfall anomalies, temperature shifts, and seasonal hazard indicators across Afghanistan.',
          },
          {
            title: 'Watershed & Water Availability Signals',
            detail:
              'Monitoring of basin-level surface moisture, snowpack conditions, and emerging hydrological stress.',
          },
          {
            title: 'Decision-Ready Briefings for Partners',
            detail:
              'Structured insights tailored for UN agencies, INGOs, government planners, and infrastructure teams.',
          },
        ],
        requestTitle: 'Receive the Bi-Weekly Bulletin',
        requestBody:
          'Reach out to info@chashma-sar.com or submit a request below to receive upcoming Bi-Weekly Climate & Water Bulletins.',
        requestButton: 'Request Bulletin Distribution',
      },
      digitalSolutions: {
        eyebrow: 'Applied Spatial & Engineering Systems',
        title: 'Digital Solutions & Geospatial Engineering',
        description:
          'From satellite-driven multi-hazard monitoring to basin-scale groundwater potential zone mapping and hydrological simulation, Chashma-Sar builds decision-grade analytical workflows for Afghanistan.',
        capabilitiesTitle: 'Digital & Analytical Capabilities',
        capabilities: [
          {
            id: 'multi-hazard-analytics',
            title: 'Multi-Hazard Spatial Intelligence',
            detail:
              'Automated tracking of 51 satellite-based indices covering all 34 provinces and 400+ districts for rapid climate and hazard screening.',
          },
          {
            id: 'groundwater-mapping',
            title: 'Groundwater Potential Zone Mapping',
            detail:
              'Remote sensing and GIS-based hydrogeological zoning, demonstrated in the L-Hari-Rud River Basin.',
          },
          {
            id: 'hydrological-sim',
            title: 'Advanced Hydrological Modeling',
            detail:
              'Catchment-scale runoff, water balance, and flood hazard simulation supporting water resources and infrastructure design.',
          },
          {
            id: 'survey-gis',
            title: 'Engineering Survey & Urban GIS Integration',
            detail:
              'Field survey datasets unified with urban planning GIS and structural earthquake resilience assessments.',
          },
        ],
        ctaButton: 'Discuss a Digital Solution',
      },
    },
    modal: {
      close: 'Close',
      requestProposalFor: 'Request Technical Proposal',
      deliverablesTitle: 'Key Capabilities & Deliverables',
      projectScopeTitle: 'Project Overview',
      projectRegionLabel: 'Geographic Scope',
      projectFocusLabel: 'Technical Focus',
    },
  footer: {
    rights: 'Chashma-Sar Consultation & Engineering · Herat City, Afghanistan',
  },
};
