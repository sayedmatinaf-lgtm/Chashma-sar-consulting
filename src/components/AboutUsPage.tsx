import { SocialIcon } from './SocialIcon';
import {
  ArrowRight,
  Building2,
  Calendar,
  Compass,
  Droplets,
  ExternalLink,
  FileBadge,
  FileText,
  GraduationCap,
  Layers,
  Mail,
  Map as MapIcon,
  MapPin,
  Mic,
  Phone,
  Radio,
  ShieldCheck,
  Thermometer,
  Users,
} from 'lucide-react';
import { PageRoute, SiteContent } from '../data/content';
import {
  ABOUT_OVERVIEW,
  DETAILED_PROJECTS,
  DETAILED_TEAM,
  PROJECT_PUBLICATIONS,
  PROJECTS_PAGE_META,
  RESEARCH_METHODS,
  TEAM_PAGE_META,
  WHY_CHASHMA_SAR_DETAILS,
} from '../data/aboutData';

interface AboutUsPageProps {
  content: SiteContent;
  onNavigate: (route: PageRoute, anchor?: string) => void;
}

function ReasonIcon({
  icon,
}: {
  icon: (typeof WHY_CHASHMA_SAR_DETAILS)[number]['icon'];
}) {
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

function MethodIcon({
  icon,
}: {
  icon: (typeof RESEARCH_METHODS)[number]['icon'];
}) {
  const cls = 'w-5 h-5 text-[#0095D9] shrink-0';
  switch (icon) {
    case 'map':
      return <MapIcon className={cls} aria-hidden="true" />;
    case 'compass':
      return <Compass className={cls} aria-hidden="true" />;
    case 'clipboard':
      return <FileText className={cls} aria-hidden="true" />;
    case 'mic':
      return <Mic className={cls} aria-hidden="true" />;
    case 'users':
      return <Users className={cls} aria-hidden="true" />;
    case 'thermometer':
      return <Thermometer className={cls} aria-hidden="true" />;
  }
}

export function AboutUsPage({ content, onNavigate }: AboutUsPageProps) {
  return (
    <div className="bg-[#F3F9F7]">
      {/* Page Header Band: About Chashma-Sar */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#EDF6F4] via-[#F3F9F7] to-[#F3F9F7] pt-10 pb-14 sm:pt-12 sm:pb-16 border-b border-[#E3EFEA]">
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-60"
          viewBox="0 0 1440 360"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M-40 285 C 240 220, 480 315, 820 265 C 1090 225, 1280 260, 1480 205"
            fill="none"
            stroke="#0095D9"
            strokeOpacity="0.12"
            strokeWidth="1.5"
          />
          <path
            d="M-40 318 C 280 255, 520 335, 860 290 C 1120 255, 1300 285, 1480 245"
            fill="none"
            stroke="#56B317"
            strokeOpacity="0.12"
            strokeWidth="1.2"
          />
          <path
            d="M 0 325 Q 360 275 720 325 T 1440 290 L 1440 360 L 0 360 Z"
            fill="#0095D9"
            fillOpacity="0.08"
          />
          <path
            d="M 760 360 Q 1120 265 1440 250 L 1440 360 Z"
            fill="#56B317"
            fillOpacity="0.14"
          />
        </svg>

        <div className="relative z-10 max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-medium text-[#5A7082]"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-[#0095D9] transition-colors focus-ring rounded cursor-pointer"
            >
              Home
            </button>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#0C2340]">About Us</span>
          </nav>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[#0095D9]">
                {ABOUT_OVERVIEW.eyebrow}
              </p>
              <h1 className="mt-2 text-3xl sm:text-[42px] font-extrabold text-[#0C2340] leading-[1.14] tracking-tight">
                {ABOUT_OVERVIEW.title}
              </h1>
              <div
                className="w-16 h-1 bg-[#56B317] rounded-full mt-4"
                aria-hidden="true"
              />
              <p className="mt-5 text-[15px] sm:text-base leading-[1.7] text-[#2A3F54] font-medium">
                {ABOUT_OVERVIEW.lead}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#435768]">
                {ABOUT_OVERVIEW.secondaryLead}
              </p>

              {/* Quick Section & Dedicated Page Links */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('team')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0095D9] hover:bg-[#007BB5] text-white text-sm font-semibold transition-colors whitespace-nowrap focus-ring cursor-pointer"
                >
                  <span>Explore Team Page</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white hover:bg-[#EDF6F4] border border-[#0095D9]/65 text-[#0C2340] text-sm font-semibold transition-colors whitespace-nowrap focus-ring cursor-pointer"
                >
                  <span>Explore Projects Page</span>
                  <ArrowRight className="w-4 h-4 text-[#0095D9]" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Clean Empty Overview Visual Frame (no unavailable cover image exists) */}
            <div className="lg:col-span-5" aria-hidden="true">
              <div className="rounded-2xl border border-[#DBE8E2] bg-white/80 aspect-[16/10]" />
            </div>
          </div>

          {/* Existing Platform Stats & Official Registration Card */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 bg-white rounded-2xl border border-[#DBE8E2] grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#E6EFEA]">
              {content.stats.map((stat, idx) => (
                <div key={idx} className="p-5 flex flex-col justify-center">
                  <div className="text-2xl font-extrabold text-[#0095D9] tabular-nums">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs font-semibold text-[#2A3F54]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-5 bg-white rounded-2xl border border-[#DBE8E2] p-5 space-y-2.5 text-xs text-[#2A3F54]">
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-[#56B317] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="font-semibold text-[#0C2340]">
                  {ABOUT_OVERVIEW.headquarters}
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <FileBadge
                  className="w-4 h-4 text-[#0095D9] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="tabular-nums">
                  {ABOUT_OVERVIEW.registrationLine}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-1 text-xs">
                <a
                  href={`mailto:${ABOUT_OVERVIEW.email}`}
                  className="inline-flex items-center gap-1.5 font-medium text-[#0095D9] hover:text-[#0C2340] transition-colors focus-ring rounded"
                >
                  <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{ABOUT_OVERVIEW.email}</span>
                </a>
                <a
                  href="tel:+93796645685"
                  className="inline-flex items-center gap-1.5 font-medium text-[#0C2340] hover:text-[#0095D9] transition-colors tabular-nums focus-ring rounded"
                >
                  <Phone className="w-3.5 h-3.5 text-[#56B317] shrink-0" aria-hidden="true" />
                  <span>{ABOUT_OVERVIEW.phone}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Chashma-Sar (Restrained Dark-Green Band) */}
      <section className="py-12 sm:py-14 px-4 sm:px-6 lg:px-8 bg-white border-b border-[#E3EFEA]">
        <div className="max-w-[1160px] mx-auto bg-[#094A25] rounded-2xl px-6 sm:px-10 py-10 sm:py-12 text-white">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              {content.reasons.heading}
            </h2>
            <div
              className="w-14 h-1 bg-[#84CC16] rounded-full mx-auto mt-3"
              aria-hidden="true"
            />
          </div>

          <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/15">
            {WHY_CHASHMA_SAR_DETAILS.map((reason) => (
              <div
                key={reason.id}
                className="py-5 sm:py-2 sm:px-6 first:ps-0 last:pe-0 flex flex-col gap-3 text-left"
              >
                <div className="flex items-center gap-3">
                  <ReasonIcon icon={reason.icon} />
                  <h3 className="text-base font-bold leading-snug text-white">
                    {reason.title}
                  </h3>
                </div>
                <p className="text-xs leading-relaxed text-[#E6F4EC] font-medium">
                  {reason.summary}
                </p>
                <p className="text-xs leading-relaxed text-[#CFE5D9]">
                  {reason.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expert Leadership Team (Full Biographies + Portraits) */}
      <section
        id="about-team"
        className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#E3EFEA] bg-[#F3F9F7]"
      >
        <div className="max-w-[1160px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold text-[#0095D9]">
                {TEAM_PAGE_META.eyebrow}
              </p>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0C2340] tracking-tight">
                {TEAM_PAGE_META.title}
              </h2>
              <div
                className="w-12 h-1 bg-[#56B317] rounded-full mt-3"
                aria-hidden="true"
              />
              <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#3B5063]">
                {TEAM_PAGE_META.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('team')}
              className="self-start md:self-end inline-flex items-center gap-1.5 text-xs font-semibold text-[#0095D9] hover:text-[#0C2340] transition-colors whitespace-nowrap focus-ring rounded cursor-pointer"
            >
              <span>Dedicated Team Page</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Team Stats Row */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TEAM_PAGE_META.stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-white rounded-xl border border-[#DBE8E2] p-5"
              >
                <div className="text-2xl font-extrabold text-[#0095D9] tabular-nums">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm font-bold text-[#0C2340]">
                  {stat.label}
                </div>
                <div className="mt-1 text-xs text-[#435768]">{stat.detail}</div>
              </div>
            ))}
          </div>

          {/* Team Member Profiles */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DETAILED_TEAM.map((member) => (
              <article
                key={member.id}
                className="bg-white rounded-2xl border border-[#DBE8E2] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start gap-4">
                    <div className="w-20 h-20 rounded-xl overflow-hidden border border-[#DBE8E2] bg-[#EDF6F4] shrink-0">
                      <img
                        src={member.photoSrc}
                        alt={member.photoAlt}
                        loading="lazy"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#0C2340] leading-snug">
                        {member.name}
                      </h3>
                      <div className="mt-1 text-xs font-semibold text-[#56B317]">
                        {member.role}
                      </div>
                      <div className="mt-1 text-[11px] font-medium text-[#0095D9]">
                        {member.credentials}
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 text-xs font-medium text-[#5A7082]">
                    {member.domain}
                  </div>

                  <div className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-[#3B5063]">
                    {member.bioParagraphs.map((para, pIdx) => (
                      <p key={pIdx}>{para}</p>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E8F1ED] space-y-3">
                  <div className="text-xs text-[#2A3F54] leading-relaxed">
                    {member.areas.join(' · ')}
                  </div>

                  {(member.linkedinUrl || member.email) && (
                    <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
                      {member.linkedinUrl && (
                        <a
                          href={member.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#0095D9] hover:text-[#0C2340] transition-colors focus-ring rounded"
                        >
                          <SocialIcon platform="LinkedIn" className="w-3.5 h-3.5" />
                          <span>LinkedIn</span>
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      )}
                      {member.email && (
                        <a
                          href={`mailto:${member.email}`}
                          className="inline-flex items-center gap-1 text-[#0C2340] hover:text-[#0095D9] transition-colors focus-ring rounded"
                        >
                          <Mail className="w-3 h-3 text-[#56B317]" aria-hidden="true" />
                          <span>{member.email}</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* Organizations & Media Recognition */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-white rounded-2xl border border-[#DBE8E2] p-6">
              <h3 className="text-base font-bold text-[#0C2340]">
                {TEAM_PAGE_META.partnershipsHeading}
              </h3>
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {TEAM_PAGE_META.partnerships.map((partner) => (
                  <div
                    key={partner.name}
                    className="rounded-xl border border-[#DBE8E2] bg-[#F7FBFA] p-3"
                  >
                    <div className="text-sm font-bold text-[#0C2340]">
                      {partner.name}
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#435768]">
                      {partner.role}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-white rounded-2xl border border-[#DBE8E2] p-6 flex flex-col justify-between">
              <div>
                <h3 className="text-base font-bold text-[#0C2340]">
                  {TEAM_PAGE_META.mediaHeading}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#435768]">
                  {TEAM_PAGE_META.mediaDescription}
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-[#E8F1ED] text-xs font-semibold text-[#0095D9] leading-relaxed">
                {TEAM_PAGE_META.mediaOutlets.join(' · ')}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Project Portfolio (Complete Descriptions, Images & Publications) */}
      <section
        id="about-projects"
        className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white"
      >
        <div className="max-w-[1160px] mx-auto space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold text-[#56B317]">
                {PROJECTS_PAGE_META.eyebrow}
              </p>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0C2340] tracking-tight">
                {PROJECTS_PAGE_META.title}
              </h2>
              <div
                className="w-12 h-1 bg-[#56B317] rounded-full mt-3"
                aria-hidden="true"
              />
              <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#3B5063]">
                {PROJECTS_PAGE_META.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="self-start md:self-end inline-flex items-center gap-1.5 text-xs font-semibold text-[#0095D9] hover:text-[#0C2340] transition-colors whitespace-nowrap focus-ring rounded cursor-pointer"
            >
              <span>Dedicated Projects Page</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Research Impact Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {PROJECTS_PAGE_META.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-[#DBE8E2] bg-[#F7FBFA] p-5"
              >
                <div className="text-2xl font-extrabold text-[#0095D9] tabular-nums">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs font-bold text-[#0C2340]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Full Project Cards with Matched Local Assets */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {DETAILED_PROJECTS.map((project) => (
              <article
                key={project.id}
                className="rounded-2xl border border-[#DBE8E2] bg-[#F7FBFA] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="rounded-xl overflow-hidden border border-[#DBE8E2] bg-white aspect-[16/10]">
                    <img
                      src={project.imageSrc}
                      alt={project.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {project.secondaryImageSrc && (
                    <div className="mt-3 rounded-xl overflow-hidden border border-[#DBE8E2] bg-white aspect-[16/9]">
                      <img
                        src={project.secondaryImageSrc}
                        alt={project.secondaryImageAlt || project.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <div className="mt-4 text-xs font-semibold text-[#0095D9]">
                    {project.status} · {project.categoryLine}
                  </div>
                  <h3 className="mt-1.5 text-lg font-bold text-[#0C2340] leading-snug">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#3B5063]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E3EFEA] space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#2A3F54]">
                    {project.meta.map((m, mIdx) => (
                      <div
                        key={mIdx}
                        className="rounded-lg bg-white border border-[#DBE8E2] px-3 py-2"
                      >
                        <span className="font-semibold text-[#0C2340]">
                          {m.label}:
                        </span>{' '}
                        <span className="tabular-nums">{m.value}</span>
                      </div>
                    ))}
                  </div>

                  {(project.accessUrl || project.publicationUrl) && (
                    <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-semibold">
                      {project.accessUrl && (
                        <a
                          href={project.accessUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#0095D9] hover:text-[#0C2340] transition-colors focus-ring rounded"
                        >
                          <span>{project.accessLabel}</span>
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      )}
                      {project.publicationUrl && (
                        <a
                          href={project.publicationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#56B317] hover:text-[#0C2340] transition-colors focus-ring rounded"
                        >
                          <span>{project.publicationLabel}</span>
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* Research Methods & Tools */}
          <div>
            <h3 className="text-xl font-bold text-[#0C2340]">
              Research Methods &amp; Tools
            </h3>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {RESEARCH_METHODS.map((method) => (
                <div
                  key={method.title}
                  className="rounded-xl border border-[#DBE8E2] bg-[#F7FBFA] p-5"
                >
                  <div className="flex items-center gap-2.5">
                    <MethodIcon icon={method.icon} />
                    <h4 className="text-sm font-bold text-[#0C2340]">
                      {method.title}
                    </h4>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#435768]">
                    {method.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Peer-Reviewed Publications */}
          <div>
            <h3 className="text-xl font-bold text-[#0C2340]">
              Peer-Reviewed Research &amp; Technical Reports
            </h3>
            <div className="mt-5 grid grid-cols-1 lg:grid-cols-3 gap-5">
              {PROJECT_PUBLICATIONS.map((pub) => (
                <article
                  key={pub.number}
                  className="rounded-2xl border border-[#DBE8E2] bg-[#F7FBFA] p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="text-xs font-semibold text-[#56B317]">
                      {pub.venue}
                    </div>
                    <h4 className="mt-1.5 text-base font-bold text-[#0C2340] leading-snug">
                      {pub.title}
                    </h4>
                    <div className="mt-2 text-xs font-medium text-[#0095D9]">
                      {pub.authors}
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#3B5063]">
                      {pub.description}
                    </p>
                  </div>

                  {pub.externalUrl && (
                    <div className="mt-4 pt-3 border-t border-[#E3EFEA]">
                      <a
                        href={pub.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#0095D9] hover:text-[#0C2340] transition-colors focus-ring rounded"
                      >
                        <span>{pub.externalLabel}</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>

          {/* Research & Water-Management Focus Band */}
          <div className="bg-[#094A25] rounded-2xl p-6 sm:p-10 text-white">
            <div className="text-center">
              <h3 className="text-2xl font-bold tracking-tight">
                {PROJECTS_PAGE_META.focusHeading}
              </h3>
              <div
                className="w-14 h-1 bg-[#84CC16] rounded-full mx-auto mt-3"
                aria-hidden="true"
              />
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/15">
              {PROJECTS_PAGE_META.focusItems.map((item) => (
                <div
                  key={item.title}
                  className="py-4 md:py-2 md:px-8 first:ps-0 last:pe-0 flex items-start gap-4"
                >
                  {item.icon === 'layers' ? (
                    <Layers
                      className="w-8 h-8 text-[#84CC16] shrink-0"
                      aria-hidden="true"
                    />
                  ) : (
                    <Droplets
                      className="w-8 h-8 text-[#84CC16] shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  <div>
                    <h4 className="text-lg font-bold text-white">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#D4EAE0]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
