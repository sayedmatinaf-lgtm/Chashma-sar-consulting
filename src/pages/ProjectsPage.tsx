import { RouteLink } from '../components/RouteLink';
import {
  ArrowRight,
  Compass,
  Droplets,
  ExternalLink,
  FileText,
  Layers,
  Map as MapIcon,
  Mic,
  Thermometer,
  Users,
} from 'lucide-react';
import { PageRoute } from '../data/content';
import {
  DETAILED_PROJECTS,
  PROJECT_PUBLICATIONS,
  PROJECTS_PAGE_META,
  RESEARCH_METHODS,
} from '../data/aboutData';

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

export function ProjectsPage() {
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
            <RouteLink
              route="home"
              className="hover:text-[#0095D9] transition-colors focus-ring rounded cursor-pointer"
            >
              Home
            </RouteLink>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#0C2340]">Projects</span>
          </nav>

          <div className="mt-5 max-w-3xl">
            <p className="text-xs font-semibold text-[#56B317]">
              {PROJECTS_PAGE_META.eyebrow}
            </p>
            <h1 className="mt-2 text-3xl sm:text-[42px] font-extrabold text-[#0C2340] leading-[1.14] tracking-tight">
              {PROJECTS_PAGE_META.title}
            </h1>
            <div
              className="w-16 h-1 bg-[#56B317] rounded-full mt-4"
              aria-hidden="true"
            />
            <p data-reveal className="mt-5 text-[15px] sm:text-base leading-[1.7] text-[#3B5063]">
              {PROJECTS_PAGE_META.subtitle}
            </p>
          </div>

          <div className="mt-9 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {PROJECTS_PAGE_META.stats.map((stat) => (
              <div
                key={stat.label}
                data-stagger
                className="bg-white rounded-xl border border-[#DBE8E2] p-5"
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
        </div>
      </section>

      {/* Portfolio Cards */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#E3EFEA] bg-white">
        <div className="max-w-[1160px] mx-auto space-y-8">
          <div>
            <p className="text-xs font-semibold text-[#0095D9]">Portfolio</p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-[#0C2340] tracking-tight">
              All Projects
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {DETAILED_PROJECTS.map((project) => (
              <article
                key={project.id}
                data-stagger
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
        </div>
      </section>

      {/* Research Methods & Publications */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#E3EFEA] bg-[#F3F9F7]">
        <div className="max-w-[1160px] mx-auto space-y-12">
          <div>
            <p className="text-xs font-semibold text-[#56B317]">
              Methodologies
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-[#0C2340] tracking-tight">
              Research Methods &amp; Tools
            </h2>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {RESEARCH_METHODS.map((method) => (
                <div
                  key={method.title}
                  data-stagger
                  className="bg-white rounded-xl border border-[#DBE8E2] p-5"
                >
                  <div className="flex items-center gap-2.5">
                    <MethodIcon icon={method.icon} />
                    <h3 className="text-sm font-bold text-[#0C2340]">
                      {method.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#435768]">
                    {method.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-[#0095D9]">Publications</p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-[#0C2340] tracking-tight">
              Peer-Reviewed Research
            </h2>

            <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-5">
              {PROJECT_PUBLICATIONS.map((pub) => (
                <article
                  key={pub.number}
                  data-stagger
                  className="bg-white rounded-2xl border border-[#DBE8E2] p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="text-xs font-semibold text-[#56B317]">
                      {pub.venue}
                    </div>
                    <h3 className="mt-1.5 text-base font-bold text-[#0C2340] leading-snug">
                      {pub.title}
                    </h3>
                    <div className="mt-2 text-xs font-medium text-[#0095D9]">
                      {pub.authors}
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#3B5063]">
                      {pub.description}
                    </p>
                  </div>

                  {pub.externalUrl && (
                    <div className="mt-4 pt-3 border-t border-[#E8F1ED]">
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
        </div>
      </section>

      {/* Dark-Green Research & Water-Management Focus Band */}
      <section className="px-4 sm:px-6 lg:px-8 py-14">
        <div className="max-w-[1160px] mx-auto space-y-6">
          <div className="bg-[#094A25] rounded-2xl p-6 sm:p-10 text-white">
            <div className="text-center">
              <h2 className="text-2xl font-bold tracking-tight">
                {PROJECTS_PAGE_META.focusHeading}
              </h2>
              <div
                className="w-14 h-1 bg-[#84CC16] rounded-full mx-auto mt-3"
                aria-hidden="true"
              />
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/15">
              {PROJECTS_PAGE_META.focusItems.map((item) => (
                <div
                  key={item.title}
                  data-stagger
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
                    <h3 className="text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#D4EAE0]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 bg-white rounded-2xl border border-[#DBE8E2] px-6 py-5">
            <div className="text-sm font-semibold text-[#0C2340]">
              Explore more about Chashma-Sar&apos;s leadership and consulting
              capabilities.
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <RouteLink
                route="team"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0C2340] hover:text-[#0095D9] transition-colors focus-ring rounded cursor-pointer"
              >
                <span>Expert Leadership Team</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </RouteLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
