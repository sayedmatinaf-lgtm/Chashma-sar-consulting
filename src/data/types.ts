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
  description: string;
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

export interface ProjectMeta {
  icon: 'doc' | 'calendar' | 'layers' | 'building';
  text: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  region: string;
  focus: string;
  meta: ProjectMeta[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  domain: string;
  bio: string;
}

export interface BulletinIssue {
  issue: string;
  date: string;
}

export interface SiteContent {
  brand: {
    name: string;
    subtitle: string;
  };
  breadcrumbs: {
    home: string;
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
    pageTitle: string;
    pageSubtitle: string;
    homeHeading: string;
    homeSubheading: string;
    sectionHeading: string;
    items: ServiceItem[];
    howWeWorkHeading: string;
    howWeWorkSteps: {
      id: string;
      title: string;
      description: string;
      icon: 'search' | 'chart' | 'layers' | 'graduation';
    }[];
  };
  reasons: {
    heading: string;
    items: ReasonItem[];
  };
  projects: {
    pageTitle: string;
    pageSubtitle: string;
    homeHeading: string;
    homeSubheading: string;
    items: ProjectItem[];
    focusHeading: string;
    focusItems: {
      title: string;
      description: string;
      icon: 'layers' | 'droplet';
    }[];
  };
  team: {
    pageTitle: string;
    pageSubtitle: string;
    homeHeading: string;
    homeSubheading: string;
    items: TeamMember[];
    expertiseHeading: string;
    expertiseItems: {
      title: string;
      description: string;
      icon: 'droplet' | 'layers' | 'chart' | 'shield';
    }[];
  };
  platform: {
    pageTitle: string;
    pageSubtitle: string;
    metrics: {
      value: string;
      label: string;
      icon: 'layers' | 'pin' | 'grid' | 'refresh';
    }[];
    monitorsHeading: string;
    monitors: {
      label: string;
      icon: 'sun' | 'waves' | 'snowflake' | 'wind' | 'cloud';
    }[];
    coverageHeading: string;
    coveragePoints: {
      value: string;
      label: string;
      icon: 'pin' | 'layers';
    }[];
    accessHeading: string;
    accessItems: {
      text: string;
      icon: 'book' | 'alert' | 'users';
      linkToBulletins?: boolean;
    }[];
    launchHeading: string;
    portalNotice: string;
  };
  training: {
    eyebrow: string;
    pageTitle: string;
    pageSubtitle: string;
    tracksHeading: string;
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
    pageTitle: string;
    pageSubtitle: string;
    metrics: {
      value: string;
      label: string;
      icon: 'layers' | 'calendar' | 'satellite' | 'pin';
    }[];
    latestTag: string;
    latestTitle: string;
    emergencyTag: string;
    emergencyTitle: string;
    emergencyDescription: string;
    pdfEnglish: string;
    pdfDari: string;
    pdfUnavailableNote: string;
    archiveHeading: string;
    issues: BulletinIssue[];
    subscribeHeading: string;
    subscribeBody: string;
    subscribeButton: string;
  };
  digitalSolutions: {
    eyebrow: string;
    pageTitle: string;
    pageSubtitle: string;
    summaryCards: {
      title: string;
      description: string;
      icon: 'chart' | 'pin' | 'phone' | 'layers';
    }[];
    systemsHeading: string;
    systems: {
      num: string;
      title: string;
      description: string;
      icon: 'chart' | 'pin' | 'check' | 'db' | 'alert' | 'globe';
    }[];
    techHeading: string;
    techItems: {
      label: string;
      icon: 'code' | 'db' | 'layers' | 'globe' | 'chart' | 'phone' | 'map';
    }[];
    sectorBanner: string;
    processHeading: string;
    processSteps: string[];
    dataResponsibility: string;
    planningBanner: string;
    requestProposalBtn: string;
  };
  contact: {
    homeHeading: string;
    pageTitle: string;
    pageSubtitle: string;
    email: string;
    directorEmail: string;
    consultingEmail: string;
    phone: string;
    address: string;
    regionLine: string;
    license: string;
    tin: string;
    cards: {
      title: string;
      value: string;
      note: string;
      href?: string;
      icon: 'mail' | 'phone';
    }[];
    reachHeading: string;
    reachBody: string;
    hqLabel: string;
    formHeading: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    sendButton: string;
    responseNote: string;
    validationError: string;
    backendNoticeTitle: string;
    backendNoticeBody: string;
    openMailtoLabel: string;
    followHeading: string;
    followCards: {
      title: string;
      value: string;
      href: string;
      icon: 'mail' | 'whatsapp' | 'telegram' | 'linkedin';
    }[];
    homeSubheading: string;
    phoneLabel: string;
    addressLabel: string;
    licenseLabel: string;
    tinLabel: string;
    formTitle: string;
    orgLabel: string;
    emailInputLabel: string;
    serviceSelectLabel: string;
    submitLabel: string;
    successTitle: string;
    successBody: string;
    resetFormLabel: string;
  };
  ctaBanner: {
    supportHeading: string;
    proposalBtn: string;
    contactBtn: string;
  };
  modal: {
    close: string;
    requestProposal: string;
    deliverablesTitle: string;
    projectScopeTitle: string;
    projectRegionLabel: string;
    projectFocusLabel: string;
  };
  footer: {
    rights: string;
  };
}
