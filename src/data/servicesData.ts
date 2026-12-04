export interface ServiceToolLabel {
  name: string;
  discipline: string;
}

export interface ServiceSubgroup {
  heading: string;
  items: string[];
}

export interface ServiceImageAsset {
  src: string;
  alt: string;
}

export interface DetailedServiceSection {
  id: string;
  number: string;
  category: string;
  title: string;
  accent: 'lime' | 'river';
  icon:
    | 'thermometer'
    | 'droplet'
    | 'triangle'
    | 'building'
    | 'waves'
    | 'compass'
    | 'barchart'
    | 'users';
  intro: string;
  summary: string;
  images: ServiceImageAsset[];
  tools: ServiceToolLabel[];
  methodHeading: string;
  methodDescription: string;
  subgroups: ServiceSubgroup[];
}

export const DETAILED_SERVICES: DetailedServiceSection[] = [
  {
    id: 'climate-vulnerability',
    number: '01',
    category: 'Research & Analysis',
    title: 'Climate Vulnerability Assessment',
    accent: 'lime',
    icon: 'thermometer',
    intro:
      'Our climate vulnerability assessments provide comprehensive analysis of climate risks and adaptation strategies using internationally recognized frameworks. We specialize in community-level assessments that inform policy and adaptation planning across Afghanistan.',
    summary:
      'District-level and basin-wide climate risk, exposure, and adaptive capacity evaluations informed by satellite indices and field research.',
    images: [
      {
        src: '/assets/services/Climate-vulnerability.jpg',
        alt: 'Climate vulnerability assessment fieldwork',
      },
      {
        src: '/assets/services/AHP-vulnerability-mapping.jpg',
        alt: 'AHP vulnerability mapping Afghanistan',
      },
    ],
    tools: [
      { name: 'ArcGIS Pro', discipline: 'Spatial Analysis' },
      { name: 'Python / R', discipline: 'Statistical Modeling' },
      { name: 'QGIS', discipline: 'Open Source GIS' },
      { name: 'Remote Sensing', discipline: 'Satellite Data' },
    ],
    methodHeading: 'IPCC Vulnerability Framework Implementation',
    methodDescription:
      "We apply the IPCC's vulnerability assessment framework, analyzing exposure, sensitivity, and adaptive capacity at multiple scales. Our assessments integrate climate projections with socioeconomic data to identify the most vulnerable populations and systems.",
    subgroups: [
      {
        heading: 'Our Capabilities',
        items: [
          'Multi-provincial research coordination',
          'Gender-sensitive impact analysis',
          'Household-level vulnerability mapping',
          'Advanced GIS-based decision analysis',
          'Climate projection downscaling',
          'Participatory assessment methods',
          'Cultural competency in Afghan context',
          'Integration with development planning',
        ],
      },
      {
        heading: 'Key Deliverables',
        items: [
          'Comprehensive vulnerability maps and indices',
          'Climate risk profiles by sector and region',
          'Adaptation strategy recommendations',
          'Community-based vulnerability assessments',
          'Policy briefs and technical reports',
          'Climate vulnerability & exposure profiling across 34 provinces and 400+ districts',
          'Socio-economic impact analysis including impacts on women and children',
          'Adaptation planning for UN agencies, INGOs, government, and private sector partners',
        ],
      },
    ],
  },
  {
    id: 'water-resources',
    number: '02',
    category: 'Water Resources',
    title: 'Water Resources Management',
    accent: 'river',
    icon: 'droplet',
    intro:
      'Comprehensive water resource assessment and management services covering both groundwater and surface water systems. We provide technical expertise in hydrogeological mapping, water quality assessment, and sustainable resource planning.',
    summary:
      'Integrated surface and groundwater planning, basin water balance assessments, and sustainable water supply advisory.',
    images: [
      {
        src: '/assets/services/Water-resources-field.jpeg',
        alt: 'Water resources field assessment Afghanistan',
      },
      {
        src: '/assets/services/ADAO-groundwater-potential.png',
        alt: 'ADAO groundwater potential zone mapping',
      },
    ],
    tools: [
      { name: 'CHIRPS', discipline: 'Precipitation Data' },
      { name: 'GMS-Modflow', discipline: 'Groundwater Modelling' },
      { name: 'WEAP', discipline: 'Water Evaluation & Planning' },
      { name: 'MODIS / GRACE', discipline: 'Satellite Imagery' },
    ],
    methodHeading: 'Multi-Criteria GIS Analysis',
    methodDescription:
      'Using AHP (Analytical Hierarchy Process) and MAF (Multi-Attribute Functions) methodologies for groundwater potential mapping. Our approach integrates geological, topographical, climatic, and hydrogeological factors for accurate resource assessment.',
    subgroups: [
      {
        heading: 'Groundwater Services',
        items: [
          'Potential zone mapping and well siting optimization',
          'Aquifer characterization and yield assessment',
          'Hydrogeological modeling and simulation',
          'Groundwater flow analysis',
          'Groundwater potential zone mapping and recharge evaluation',
        ],
      },
      {
        heading: 'Surface Water Services',
        items: [
          'River basin analysis and modeling',
          'Watershed management planning',
          'Stream flow assessment',
          'Surface water-groundwater interaction studies',
          'River basin water availability and allocation assessments',
          'Water supply and hydraulic infrastructure planning',
        ],
      },
      {
        heading: 'Technical Capabilities',
        items: [
          'Remote sensing data integration',
          'High-resolution potential mapping',
          'Water quality monitoring protocols',
          'Treatment system design',
          'Bio-sand filter implementation',
          'Community water system development',
          'Sustainable operation frameworks',
          'Performance evaluation system',
        ],
      },
    ],
  },
  {
    id: 'natural-hazard',
    number: '03',
    category: 'Risk & Safety',
    title: 'Natural Hazard Assessment',
    accent: 'lime',
    icon: 'triangle',
    intro:
      'Comprehensive natural hazard risk assessment covering floods, droughts, avalanches, landslides, and multi-hazard scenarios. We provide scientific analysis and practical solutions for hazard mitigation and preparedness.',
    summary:
      'Multi-hazard susceptibility mapping for floods, droughts, landslides, and seismic risk across vulnerable Afghan watersheds.',
    images: [
      {
        src: '/assets/services/Natural-hazard-assessment.jpg',
        alt: 'Natural hazard assessment Afghanistan',
      },
      {
        src: '/assets/services/Flood-risk-mapping.jpg',
        alt: 'Flood risk mapping Afghanistan',
      },
    ],
    tools: [
      { name: 'GIS Analysis', discipline: 'Risk Mapping' },
      { name: 'Palmer Index', discipline: 'Drought Mapping' },
      { name: 'Statistical Methods', discipline: 'Probability Analysis' },
      { name: 'EPA-SWMM', discipline: 'Flood Modeling' },
    ],
    methodHeading: 'Multi-Hazard Risk Assessment Framework',
    methodDescription:
      'Our approach integrates hazard identification, vulnerability analysis, and risk evaluation using probabilistic and deterministic methods. We combine historical data analysis with climate projections for forward-looking risk assessment.',
    subgroups: [
      {
        heading: 'Flood Risk Assessment',
        items: [
          'Hydrodynamic modeling and flood mapping',
          'Return period analysis and frequency studies',
          'Urban flood risk assessment',
          'Flash flood early warning systems',
          'Flash flood, riverine flood, and agricultural drought monitoring',
        ],
      },
      {
        heading: 'Drought Monitoring & Assessment',
        items: [
          'SPI, NDVI & Palmer Drought Severity Index mapping',
          'Agricultural drought impact analysis',
          'Hydrological drought assessment',
          'Drought early warning systems',
        ],
      },
      {
        heading: 'Hazard Types Covered',
        items: [
          'Riverine and flash flooding',
          'Meteorological and agricultural drought',
          'Snow avalanches and ice hazards',
          'Landslides and slope instability',
          'Extreme weather events',
          'Multi-hazard risk scenarios',
          'Climate-induced hazards',
          'Cascading hazard effects',
          'Multi-hazard spatial risk mapping using 51 satellite-based indices',
          'Hazard zoning to guide humanitarian preparedness and infrastructure siting',
        ],
      },
    ],
  },
  {
    id: 'structural-earthquake',
    number: '04',
    category: 'Engineering',
    title: 'Structural Assessment & Earthquake Resilience',
    accent: 'river',
    icon: 'building',
    intro:
      'Professional structural assessment services focused on building resilience against seismic hazards. We provide comprehensive evaluation of existing structures and recommendations for earthquake-resistant design and retrofitting.',
    summary:
      'Engineering evaluation of existing infrastructure, seismic vulnerability diagnostics, and structural resilience recommendations.',
    images: [
      {
        src: '/assets/services/Structural-assessment-Afghanistan.jpg',
        alt: 'Structural assessment Afghanistan',
      },
      {
        src: '/assets/services/3D-structural-engineering.jpg',
        alt: '3D structural engineering model',
      },
    ],
    tools: [
      { name: 'Civil 3D', discipline: '3D Modeling' },
      { name: 'Engineering Analysis', discipline: 'Structural Calculations' },
      { name: 'Field Assessment', discipline: 'Site Surveys' },
      { name: 'AutoCAD', discipline: 'Structural Drawings' },
    ],
    methodHeading: 'Seismic Risk Assessment Approach',
    methodDescription:
      'Our methodology combines structural engineering principles with seismic hazard analysis to evaluate building vulnerability. We assess structural systems, foundation conditions, and soil-structure interaction for comprehensive risk evaluation.',
    subgroups: [
      {
        heading: 'Assessment Services',
        items: [
          'Detailed structural condition surveys',
          'Seismic vulnerability assessments',
          'Foundation and geotechnical evaluation',
          'Non-structural component assessment',
          'Field structural inspections and seismic resilience evaluations',
        ],
      },
      {
        heading: 'Design & Retrofitting',
        items: [
          'Earthquake-resistant design recommendations',
          'Structural strengthening strategies',
          'Retrofit implementation planning',
          'Performance-based design approaches',
          'Retrofit and safety prioritization for critical community assets',
        ],
      },
      {
        heading: 'Technical Expertise',
        items: [
          'Reinforced concrete assessment',
          'Masonry structure evaluation',
          'Steel structure analysis',
          'Traditional construction assessment',
          'Foundation design and analysis',
          'Seismic code compliance review',
          'Cost-benefit analysis',
          'Implementation supervision',
          'Engineering compliance reporting and technical design review',
        ],
      },
    ],
  },
  {
    id: 'hydrological-modeling',
    number: '05',
    category: 'Hydrological Modeling',
    title: 'Advanced Hydrological Modeling',
    accent: 'lime',
    icon: 'waves',
    intro:
      'State-of-the-art hydrological modeling using international standard methodologies for comprehensive water resource analysis, flood forecasting, and drought management.',
    summary:
      'Watershed rainfall-runoff simulation, snowmelt dynamics, and basin-scale hydrological modelling for water and flood planning.',
    images: [],
    tools: [
      { name: 'RS MINERVE', discipline: 'Alpine Hydrology' },
      { name: 'HEC-RAS', discipline: 'River Hydraulics' },
      { name: 'HEC-HMS', discipline: 'Rainfall-Runoff' },
      { name: 'WEAP', discipline: 'Water Planning' },
      { name: 'EPA-SWMM', discipline: 'Urban Drainage' },
      { name: 'GMS Modflow', discipline: 'Groundwater' },
      { name: 'J2000', discipline: 'Watershed Modeling' },
      { name: 'Hydrobricks', discipline: 'iRIC · IFAS' },
    ],
    methodHeading: 'Integrated Modeling Approach',
    methodDescription:
      'We utilize multiple modeling platforms to provide robust hydrological analysis, selecting the most appropriate tools based on project requirements, data availability, and specific watershed characteristics.',
    subgroups: [
      {
        heading: 'Modeling Capabilities',
        items: [
          'Rainfall-runoff modeling and stream flow forecasting',
          'Flood frequency analysis and inundation mapping',
          'Groundwater flow and aquifer simulation',
          'Drought assessment and water scarcity analysis',
          'Climate change impact on water resources',
          'Urban hydrology and stormwater management',
          'Catchment delineation and runoff simulation across Afghan river basins',
          'Groundwater and surface-water interaction analysis',
          'Scenario modeling under changing climate and precipitation regimes',
        ],
      },
      {
        heading: 'Implementation Approach',
        items: [
          'RS MINERVE — Alpine hydrology',
          'HEC-RAS — River hydraulics',
          'HEC-HMS — Rainfall-runoff',
          'WEAP — Water planning',
          'SWMM — Urban drainage',
          'GMS MODFLOW — Groundwater',
          'J2000 — Watershed modeling',
          'GSM-SOCONT, Hydrobricks, iRIC, IFAS',
        ],
      },
    ],
  },
  {
    id: 'survey-engineering',
    number: '06',
    category: 'Field & Engineering',
    title: 'Survey & Engineering Services',
    accent: 'river',
    icon: 'compass',
    intro:
      'Professional land surveying and engineering services using advanced instruments and technologies for accurate spatial data collection, topographic mapping, and construction support across Afghanistan.',
    summary:
      'Topographic field surveying, civil and water infrastructure engineering design, and site feasibility investigations.',
    images: [],
    tools: [
      { name: 'AutoCAD / Civil 3D', discipline: 'Design & Modeling' },
      { name: 'Digital Level', discipline: 'Elevation Surveys' },
      { name: 'Total Station', discipline: 'Precision Surveying' },
      { name: 'GPS / GNSS', discipline: 'Global Positioning' },
    ],
    methodHeading: 'Precision Survey Methodology',
    methodDescription:
      'Professional land surveying using Total Station, GPS/GNSS positioning, digital instruments, topographic mapping, construction layout, engineering design, and boundary demarcation services integrated with civil feasibility studies and urban planning GIS.',
    subgroups: [
      {
        heading: 'Surveying Services',
        items: [
          'Topographic surveying and mapping',
          'Construction layout and as-built surveys',
          'Boundary demarcation and property surveys',
          'Elevation profiling and contour mapping',
          'GPS/GNSS positioning and control networks',
          'Digital terrain model generation',
          'Topographic, hydrological, and site engineering surveys',
        ],
      },
      {
        heading: 'Engineering Services',
        items: [
          'Civil engineering design and analysis',
          'Construction supervision and quality control',
          'Engineering feasibility studies',
          'Infrastructure planning and assessment',
          'Technical feasibility studies and engineering specifications',
          'Urban planning and infrastructure GIS integration',
        ],
      },
      {
        heading: 'Equipment & Technology',
        items: [
          'Total Station operations',
          'GPS/GNSS positioning systems',
          'Digital Level surveying',
          'Theodolite measurements',
          'AutoCAD and Civil 3D software',
          'GIS integration and mapping',
          'UAV/drone surveying capabilities',
          'Mobile data collection systems',
        ],
      },
    ],
  },
  {
    id: 'data-capacity',
    number: '07',
    category: 'Data & Training',
    title: 'Data Analysis & Capacity Building',
    accent: 'lime',
    icon: 'barchart',
    intro:
      "Advanced statistical analysis, survey research, and professional training programs that build technical capacity across Afghanistan's humanitarian and development sectors.",
    summary:
      'Applied remote sensing analytics, spatial data pipelines, and hands-on technical training for institutional teams.',
    images: [],
    tools: [],
    methodHeading: 'Integrated Analysis & Training Framework',
    methodDescription:
      'We combine rigorous data analysis methodologies with hands-on capacity building, ensuring that organizations not only receive high-quality analytical products but also develop internal technical capabilities.',
    subgroups: [
      {
        heading: 'Data Analysis Services',
        items: [
          'Statistical analysis using SPSS, R, and Python',
          'Baseline and endline survey analysis',
          'Data visualization and dashboard creation',
          'Geographic and demographic disaggregation',
          'Multi-stakeholder presentation materials',
          'Policy briefs and technical reports',
          'GIS, remote sensing, and hydrological data analysis workflows',
        ],
      },
      {
        heading: 'Capacity Building Programs',
        items: [
          'GIS and remote sensing training (ArcGIS, QGIS)',
          'Statistical analysis workshops',
          'Survey design and data collection protocols',
          'Emergency response technical training',
          'Database management and information systems',
          'Google Earth Engine applications',
          'Bilingual technical knowledge products including Farsi-Dari translations',
          'Practical capacity building workshops for humanitarian and technical staff',
        ],
      },
      {
        heading: 'Training Expertise',
        items: [
          '200+ professionals trained',
          'UN cluster coordination support',
          'INGO and NNGO capacity development',
          'Academic instruction experience',
          'iMMAP — Lead IM/GIS trainer',
          'Field enumerator training',
          'Community-level technical education',
          'Customized training modules',
        ],
      },
    ],
  },
  {
    id: 'cbdrm',
    number: '08',
    category: 'Community Programs',
    title: 'Community-Based Disaster Risk Management',
    accent: 'river',
    icon: 'users',
    intro:
      'Empowering communities with emergency planning, early warning systems, participatory risk mapping, and capacity building programs to build local resilience against natural hazards.',
    summary:
      'Participatory disaster preparedness, local hazard mapping, and community-level resilience frameworks tailored to local realities.',
    images: [],
    tools: [],
    methodHeading: 'Community-Centered Resilience Approach',
    methodDescription:
      'We design and implement Community-Based Disaster Risk Management (CBDRM) programs that empower local populations to understand their risks, prepare for emergencies, and respond effectively when disasters strike. Our approach centers community knowledge and ensures sustainability beyond the project period.',
    subgroups: [
      {
        heading: 'Community Programs',
        items: [
          'Community emergency response planning',
          'Evacuation route mapping',
          'Participatory disaster risk mapping',
          'Volunteer response team formation and training',
          'Early warning system community integration',
          'School safety programs',
          'Participatory community hazard and capacity assessments',
          'Early warning communication and local preparedness planning',
          'Inclusive resilience programming prioritizing women and children',
        ],
      },
      {
        heading: 'Institutional Partners',
        items: [
          'iMMAP — Information Management',
          'UNDP — Capacity development',
          'OCHA — Humanitarian coordination',
          'ANDMA — Disaster management authority',
          'Provincial governments',
          'NGO and INGO partners',
        ],
      },
    ],
  },
];
