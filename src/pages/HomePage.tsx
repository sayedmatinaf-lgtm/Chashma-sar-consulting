import { InquirySaved } from '../components/InquirySaved';
import { inquiryLimits } from '../data/inquiry';
import { useInquiryDraft } from '../components/useInquiryDraft';
import { InquiryEmailActions } from '../components/InquiryEmailActions';
import { RouteLink } from '../components/RouteLink';
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  Building2,
  Calendar,
  Compass,
  Droplet,
  FileBadge,
  FileText,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Phone,
  Radio,
  ShieldCheck,
  Thermometer,
  TriangleAlert,
  User,
  Users,
  Waves,
} from 'lucide-react';
import {
  ProjectItem,
  ReasonItem,
  ServiceItem,
  SiteContent,
  StatItem,
} from '../data/content';
import { Watershed3D } from '../components/Watershed3D';

export interface ProposalRequest {
  topic: string;
  nonce: number;
}

interface HomePageProps {
  content: SiteContent;
  onRequestProposal: (topic: string) => void;
  onSelectService: (service: ServiceItem, openingCard: HTMLButtonElement) => void;
  onSelectProject: (project: ProjectItem, openingCard: HTMLButtonElement) => void;
  proposalRequest: ProposalRequest | null;
}

function StatIcon({ icon }: { icon: StatItem['icon'] }) {
  const cls = 'w-8 h-8 text-[#0095D9] shrink-0 stroke-[1.75]';
  if (icon === 'layers') return <Layers className={cls} aria-hidden="true" />;
  if (icon === 'calendar')
    return <Calendar className={cls} aria-hidden="true" />;
  return <MapPin className={cls} aria-hidden="true" />;
}

function ServiceIcon({
  icon,
  accent,
}: {
  icon: ServiceItem['icon'];
  accent: ServiceItem['accent'];
}) {
  const color = accent === 'lime' ? 'text-[#56B317]' : 'text-[#0095D9]';
  const bg = accent === 'lime' ? 'bg-[#EDF8E4]' : 'bg-[#E6F5FC]';
  const iconCls = `w-6 h-6 ${color} stroke-[1.8]`;

  const renderSvg = () => {
    switch (icon) {
      case 'thermometer':
        return <Thermometer className={iconCls} aria-hidden="true" />;
      case 'droplet':
        return <Droplet className={iconCls} aria-hidden="true" />;
      case 'triangle':
        return <TriangleAlert className={iconCls} aria-hidden="true" />;
      case 'building':
        return <Building2 className={iconCls} aria-hidden="true" />;
      case 'users':
        return <Users className={iconCls} aria-hidden="true" />;
      case 'waves':
        return <Waves className={iconCls} aria-hidden="true" />;
      case 'compass':
        return <Compass className={iconCls} aria-hidden="true" />;
      case 'barchart':
        return <BarChart3 className={iconCls} aria-hidden="true" />;
    }
  };

  return (
    <div
      className={`w-11 h-11 rounded-xl ${bg} flex items-center justify-center shrink-0`}
    >
      {renderSvg()}
    </div>
  );
}

function ReasonIcon({ icon }: { icon: ReasonItem['icon'] }) {
  const cls = 'w-7 h-7 text-[#84CC16] shrink-0 stroke-[1.8]';
  switch (icon) {
    case 'shield':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'layers':
      return <Layers className={cls} aria-hidden="true" />;
    case 'radio':
      return <Radio className={cls} aria-hidden="true" />;
    case 'graduation':
      return <GraduationCap className={cls} aria-hidden="true" />;
  }
}

export function HomePage({
  content,
  onRequestProposal,
  onSelectService,
  onSelectProject,
  proposalRequest,
}: HomePageProps) {
  const {
    formName, setFormName, formEmail, setFormEmail, formOrg, setFormOrg,
    formService, setFormService, formMessage, setFormMessage,
    fieldErrors, clearFieldError, preparedDraft, handleFormSubmit, prepareEmail, returnToForm,
    saved, saving, submissionError,
    nameInputRef, emailInputRef, orgInputRef, serviceInputRef, messageInputRef,
  } = useInquiryDraft(content.hero.primaryCta, proposalRequest, 350);

  const hasFieldErrors = Object.values(fieldErrors).some(Boolean);


  return (
    <>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#EDF6F4] via-[#F3F9F7] to-[#F3F9F7] pt-10 pb-20 sm:pt-14 sm:pb-24">
        {/* Subtle topographic water-contour vector lines (no photographs/raster landscapes) */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-55"
          viewBox="0 0 1440 680"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="contourBlue" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#0095D9" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#56B317" stopOpacity="0.14" />
            </linearGradient>
          </defs>
          {/* Topographic contour arcs */}
          <path
            d="M-60 470 C 210 380, 420 510, 740 430 C 1020 360, 1220 450, 1500 370"
            fill="none"
            stroke="#0095D9"
            strokeOpacity="0.12"
            strokeWidth="1.5"
          />
          <path
            d="M-60 515 C 240 425, 450 545, 770 465 C 1060 390, 1250 480, 1500 410"
            fill="none"
            stroke="#0095D9"
            strokeOpacity="0.10"
            strokeWidth="1.2"
          />
          <path
            d="M-60 560 C 270 470, 490 575, 810 500 C 1100 430, 1290 505, 1500 450"
            fill="none"
            stroke="#56B317"
            strokeOpacity="0.12"
            strokeWidth="1.2"
          />
          {/* Soft hillside horizon curves */}
          <path
            d="M 0 605 Q 320 510 640 590 T 1440 545 L 1440 680 L 0 680 Z"
            fill="#0095D9"
            fillOpacity="0.09"
          />
          <path
            d="M 520 680 Q 980 515 1440 495 L 1440 680 Z"
            fill="#56B317"
            fillOpacity="0.14"
          />
        </svg>

        <div className="relative z-10 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left / Typographic Column */}
            <div className="lg:col-span-6 text-start">
              <div className="inline-block px-3.5 py-1.5 rounded-lg bg-[#DFF2FB] text-[#0B4A6F] text-xs font-semibold tracking-wide mb-5">
                {content.hero.eyebrow}
              </div>

              <h1 className="text-[clamp(2.05rem,3.6vw,3.35rem)] font-extrabold leading-[1.14] tracking-tight text-[#0C2340]">
                {content.hero.headlinePrefix}
                <span className="text-[#56B317]">
                  {content.hero.headlineHighlight}
                </span>
              </h1>

              <p data-reveal className="mt-5 text-[15px] sm:text-base leading-[1.7] text-[#3B5063] max-w-[60ch]">
                {content.hero.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onRequestProposal(content.hero.primaryCta)}
                  className="px-6 py-3 rounded-lg bg-[#56B317] hover:bg-[#489912] text-white text-sm font-semibold transition-colors whitespace-nowrap focus-ring cursor-pointer"
                >
                  {content.hero.primaryCta}
                </button>

                <RouteLink
                  route="home" anchor="services"
                  className="px-6 py-3 rounded-lg bg-white hover:bg-[#F3F9F7] border border-[#0095D9]/55 text-[#0C2340] text-sm font-semibold transition-colors whitespace-nowrap focus-ring cursor-pointer"
                >
                  {content.hero.secondaryCta}
                </RouteLink>
              </div>
            </div>

            {/* Right / Interactive 3D Watershed Cutaway Model */}
            <div className="lg:col-span-6">
              <Watershed3D
                hintText={content.hero.modelHint}
                resetText={content.hero.modelReset}
                ariaLabel={content.hero.modelTitle}
                fallbackCaption={content.hero.modelFallbackNote}
              />
            </div>
          </div>
        </div>
      </section>

      {/* PLATFORM STATISTICS BAR */}
      <section
        aria-label="Platform statistics"
        className="relative z-20 -mt-10 sm:-mt-12 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-[1160px] mx-auto bg-white rounded-2xl border border-[#DBE8E2] shadow-[0_8px_28px_rgba(12,35,64,0.06)]">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x rtl:md:divide-x-reverse divide-[#E6EFEA]">
            {content.stats.map((stat, idx) => (
              <div
                key={idx}
                data-stagger
                className="flex items-center justify-center md:justify-start gap-4 px-6 sm:px-10 py-6"
              >
                <StatIcon icon={stat.icon} />
                <div className="text-start">
                  <div className="text-2xl sm:text-[26px] font-extrabold text-[#0095D9] leading-tight tabular-nums">
                    {stat.value}
                  </div>
                  <div className="text-sm font-medium text-[#2A3F54] mt-0.5">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPREHENSIVE ENVIRONMENTAL SERVICES */}
      <section
        id="services"
        className="scroll-mt-20 py-16 sm:py-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-[1160px] mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340] tracking-tight">
              {content.services.heading}
            </h2>
            <div
              className="w-16 h-1 bg-[#56B317] rounded-full mx-auto mt-3"
              aria-hidden="true"
            />
            <p className="mt-4 text-sm sm:text-[15px] text-[#435768]">
              {content.services.subheading}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {content.services.items.map((service) => (
              <button
                key={service.id}
                data-stagger
                data-interactive-card
                type="button"
                onClick={(event) => onSelectService(service, event.currentTarget)}
                className="group bg-white rounded-2xl border border-[#DBE8E2] hover:border-[#0095D9]/55 p-5 flex items-center gap-4 text-start transition-all duration-150 hover:shadow-[0_6px_20px_rgba(12,35,64,0.06)] focus-ring cursor-pointer"
              >
                <ServiceIcon icon={service.icon} accent={service.accent} />
                <span className="text-sm font-semibold text-[#0C2340] group-hover:text-[#0095D9] transition-colors leading-snug">
                  {service.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE CHASHMA-SAR (DEEP GREEN FEATURE BAND) */}
      <section className="px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-[1160px] mx-auto bg-[#094A25] rounded-2xl px-6 sm:px-10 py-10 sm:py-12 text-white">
          <h2 className="text-center text-2xl sm:text-[28px] font-bold tracking-tight">
            {content.reasons.heading}
          </h2>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x rtl:sm:divide-x-reverse divide-white/15">
            {content.reasons.items.map((reason) => (
              <div
                key={reason.id}
                data-stagger
                className="py-5 sm:py-2 sm:px-6 first:ps-0 last:pe-0 flex flex-col gap-2.5 text-start"
              >
                <div className="flex items-center gap-3">
                  <ReasonIcon icon={reason.icon} />
                  <h3 className="text-[15px] font-bold leading-snug text-white">
                    {reason.title}
                  </h3>
                </div>
                <p className="text-xs leading-relaxed text-[#D4EAE0]">
                  {reason.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PROJECT PORTFOLIO */}
      <section
        id="projects"
        className="scroll-mt-20 py-16 sm:py-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-[1160px] mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340] tracking-tight">
              {content.projects.heading}
            </h2>
            <div
              className="w-16 h-1 bg-[#56B317] rounded-full mx-auto mt-3"
              aria-hidden="true"
            />
            <p className="mt-4 text-sm sm:text-[15px] text-[#435768]">
              {content.projects.subheading}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.projects.items.map((project) => (
              <button
                key={project.id}
                data-stagger
                data-interactive-card
                type="button"
                onClick={(event) => onSelectProject(project, event.currentTarget)}
                className="group bg-white rounded-2xl border border-[#DBE8E2] hover:border-[#0095D9]/55 p-6 flex items-center justify-between gap-4 text-start transition-all duration-150 hover:shadow-[0_6px_20px_rgba(12,35,64,0.06)] focus-ring cursor-pointer"
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#EDF8E4] flex items-center justify-center text-[#56B317] shrink-0 mt-0.5">
                    <Briefcase className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-[15px] font-bold text-[#0C2340] group-hover:text-[#0095D9] transition-colors leading-snug">
                      {project.title}
                    </h3>
                    <div className="mt-1.5 text-xs text-[#5A7082]">
                      {project.region}
                    </div>
                  </div>
                </div>

                <span
                  className="w-8 h-8 rounded-full bg-[#E6F5FC] group-hover:bg-[#0095D9] text-[#0095D9] group-hover:text-white flex items-center justify-center shrink-0 transition-colors"
                  aria-hidden="true"
                >
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERT LEADERSHIP TEAM */}
      <section
        id="team"
        className="scroll-mt-20 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-[1160px] mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340] tracking-tight">
              {content.team.heading}
            </h2>
            <div
              className="w-16 h-1 bg-[#56B317] rounded-full mx-auto mt-3"
              aria-hidden="true"
            />
            <p className="mt-4 text-sm sm:text-[15px] text-[#435768]">
              {content.team.subheading}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
            {content.team.items.map((member) => (
              <article
                key={member.id}
                data-stagger
                className="bg-white rounded-2xl border border-[#DBE8E2] p-5 flex flex-col justify-between text-start"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#E6F5FC] flex items-center justify-center text-[#0095D9] mb-4">
                    <User className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-sm font-bold text-[#0C2340] leading-snug">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#56B317]">
                    {member.role}
                  </p>
                </div>
                <p className="mt-3 pt-3 border-t border-[#EDF3F0] text-[11px] leading-relaxed text-[#5A7082]">
                  {member.domain}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WORK WITH US / CONTACT INFORMATION & TECHNICAL PROPOSAL FORM */}
      <section
        id="contact"
        className="scroll-mt-20 pb-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="relative max-w-[1160px] mx-auto bg-white rounded-2xl border border-[#DBE8E2] shadow-[0_8px_28px_rgba(12,35,64,0.05)] overflow-hidden p-6 sm:p-10 lg:p-12">
          {/* Subtle river-blue & lime-green corner accent wave matching mockup */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 start-0 w-64 h-28 opacity-85"
            viewBox="0 0 260 112"
          >
            <path d="M0 32 Q 70 28 125 75 T 230 112 L 0 112 Z" fill="#E0F3FC" />
            <path
              d="M0 78 Q 95 72 175 112 L 0 112 Z"
              fill="#9FE248"
              fillOpacity="0.65"
            />
          </svg>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left: Work With Us + Verified Contact Info */}
            <div className="lg:col-span-5 text-start">
              <h2 className="text-3xl font-extrabold text-[#0C2340] tracking-tight">
                {content.contact.heading}
              </h2>
              <div
                className="w-16 h-1 bg-[#56B317] rounded-full mt-3"
                aria-hidden="true"
              />
              <p className="mt-4 text-sm leading-relaxed text-[#435768]">
                {content.contact.subheading}
              </p>

              <dl className="mt-7 space-y-4 text-sm">
                <div className="flex items-center gap-3">
                  <Mail
                    className="w-4 h-4 text-[#56B317] shrink-0"
                    aria-hidden="true"
                  />
                  <dt className="sr-only">{content.contact.emailLabel}</dt>
                  <dd>
                    <a
                      href={`mailto:${content.contact.email}`}
                      className="font-medium text-[#0C2340] hover:text-[#0095D9] transition-colors focus-ring rounded"
                    >
                      {content.contact.email}
                    </a>
                  </dd>
                </div>

                <div className="flex items-center gap-3">
                  <Phone
                    className="w-4 h-4 text-[#56B317] shrink-0"
                    aria-hidden="true"
                  />
                  <dt className="sr-only">{content.contact.phoneLabel}</dt>
                  <dd>
                    <a
                      href="tel:+93796645685"
                      dir="ltr"
                      className="font-medium text-[#0C2340] hover:text-[#0095D9] transition-colors tabular-nums focus-ring rounded inline-block"
                    >
                      {content.contact.phone}
                    </a>
                  </dd>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-4 h-4 text-[#56B317] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <dt className="sr-only">{content.contact.addressLabel}</dt>
                  <dd className="font-medium text-[#0C2340]">
                    {content.contact.address}
                  </dd>
                </div>

                <div className="flex items-center gap-3">
                  <FileBadge
                    className="w-4 h-4 text-[#56B317] shrink-0"
                    aria-hidden="true"
                  />
                  <dt className="sr-only">{content.contact.licenseLabel}</dt>
                  <dd className="font-medium text-[#0C2340] tabular-nums">
                    {content.contact.license}
                  </dd>
                </div>

                <div className="flex items-center gap-3">
                  <FileText
                    className="w-4 h-4 text-[#56B317] shrink-0"
                    aria-hidden="true"
                  />
                  <dt className="sr-only">{content.contact.tinLabel}</dt>
                  <dd
                    dir="ltr"
                    className="font-medium text-[#0C2340] tabular-nums inline-block"
                  >
                    {content.contact.tin}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Right: Technical Proposal Inquiry Form */}
            <div className="lg:col-span-7 lg:border-s lg:border-[#E5EFEA] lg:ps-10 text-start">
              <h3 className="text-lg font-bold text-[#0C2340]">
                {content.contact.formTitle}
              </h3>

              {saved ? (
                <InquirySaved onReset={() => returnToForm(true)} resetLabel={content.contact.resetFormLabel} />
              ) : preparedDraft ? (
                <div data-motion-enter className="mt-5 rounded-xl bg-[#F3F9F7] border border-[#CFE0D8] p-6 space-y-4">
                  <div className="flex items-center gap-2.5 text-[#094A25] font-bold text-base">
                    <Mail
                      className="w-5 h-5 text-[#56B317] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{content.contact.draftTitle}</span>
                  </div>
                  <p id="home-email-instructions" className="text-sm leading-relaxed text-[#3B5063]">
                    {content.contact.draftBody}
                  </p>
                  <InquiryEmailActions
                    recipient={content.contact.email}
                    draft={preparedDraft}
                    instructionsId="home-email-instructions"
                    resetLabel={content.contact.resetFormLabel}
                    onEdit={() => returnToForm(false)}
                    onReset={() => returnToForm(true)}
                  />
                </div>
              ) : (
                <form
                  onSubmit={handleFormSubmit}
                  noValidate
                  className="mt-5"
                  aria-busy={saving}
                >
                  <fieldset disabled={saving} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="inquiry-name"
                          className="block text-xs font-semibold text-[#2A3F54] mb-1.5"
                        >
                          {content.contact.nameLabel}{' '}
                          <span className="text-[#0095D9]" aria-hidden="true">*</span>
                        </label>
                        <input
                          ref={nameInputRef}
                          id="inquiry-name"
                          maxLength={inquiryLimits.name}
                          type="text"
                          value={formName}
                          onChange={(e) => {
                            setFormName(e.target.value);
                            clearFieldError('name');
                          }}
                          aria-invalid={Boolean(fieldErrors.name)}
                          aria-describedby={fieldErrors.name ? 'inquiry-name-error' : undefined}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4E2DC] bg-[#FBFDFC] text-sm text-[#0C2340] focus-ring"
                          required
                        />
                        {fieldErrors.name && (
                          <p id="inquiry-name-error" className="mt-1 text-xs font-medium text-[#B91C1C]">
                            {fieldErrors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-email"
                          className="block text-xs font-semibold text-[#2A3F54] mb-1.5"
                        >
                          {content.contact.emailInputLabel}{' '}
                          <span className="text-[#0095D9]" aria-hidden="true">*</span>
                        </label>
                        <input
                          ref={emailInputRef}
                          id="inquiry-email"
                          maxLength={inquiryLimits.email}
                          type="email"
                          value={formEmail}
                          onChange={(e) => {
                            setFormEmail(e.target.value);
                            clearFieldError('email');
                          }}
                          aria-invalid={Boolean(fieldErrors.email)}
                          aria-describedby={fieldErrors.email ? 'inquiry-email-error' : undefined}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4E2DC] bg-[#FBFDFC] text-sm text-[#0C2340] focus-ring"
                          required
                        />
                        {fieldErrors.email && (
                          <p id="inquiry-email-error" className="mt-1 text-xs font-medium text-[#B91C1C]">
                            {fieldErrors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="inquiry-org"
                          className="block text-xs font-semibold text-[#2A3F54] mb-1.5"
                        >
                          {content.contact.orgLabel}
                        </label>
                        <input
                          ref={orgInputRef}
                          id="inquiry-org"
                          maxLength={inquiryLimits.organization}
                          type="text"
                          value={formOrg}
                          onChange={(e) => {
                            setFormOrg(e.target.value);
                            clearFieldError('organization');
                          }}
                          aria-invalid={Boolean(fieldErrors.organization)}
                          aria-describedby={fieldErrors.organization ? 'inquiry-org-error' : undefined}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4E2DC] bg-[#FBFDFC] text-sm text-[#0C2340] focus-ring"
                        />
                        {fieldErrors.organization && (
                          <p id="inquiry-org-error" className="mt-1 text-xs font-medium text-[#B91C1C]">
                            {fieldErrors.organization}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-service"
                          className="block text-xs font-semibold text-[#2A3F54] mb-1.5"
                        >
                          {content.contact.serviceSelectLabel}
                        </label>
                        <select
                          ref={serviceInputRef}
                          id="inquiry-service"
                          value={formService}
                          onChange={(e) => {
                            setFormService(e.target.value);
                            clearFieldError('service');
                          }}
                          aria-invalid={Boolean(fieldErrors.service)}
                          aria-describedby={fieldErrors.service ? 'inquiry-service-error' : undefined}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4E2DC] bg-[#FBFDFC] text-sm text-[#0C2340] focus-ring"
                        >
                          <option value="">{content.hero.primaryCta}</option>
                          {content.services.items.map((srv) => (
                            <option key={srv.id} value={srv.title}>
                              {srv.title}
                            </option>
                          ))}
                          <option value={content.subpages.platform.title}>
                            {content.subpages.platform.title}
                          </option>
                          <option value={content.subpages.bulletins.title}>
                            {content.subpages.bulletins.title}
                          </option>
                        </select>
                        {fieldErrors.service && (
                          <p id="inquiry-service-error" className="mt-1 text-xs font-medium text-[#B91C1C]">
                            {fieldErrors.service}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-message"
                        className="block text-xs font-semibold text-[#2A3F54] mb-1.5"
                      >
                        {content.contact.messageLabel}{' '}
                        <span className="text-[#0095D9]" aria-hidden="true">*</span>
                      </label>
                      <textarea
                        ref={messageInputRef}
                        id="inquiry-message"
                        maxLength={inquiryLimits.message}
                        rows={3}
                        value={formMessage}
                        onChange={(e) => {
                          setFormMessage(e.target.value);
                          clearFieldError('message');
                        }}
                        aria-invalid={Boolean(fieldErrors.message)}
                        aria-describedby={fieldErrors.message ? 'inquiry-message-error' : undefined}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4E2DC] bg-[#FBFDFC] text-sm text-[#0C2340] focus-ring"
                        required
                      />
                      {fieldErrors.message && (
                        <p id="inquiry-message-error" className="mt-1 text-xs font-medium text-[#B91C1C]">
                          {fieldErrors.message}
                        </p>
                      )}
                    </div>

                    {hasFieldErrors && (
                      <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                        {content.contact.validationError}
                      </p>
                    )}
                    {submissionError && (
                      <p role="alert" className="text-xs font-medium text-[#B91C1C]">{submissionError}</p>
                    )}

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="submit"
                        className="px-6 py-2.5 rounded-lg bg-[#56B317] hover:bg-[#489912] text-white text-sm font-semibold transition-colors focus-ring cursor-pointer disabled:opacity-60"
                      >
                        {saving ? 'Saving…' : 'Send Inquiry'}
                      </button>
                      <button type="button" onClick={prepareEmail} className="rounded-lg border border-[#DBE8E2] bg-white px-4 py-2.5 text-xs font-semibold text-[#0C2340] hover:bg-[#F3F9F7] focus-ring cursor-pointer disabled:opacity-60">
                        {content.contact.submitLabel}
                      </button>
                    </div>
                  </fieldset>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
