import { ServiceImageGallery } from './ServiceImageGallery';
import {
  BarChart3,
  Building2,
  CheckCircle2,
  Compass,
  Droplet,
  GraduationCap,
  Layers,
  Search,
  Thermometer,
  TriangleAlert,
  Users,
  Waves,
} from 'lucide-react';
import { SiteContent } from '../data/content';
import { DETAILED_SERVICES, DetailedServiceSection } from '../data/servicesData';

interface ServicesPageProps {
  content: SiteContent;
  onBackHome: () => void;
  onRequestContact?: (topic: string) => void;
}

function ServiceSectionIcon({
  icon,
  accent,
}: {
  icon: DetailedServiceSection['icon'];
  accent: DetailedServiceSection['accent'];
}) {
  const color = accent === 'lime' ? 'text-[#56B317]' : 'text-[#0095D9]';
  const cls = `w-7 h-7 ${color} shrink-0 stroke-[1.75]`;

  switch (icon) {
    case 'thermometer':
      return <Thermometer className={cls} aria-hidden="true" />;
    case 'droplet':
      return <Droplet className={cls} aria-hidden="true" />;
    case 'triangle':
      return <TriangleAlert className={cls} aria-hidden="true" />;
    case 'building':
      return <Building2 className={cls} aria-hidden="true" />;
    case 'users':
      return <Users className={cls} aria-hidden="true" />;
    case 'waves':
      return <Waves className={cls} aria-hidden="true" />;
    case 'compass':
      return <Compass className={cls} aria-hidden="true" />;
    case 'barchart':
      return <BarChart3 className={cls} aria-hidden="true" />;
  }
}

function StepIcon({
  icon,
}: {
  icon: SiteContent['subpages']['servicesPage']['howWeWorkSteps'][number]['icon'];
}) {
  const cls = 'w-8 h-8 text-[#84CC16] shrink-0 stroke-[1.75]';
  switch (icon) {
    case 'search':
      return <Search className={cls} aria-hidden="true" />;
    case 'chart':
      return <BarChart3 className={cls} aria-hidden="true" />;
    case 'layers':
      return <Layers className={cls} aria-hidden="true" />;
    case 'graduation':
      return <GraduationCap className={cls} aria-hidden="true" />;
  }
}

export function ServicesPage({ content, onBackHome }: ServicesPageProps) {
  const sp = content.subpages.servicesPage;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ block: 'start' });
    }
  };

  return (
    <div className="bg-[#F3F9F7]">
      {/* Page Header Band */}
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
              onClick={onBackHome}
              className="hover:text-[#0095D9] transition-colors focus-ring rounded cursor-pointer"
            >
              {sp.breadcrumbHome}
            </button>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#0C2340]">
              {sp.breadcrumbCurrent}
            </span>
          </nav>

          <div className="mt-5 max-w-3xl">
            <p className="text-xs font-semibold text-[#0095D9] tracking-wide">
              What We Do
            </p>
            <h1 className="mt-2 text-3xl sm:text-[42px] font-extrabold text-[#0C2340] leading-[1.14] tracking-tight">
              {sp.pageTitle}
            </h1>
            <div
              className="w-16 h-1 bg-[#56B317] rounded-full mt-4"
              aria-hidden="true"
            />
            <p className="mt-5 text-[15px] sm:text-base leading-[1.7] text-[#2A3F54] font-medium">
              {sp.pageSubtitle}
            </p>
            <p className="mt-2.5 text-sm sm:text-[15px] leading-[1.7] text-[#435768]">
              Expert solutions for Afghanistan&apos;s most complex environmental,
              engineering, and surveying challenges.
            </p>
          </div>

          {/* Section Jump Index */}
          <nav
            aria-label="Service sections directory"
            className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
          >
            {DETAILED_SERVICES.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => scrollToSection(service.id)}
                className="group flex items-center gap-3 rounded-xl border border-[#DBE8E2] bg-white/95 hover:border-[#0095D9]/65 px-4 py-3 text-left transition-colors focus-ring cursor-pointer"
              >
                <span className="text-xs font-bold text-[#0095D9] tabular-nums shrink-0">
                  {service.number}
                </span>
                <span className="text-xs sm:text-[13px] font-semibold text-[#0C2340] group-hover:text-[#0095D9] transition-colors leading-snug">
                  {service.title}
                </span>
              </button>
            ))}
          </nav>
        </div>
      </section>

      {/* Eight Dedicated Service Sections (01 - 08) */}
      <div>
        {DETAILED_SERVICES.map((service, idx) => {
          const isEvenSection = idx % 2 === 0;
          const sectionBg = isEvenSection ? 'bg-white' : 'bg-[#F3F9F7]';
          const innerSurface = isEvenSection ? 'bg-[#F7FBFA]' : 'bg-white';
          const iconTileBg =
            service.accent === 'lime' ? 'bg-[#EDF8E4]' : 'bg-[#E6F5FC]';

          const subgroupColsClass =
            service.subgroups.length === 3
              ? 'lg:grid-cols-3'
              : 'lg:grid-cols-2';

          const toolsColsClass =
            service.tools.length > 4
              ? 'grid-cols-2 sm:grid-cols-4'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';

          return (
            <section
              key={service.id}
              id={service.id}
              aria-labelledby={`service-heading-${service.id}`}
              className={`scroll-mt-24 py-14 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#E3EFEA] ${sectionBg}`}
            >
              <div className="max-w-[1160px] mx-auto space-y-8">
                {/* Service Header & Full Intro */}
                <div className="flex flex-col md:flex-row md:items-start gap-5">
                  <div
                    className={`w-14 h-14 rounded-2xl ${iconTileBg} flex items-center justify-center shrink-0`}
                  >
                    <ServiceSectionIcon
                      icon={service.icon}
                      accent={service.accent}
                    />
                  </div>
                  <div className="max-w-4xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#435768]">
                      <span className="font-bold text-[#0095D9] tabular-nums">
                        {service.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#56B317] font-semibold">
                        {service.category}
                      </span>
                    </div>
                    <h2
                      id={`service-heading-${service.id}`}
                      className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0C2340] tracking-tight"
                    >
                      {service.title}
                    </h2>
                    <div
                      className="w-12 h-1 bg-[#56B317] rounded-full mt-3"
                      aria-hidden="true"
                    />
                    <p className="mt-4 text-[15px] sm:text-base leading-[1.7] text-[#2A3F54]">
                      {service.intro}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#435768]">
                      {service.summary}
                    </p>
                  </div>
                </div>

                <ServiceImageGallery images={service.images} />

                {/* Technical Tools & Methods Grid */}
                {service.tools.length > 0 && (
                  <div className={`grid gap-3.5 ${toolsColsClass}`}>
                    {service.tools.map((tool) => (
                      <div
                        key={tool.name}
                        className={`rounded-xl border border-[#DBE8E2] ${innerSurface} px-4 py-3.5`}
                      >
                        <div className="text-sm font-bold text-[#0C2340]">
                          {tool.name}
                        </div>
                        <div className="mt-0.5 text-xs text-[#435768]">
                          {tool.discipline}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Methodology Callout */}
                <div
                  className={`rounded-2xl border border-[#DBE8E2] ${innerSurface} p-6 sm:p-7`}
                >
                  <h3 className="text-base sm:text-lg font-bold text-[#0C2340]">
                    {service.methodHeading}
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] leading-[1.7] text-[#3B5063] max-w-4xl">
                    {service.methodDescription}
                  </p>
                </div>

                {/* Capabilities, Services & Deliverables Subgroups */}
                <div className={`grid grid-cols-1 ${subgroupColsClass} gap-5`}>
                  {service.subgroups.map((group) => (
                    <div
                      key={group.heading}
                      className={`rounded-2xl border border-[#DBE8E2] ${innerSurface} p-6`}
                    >
                      <h3 className="text-sm font-bold text-[#0095D9] pb-3 border-b border-[#E3EFEA]">
                        {group.heading}
                      </h3>
                      <ul className="mt-4 space-y-2.5">
                        {group.items.map((item, itemIdx) => (
                          <li
                            key={itemIdx}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-[#1E3448]"
                          >
                            <CheckCircle2
                              className="w-4 h-4 text-[#56B317] shrink-0 mt-1"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* How We Work (Restrained Dark-Green Feature Band) */}
      <section className="px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="max-w-[1160px] mx-auto bg-[#094A25] rounded-2xl px-6 sm:px-10 py-10 sm:py-12 text-white">
          <div className="text-center">
            <h2 className="text-2xl sm:text-[28px] font-bold tracking-tight">
              {sp.howWeWorkHeading}
            </h2>
            <div
              className="w-16 h-1 bg-[#84CC16] rounded-full mx-auto mt-3"
              aria-hidden="true"
            />
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/15">
            {sp.howWeWorkSteps.map((step) => (
              <div
                key={step.id}
                className="py-5 sm:py-2 sm:px-6 first:ps-0 last:pe-0 flex items-start gap-3.5 text-left"
              >
                <StepIcon icon={step.icon} />
                <div>
                  <h3 className="text-base font-bold text-white leading-snug">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#D4EAE0]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
