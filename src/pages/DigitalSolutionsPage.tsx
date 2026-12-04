import { RouteLink } from '../components/RouteLink';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Compass,
  Database,
  Mail,
  Map as MapIcon,
  ShieldAlert,
  Smartphone,
} from 'lucide-react';
import { SiteContent } from '../data/content';
import {
  DIGITAL_SOLUTIONS_DATA,
  DigitalHighlightCard,
} from '../data/resourcesData';

interface DigitalSolutionsPageProps {
  content: SiteContent;
  onRequestContact: (topic: string) => void;
}

function HighlightIcon({ icon }: { icon: DigitalHighlightCard['icon'] }) {
  const cls = 'w-5 h-5 text-[#0095D9] shrink-0';
  switch (icon) {
    case 'chart':
      return <BarChart3 className={cls} aria-hidden="true" />;
    case 'map':
      return <MapIcon className={cls} aria-hidden="true" />;
    case 'phone':
      return <Smartphone className={cls} aria-hidden="true" />;
    case 'alert':
      return <ShieldAlert className={cls} aria-hidden="true" />;
  }
}

export function DigitalSolutionsPage({
  content,
  onRequestContact,
}: DigitalSolutionsPageProps) {
  const sp = content.subpages.digitalSolutions;
  const ds = DIGITAL_SOLUTIONS_DATA;

  return (
    <div className="bg-[#F3F9F7]">
      {/* Hero Header Band */}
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
            <RouteLink
              route="home"
              className="hover:text-[#0095D9] transition-colors focus-ring rounded cursor-pointer"
            >
              Home
            </RouteLink>
            <span aria-hidden="true">/</span>
            <span className="text-[#5A7082]">Resources</span>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#0C2340]">
              Digital Solutions
            </span>
          </nav>

          <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#0095D9]">
                <span>{ds.eyebrow}</span>
                <span aria-hidden="true" className="text-[#9AB0BF]">
                  ·
                </span>
                <span className="text-[#56B317]">{sp.eyebrow}</span>
              </div>
              <h1 className="mt-2 text-3xl sm:text-[42px] font-extrabold text-[#0C2340] leading-[1.14] tracking-tight">
                {ds.title}
              </h1>
              <div
                className="w-16 h-1 bg-[#56B317] rounded-full mt-4"
                aria-hidden="true"
              />
              <p data-reveal className="mt-5 text-[15px] sm:text-base leading-[1.7] text-[#2A3F54] font-medium">
                {ds.subtitle}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#435768]">
                {sp.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onRequestContact('Digital Solutions — Request a Proposal')
                  }
                  className="px-5 py-3 rounded-lg bg-[#56B317] hover:bg-[#489912] text-white text-sm font-semibold transition-colors whitespace-nowrap focus-ring cursor-pointer"
                >
                  {ds.primaryCtaLabel}
                </button>
                <RouteLink
                  route="platform"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white hover:bg-[#EDF6F4] border border-[#0095D9]/65 text-[#0C2340] text-sm font-semibold transition-colors whitespace-nowrap focus-ring cursor-pointer"
                >
                  <span>{ds.secondaryCtaLabel}</span>
                  <ArrowRight className="w-4 h-4 text-[#0095D9]" aria-hidden="true" />
                </RouteLink>
              </div>
            </div>

            {/* Four Solution Overview Cards */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {ds.highlights.map((card) => (
                <div
                  key={card.title}
                  data-stagger
                  className="bg-white rounded-2xl border border-[#DBE8E2] p-5"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#E6F5FC] flex items-center justify-center mb-3">
                    <HighlightIcon icon={card.icon} />
                  </div>
                  <h2 className="text-sm font-bold text-[#0C2340]">
                    {card.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#435768]">
                    {card.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What We Build: Six Systems Most Organisations Need */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#E3EFEA] bg-white">
        <div className="max-w-[1160px] mx-auto space-y-12">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#56B317]">
              {ds.systemsSection.eyebrow}
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0C2340] tracking-tight">
              {ds.systemsSection.heading}
            </h2>
            <div
              className="w-12 h-1 bg-[#56B317] rounded-full mt-3"
              aria-hidden="true"
            />
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#3B5063]">
              {ds.systemsSection.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ds.systemsSection.systems.map((sys) => (
              <article
                key={sys.number}
                data-stagger
                className="rounded-2xl border border-[#DBE8E2] bg-[#F7FBFA] p-6"
              >
                <div className="text-xs font-bold text-[#0095D9] tabular-nums">
                  {sys.number}
                </div>
                <h3 className="mt-2 text-base font-bold text-[#0C2340]">
                  {sys.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#435768]">
                  {sys.description}
                </p>
              </article>
            ))}
          </div>

          {/* Existing Project Digital & Analytical Capabilities */}
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#0C2340] mb-5">
              {sp.capabilitiesTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {sp.capabilities.map((cap, idx) => (
                <div
                  key={cap.id}
                  data-stagger
                  className="rounded-2xl border border-[#DBE8E2] bg-[#F7FBFA] p-6 flex items-start gap-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#E6F5FC] flex items-center justify-center text-[#0095D9] shrink-0">
                    {idx % 2 === 0 ? (
                      <Database className="w-5 h-5" aria-hidden="true" />
                    ) : (
                      <Compass className="w-5 h-5" aria-hidden="true" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#0C2340]">
                      {cap.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#435768]">
                      {cap.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#E3EFEA] bg-[#F3F9F7]">
        <div className="max-w-[1160px] mx-auto space-y-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#0095D9]">
              {ds.technologySection.eyebrow}
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0C2340] tracking-tight">
              {ds.technologySection.heading}
            </h2>
            <div
              className="w-12 h-1 bg-[#56B317] rounded-full mt-3"
              aria-hidden="true"
            />
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#3B5063]">
              {ds.technologySection.description}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ds.technologySection.technologies.map((tech) => (
              <div
                key={tech.name}
                data-stagger
                className="bg-white rounded-xl border border-[#DBE8E2] p-5"
              >
                <div className="text-sm font-bold text-[#0C2340]">
                  {tech.name}
                </div>
                <div className="mt-1 text-xs text-[#435768]">{tech.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry and Commercial + Process */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#E3EFEA] bg-white">
        <div className="max-w-[1160px] mx-auto space-y-12">
          {/* Industry and Commercial */}
          <div className="rounded-2xl border border-[#DBE8E2] bg-[#F7FBFA] p-6 sm:p-8 space-y-6">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold text-[#56B317]">
                {ds.industrySection.eyebrow}
              </p>
              <h2 className="mt-1.5 text-2xl font-bold text-[#0C2340] tracking-tight">
                {ds.industrySection.heading}
              </h2>
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#3B5063]">
                {ds.industrySection.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {ds.industrySection.points.map((point, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-xl border border-[#DBE8E2] p-5 flex items-start gap-3"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#56B317] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <p className="text-sm leading-relaxed text-[#2A3F54]">
                    {point}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Process: Four Stages */}
          <div>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#0095D9]">
                {ds.processSection.eyebrow}
              </p>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0C2340] tracking-tight">
                {ds.processSection.heading}
              </h2>
              <div
                className="w-12 h-1 bg-[#56B317] rounded-full mt-3"
                aria-hidden="true"
              />
              <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#3B5063]">
                {ds.processSection.description}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {ds.processSection.stages.map((st) => (
                <div
                  key={st.stage}
                  data-stagger
                  className="rounded-2xl border border-[#DBE8E2] bg-[#F7FBFA] p-6"
                >
                  <div className="text-xs font-bold text-[#0095D9] tabular-nums">
                    {st.stage}
                  </div>
                  <h3 className="mt-2 text-base font-bold text-[#0C2340]">
                    {st.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#435768]">
                    {st.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Data Responsibility Statement */}
          <div className="rounded-2xl border border-[#DBE8E2] bg-[#EDF6F4] p-6 sm:p-7">
            <h2 className="text-base font-bold text-[#0C2340]">
              {ds.dataResponsibility.heading}
            </h2>
            <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#2A3F54] max-w-4xl">
              {ds.dataResponsibility.statement}
            </p>
          </div>
        </div>
      </section>

      {/* Planning a System (Restrained Dark-Green Band) */}
      <section className="px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="max-w-[1160px] mx-auto bg-[#094A25] rounded-2xl p-6 sm:p-10 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#9EE04B]">
              {ds.planningSection.eyebrow}
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight">
              {ds.planningSection.heading}
            </h2>
            <div
              className="w-12 h-1 bg-[#84CC16] rounded-full mt-3"
              aria-hidden="true"
            />
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#D4EAE0]">
              {ds.planningSection.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onRequestContact(sp.title)}
              className="px-5 py-3 rounded-lg bg-[#84CC16] hover:bg-[#73B510] text-[#09361B] text-sm font-bold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
            >
              {ds.planningSection.ctaLabel}
            </button>
            <a
              href={`mailto:${ds.planningSection.email}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white/10 hover:bg-white/20 border border-white/25 text-white text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{ds.planningSection.email}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
