import { SocialIcon } from '../components/SocialIcon';
import { RouteLink } from '../components/RouteLink';
import {
  AlertTriangle,
  Calendar,
  ExternalLink,
  FileDown,
  Layers,
  MapPin,
} from 'lucide-react';
import { SiteContent } from '../data/content';
import { BULLETINS_PAGE_DATA } from '../data/resourcesData';
import { FoldedBulletinSheet } from '../components/FoldedBulletinSheet';

interface BulletinsPageProps {
  content: SiteContent;
  onRequestContact: (topic: string) => void;
}

export function BulletinsPage({
  content,
  onRequestContact,
}: BulletinsPageProps) {
  const sp = content.subpages.bulletins;
  const bd = BULLETINS_PAGE_DATA;

  return (
    <div className="bg-[#F3F9F7]">
      {/* Page Header Band */}
      <section className="relative overflow-x-clip bg-gradient-to-b from-[#EDF6F4] via-[#F3F9F7] to-[#F3F9F7] pt-10 pb-14 sm:pt-12 sm:pb-16 border-b border-[#E3EFEA]">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <svg
            aria-hidden="true"
            className="w-full h-full opacity-60"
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
        </div>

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
            <span className="font-semibold text-[#0C2340]">Bulletins</span>
          </nav>

          <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
            <div className="lg:col-span-5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#0095D9]">
                <span>{bd.eyebrow}</span>
                <span aria-hidden="true" className="text-[#9AB0BF]">
                  ·
                </span>
                <span className="text-[#56B317]">{sp.eyebrow}</span>
              </div>
              <h1 className="mt-2 text-3xl sm:text-[42px] font-extrabold text-[#0C2340] leading-[1.14] tracking-tight">
                {bd.title}
              </h1>
              <div
                className="w-16 h-1 bg-[#56B317] rounded-full mt-4"
                aria-hidden="true"
              />
              <p data-reveal className="mt-5 text-[15px] sm:text-base leading-[1.7] text-[#2A3F54] font-medium">
                {bd.subtitle}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#435768]">
                {sp.description}
              </p>
            </div>

            <div className="lg:col-span-7 flex justify-center lg:justify-end">
              <FoldedBulletinSheet downloadUrl={bd.latestIssue.downloadUrl} />
            </div>
          </div>

          {/* Official Bulletin Metrics Strip */}
          <div className="mt-9 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {bd.stats.map((stat) => (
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
              </div>
            ))}
          </div>

          {/* Operational Coverage Summary */}
          <div className="mt-5 bg-white rounded-xl border border-[#DBE8E2] p-5 grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="flex items-start gap-3">
              <Calendar
                className="w-5 h-5 text-[#0095D9] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <div className="text-xs text-[#5A7082]">{sp.cadenceLabel}</div>
                <div className="text-sm font-bold text-[#0C2340]">
                  {sp.cadenceValue}
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Layers
                className="w-5 h-5 text-[#56B317] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <div className="text-xs text-[#5A7082]">{sp.scopeLabel}</div>
                <div className="text-sm font-bold text-[#0C2340] tabular-nums">
                  {sp.scopeValue}
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin
                className="w-5 h-5 text-[#0095D9] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <div className="text-xs text-[#5A7082]">{sp.coverageLabel}</div>
                <div className="text-sm font-bold text-[#0C2340] tabular-nums">
                  {sp.coverageValue}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subscribe for Public Bulletins */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 border-b border-[#E3EFEA] bg-white">
        <div className="max-w-[1160px] mx-auto rounded-2xl border border-[#DBE8E2] bg-[#F7FBFA] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-xl font-bold text-[#0C2340]">
              {bd.subscription.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#435768]">
              {bd.subscription.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {bd.subscription.channels.map((ch) => (
              <a
                key={ch.label}
                data-stagger
                href={ch.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-white hover:bg-[#EDF6F4] border border-[#DBE8E2] text-xs font-semibold text-[#0C2340] transition-colors whitespace-nowrap focus-ring"
              >
                <SocialIcon platform={ch.label} className="w-3.5 h-3.5" />
                <span>{ch.label}</span>
                <ExternalLink
                  className="w-3.5 h-3.5 text-[#0095D9]"
                  aria-hidden="true"
                />
              </a>
            ))}
            <a
              href={bd.subscription.subscribeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#56B317] hover:bg-[#489912] text-white text-xs font-semibold transition-colors whitespace-nowrap focus-ring"
            >
              <span>{bd.subscription.subscribeLabel}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Latest Issue (#9) */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#E3EFEA] bg-[#F3F9F7]">
        <div className="max-w-[1160px] mx-auto space-y-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#0095D9]">
              {bd.latestIssue.eyebrow}
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0C2340] tracking-tight">
              {bd.latestIssue.heading}
            </h2>
            <div
              className="w-12 h-1 bg-[#56B317] rounded-full mt-3"
              aria-hidden="true"
            />
          </div>

          <article className="bg-white rounded-2xl border border-[#DBE8E2] p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E8F1ED] text-xs font-semibold">
              <span className="text-[#56B317]">{bd.latestIssue.badgeLeft}</span>
              <span className="text-[#0095D9] tabular-nums">
                {bd.latestIssue.badgeRight}
              </span>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#0C2340]">
                {bd.latestIssue.subheading}
              </h3>
              <p className="text-sm sm:text-[15px] leading-[1.75] text-[#2A3F54]">
                {bd.latestIssue.summary}
              </p>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {bd.latestIssue.metrics.map((metric, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-[#DBE8E2] bg-[#F7FBFA] p-4"
                  >
                    <div className="text-2xl font-extrabold text-[#0095D9] tabular-nums">
                      {metric.value}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#3B5063]">
                      {metric.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4 sm:max-w-xs">
              <a
                href={bd.latestIssue.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#0095D9] hover:bg-[#007BB5] text-white text-sm font-semibold transition-colors focus-ring"
              >
                <FileDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{bd.latestIssue.downloadLabel}</span>
              </a>
              <div className="text-xs text-center font-medium text-[#5A7082]">
                {bd.latestIssue.editionFooter}
              </div>
            </div>
          </article>

          {/* Emergency Flash Bulletin */}
          <article className="rounded-2xl border border-[#DBE8E2] bg-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-2.5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#B91C1C]">
                <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{bd.emergencyBulletin.tag}</span>
                <span aria-hidden="true" className="text-[#9AB0BF]">
                  ·
                </span>
                <span className="text-[#435768] tabular-nums">
                  {bd.emergencyBulletin.date}
                </span>
              </div>
              <div className="text-xs font-semibold text-[#0095D9]">
                {bd.emergencyBulletin.heading}
              </div>
              <h3 className="text-xl font-bold text-[#0C2340]">
                {bd.emergencyBulletin.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#435768]">
                {bd.emergencyBulletin.description}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              {bd.emergencyBulletin.downloads.map((dl) => (
                <a
                  key={dl.href}
                  href={dl.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir={dl.isRtl ? 'rtl' : 'ltr'}
                  lang={dl.isRtl ? 'fa' : 'en'}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-[#DBE8E2] bg-[#F7FBFA] hover:bg-[#EDF6F4] text-xs font-semibold text-[#0C2340] transition-colors whitespace-nowrap focus-ring"
                >
                  <FileDown
                    className="w-4 h-4 text-[#0095D9] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{dl.label}</span>
                </a>
              ))}
            </div>
          </article>
        </div>
      </section>

      {/* What Each Bi-Weekly Bulletin Covers */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#E3EFEA] bg-white">
        <div className="max-w-[1160px] mx-auto">
          <h2 className="text-xl sm:text-2xl font-bold text-[#0C2340]">
            {sp.highlightsTitle}
          </h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
            {sp.highlights.map((hl, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-[#DBE8E2] bg-[#F7FBFA] p-6"
              >
                <h3 className="text-base font-bold text-[#0C2340]">
                  {hl.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#435768]">
                  {hl.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Archive: All Published Issues (#8 down to #1) */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#E3EFEA] bg-[#F3F9F7]">
        <div className="max-w-[1160px] mx-auto space-y-7">
          <div>
            <p className="text-xs font-semibold text-[#56B317]">
              {bd.archive.eyebrow}
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0C2340] tracking-tight">
              {bd.archive.heading}
            </h2>
            <div
              className="w-12 h-1 bg-[#56B317] rounded-full mt-3"
              aria-hidden="true"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {bd.archive.issues.map((issue) => (
              <article
                key={issue.issueLabel}
                data-stagger
                className="bg-white rounded-2xl border border-[#DBE8E2] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#0095D9]">
                    <span className="tabular-nums">{issue.issueLabel}</span>
                    <span aria-hidden="true" className="text-[#9AB0BF]">
                      ·
                    </span>
                    <span className="text-[#56B317] tabular-nums">
                      {issue.dateBadge}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#0C2340] leading-snug">
                    {issue.title}
                  </h3>
                  <p className="text-xs text-[#435768]">{issue.subtitle}</p>
                </div>

                <a
                  href={issue.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[#DBE8E2] bg-[#F7FBFA] hover:bg-[#EDF6F4] text-xs font-semibold text-[#0C2340] transition-colors whitespace-nowrap shrink-0 focus-ring"
                >
                  <FileDown
                    className="w-4 h-4 text-[#0095D9] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{issue.downloadLabel}</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Final Bulletin Distribution Band */}
      <section className="px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="max-w-[1160px] mx-auto bg-[#094A25] text-white rounded-2xl p-6 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-xl sm:text-2xl font-bold">{sp.requestTitle}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#D6EAE0]">
              {sp.requestBody}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onRequestContact(sp.title)}
            className="px-5 py-3 rounded-lg bg-[#84CC16] hover:bg-[#73B510] text-[#09361B] text-sm font-bold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
          >
            {sp.requestButton}
          </button>
        </div>
      </section>
    </div>
  );
}
