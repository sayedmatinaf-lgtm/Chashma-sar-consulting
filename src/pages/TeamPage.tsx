import { SocialIcon } from '../components/SocialIcon';
import { RouteLink } from '../components/RouteLink';
import {
  ArrowRight,
  ExternalLink,
  GraduationCap,
  Layers,
  Mail,
  Radio,
  ShieldCheck,
} from 'lucide-react';
import { SiteContent } from '../data/content';
import {
  DETAILED_TEAM,
  TEAM_PAGE_META,
  WHY_CHASHMA_SAR_DETAILS,
} from '../data/aboutData';

interface TeamPageProps {
  content: SiteContent;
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

export function TeamPage({ content }: TeamPageProps) {
  const featuredLeader = DETAILED_TEAM[0];
  const coreSpecialists = DETAILED_TEAM.slice(1);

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
            <span className="font-semibold text-[#0C2340]">Team</span>
          </nav>

          <div className="mt-5 max-w-3xl">
            <p className="text-xs font-semibold text-[#0095D9]">
              {TEAM_PAGE_META.eyebrow}
            </p>
            <h1 className="mt-2 text-3xl sm:text-[42px] font-extrabold text-[#0C2340] leading-[1.14] tracking-tight">
              {TEAM_PAGE_META.title}
            </h1>
            <div
              className="w-16 h-1 bg-[#56B317] rounded-full mt-4"
              aria-hidden="true"
            />
            <p data-reveal className="mt-5 text-[15px] sm:text-base leading-[1.7] text-[#3B5063]">
              {TEAM_PAGE_META.subtitle}
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TEAM_PAGE_META.stats.map((stat) => (
              <div
                key={stat.label}
                data-stagger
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
        </div>
      </section>

      {/* Featured Leadership Profile */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#E3EFEA] bg-white">
        <div className="max-w-[1160px] mx-auto space-y-10">
          <div>
            <p className="text-xs font-semibold text-[#56B317]">Leadership</p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-[#0C2340] tracking-tight">
              {featuredLeader.role}
            </h2>
          </div>

          <article className="rounded-2xl border border-[#DBE8E2] bg-[#F7FBFA] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <div className="aspect-square rounded-2xl overflow-hidden border border-[#DBE8E2] bg-white">
                <img
                  src={featuredLeader.photoSrc}
                  alt={featuredLeader.photoAlt}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-8 space-y-4">
              <div>
                <div className="text-xs font-semibold text-[#56B317]">
                  {featuredLeader.role}
                </div>
                <h3 className="mt-1 text-2xl font-bold text-[#0C2340]">
                  {featuredLeader.name}
                </h3>
                <div className="mt-1 text-sm font-semibold text-[#0095D9]">
                  {featuredLeader.credentials}
                </div>
                <div className="mt-1 text-xs text-[#5A7082]">
                  {featuredLeader.domain}
                </div>
              </div>

              <div className="space-y-3 text-sm sm:text-[15px] leading-[1.7] text-[#2A3F54]">
                {featuredLeader.bioParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="pt-4 border-t border-[#E3EFEA]">
                <div className="text-xs font-bold text-[#0C2340] mb-2">
                  Areas of Expertise
                </div>
                <div className="flex flex-wrap gap-2">
                  {featuredLeader.areas.map((area) => (
                    <span
                      key={area}
                      className="rounded-lg border border-[#DBE8E2] bg-white px-2.5 py-1 text-xs font-medium text-[#2A3F54]"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-5 text-xs font-semibold">
                {featuredLeader.linkedinUrl && (
                  <a
                    href={featuredLeader.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#0095D9] hover:text-[#0C2340] transition-colors focus-ring rounded"
                  >
                    <SocialIcon platform="LinkedIn" className="w-3.5 h-3.5" />
                    <span>LinkedIn Profile</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
                {featuredLeader.email && (
                  <a
                    href={`mailto:${featuredLeader.email}`}
                    className="inline-flex items-center gap-1.5 text-[#0C2340] hover:text-[#0095D9] transition-colors focus-ring rounded"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#56B317]" aria-hidden="true" />
                    <span>{featuredLeader.email}</span>
                  </a>
                )}
              </div>
            </div>
          </article>

          {/* Core Specialists Grid */}
          <div>
            <p className="text-xs font-semibold text-[#0095D9]">Core Team</p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-[#0C2340] tracking-tight">
              Our Specialists
            </h2>

            <div className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {coreSpecialists.map((member) => (
                <article
                  key={member.id}
                  data-stagger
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

                    <div className="mt-3.5 space-y-2 text-sm leading-relaxed text-[#3B5063]">
                      {member.bioParagraphs.map((para, pIdx) => (
                        <p key={pIdx}>{para}</p>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#E8F1ED] space-y-2.5">
                    <div className="text-xs text-[#2A3F54]">
                      {member.areas.join(' · ')}
                    </div>
                    {member.linkedinUrl && (
                      <a
                        href={member.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#0095D9] hover:text-[#0C2340] transition-colors focus-ring rounded"
                      >
                        <SocialIcon platform="LinkedIn" className="w-3.5 h-3.5" />
                        <span>LinkedIn</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Chashma-Sar Band */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1160px] mx-auto bg-[#094A25] rounded-2xl px-6 sm:px-10 py-10 sm:py-12 text-white">
          <h2 className="text-center text-2xl sm:text-[28px] font-bold tracking-tight">
            {content.reasons.heading}
          </h2>
          <div
            className="w-14 h-1 bg-[#84CC16] rounded-full mx-auto mt-3"
            aria-hidden="true"
          />

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/15">
            {WHY_CHASHMA_SAR_DETAILS.map((reason) => (
              <div
                key={reason.id}
                data-stagger
                className="py-5 sm:py-2 sm:px-6 first:ps-0 last:pe-0 flex flex-col gap-2.5 text-left"
              >
                <div className="flex items-center gap-3">
                  <ReasonIcon icon={reason.icon} />
                  <h3 className="text-base font-bold leading-snug text-white">
                    {reason.title}
                  </h3>
                </div>
                <p className="text-xs leading-relaxed text-[#D4EAE0]">
                  {reason.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnerships & Media Recognition */}
      <section className="pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1160px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#DBE8E2] p-6 sm:p-7">
            <h2 className="text-lg font-bold text-[#0C2340]">
              {TEAM_PAGE_META.partnershipsHeading}
            </h2>
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {TEAM_PAGE_META.partnerships.map((partner) => (
                <div
                  key={partner.name}
                  data-stagger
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

          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#DBE8E2] p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <h2 className="text-lg font-bold text-[#0C2340]">
                {TEAM_PAGE_META.mediaHeading}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#435768]">
                {TEAM_PAGE_META.mediaDescription}
              </p>
              <div className="mt-4 text-xs font-semibold text-[#0095D9] leading-relaxed">
                {TEAM_PAGE_META.mediaOutlets.join(' · ')}
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-[#E8F1ED] flex flex-wrap items-center gap-4">
              <RouteLink
                route="projects"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0095D9] hover:text-[#0C2340] transition-colors focus-ring rounded cursor-pointer"
              >
                <span>View Featured Projects</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </RouteLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
