import { RouteLink } from '../components/RouteLink';
import { useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Calendar,
  ChevronDown,
  CloudRain,
  Database,
  Droplets,
  ExternalLink,
  FileDown,
  FileSpreadsheet,
  FileText,
  Gauge,
  Globe2,
  Layers,
  Mail,
  Map as MapIcon,
  MapPin,
  Microscope,
  RefreshCw,
  SatelliteDish,
  ShieldAlert,
  SlidersHorizontal,
  Snowflake,
  ThermometerSun,
  Wind,
} from 'lucide-react';
import { SiteContent } from '../data/content';
import AfghanistanSatellite3D from '../components/AfghanistanSatellite3D';
import {
  PLATFORM_DATA_GAPS,
  PLATFORM_DATA_SOURCES,
  PLATFORM_DOCUMENTATION,
  PLATFORM_FINAL_CTA,
  PLATFORM_HERO,
  PLATFORM_HERO_STATS,
  PLATFORM_INDEX_REFERENCE,
  PLATFORM_LINKS,
  PLATFORM_MONITORS,
  PLATFORM_PRO_SERVICES,
  PLATFORM_SMART_PRESETS,
  PLATFORM_STEPS,
  PLATFORM_TEAM_ATTRIBUTION,
  PlatformDataGapFeature,
  PlatformServiceOffering,
} from '../data/platformData';

interface PlatformPageProps {
  content: SiteContent;
  onRequestContact: (topic: string) => void;
}

function DataGapIcon({ icon }: { icon: PlatformDataGapFeature['icon'] }) {
  const cls = 'w-5 h-5 text-[#0095D9] shrink-0';
  switch (icon) {
    case 'map':
      return <MapIcon className={cls} aria-hidden="true" />;
    case 'calendar':
      return <Calendar className={cls} aria-hidden="true" />;
    case 'sliders':
      return <SlidersHorizontal className={cls} aria-hidden="true" />;
    case 'gauge':
      return <Gauge className={cls} aria-hidden="true" />;
  }
}

function ProServiceIcon({ icon }: { icon: PlatformServiceOffering['icon'] }) {
  const cls = 'w-5 h-5 text-[#56B317] shrink-0';
  switch (icon) {
    case 'report':
      return <FileText className={cls} aria-hidden="true" />;
    case 'climate':
      return <ThermometerSun className={cls} aria-hidden="true" />;
    case 'alert':
      return <AlertTriangle className={cls} aria-hidden="true" />;
    case 'geotiff':
      return <FileSpreadsheet className={cls} aria-hidden="true" />;
    case 'risk':
      return <BarChart3 className={cls} aria-hidden="true" />;
    case 'research':
      return <Microscope className={cls} aria-hidden="true" />;
  }
}

function MonitorIcon({ idx }: { idx: number }) {
  const cls = 'w-4 h-4 text-[#0095D9] shrink-0';
  switch (idx) {
    case 0:
      return <ThermometerSun className={cls} aria-hidden="true" />;
    case 1:
      return <Droplets className={cls} aria-hidden="true" />;
    case 2:
      return <Snowflake className={cls} aria-hidden="true" />;
    case 3:
      return <Wind className={cls} aria-hidden="true" />;
    default:
      return <CloudRain className={cls} aria-hidden="true" />;
  }
}

export function PlatformPage({
  content,
  onRequestContact,
}: PlatformPageProps) {
  const sp = content.subpages.platform;

  const [expandedCategories, setExpandedCategories] = useState<
    Record<string, boolean>
  >(() =>
    Object.fromEntries(
      PLATFORM_INDEX_REFERENCE.categories.map((cat) => [cat.id, true]),
    ),
  );

  const [selectedExampleId, setSelectedExampleId] = useState<
    'ndvi' | 'pdsi' | 'gws'
  >('ndvi');

  const allExpanded = PLATFORM_INDEX_REFERENCE.categories.every(
    (cat) => expandedCategories[cat.id],
  );

  const toggleCategory = (id: string) => {
    setExpandedCategories((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAllCategories = () => {
    const nextState = !allExpanded;
    setExpandedCategories(
      Object.fromEntries(
        PLATFORM_INDEX_REFERENCE.categories.map((cat) => [cat.id, nextState]),
      ),
    );
  };

  const activeExample =
    PLATFORM_SMART_PRESETS.examples.find((ex) => ex.id === selectedExampleId) ??
    PLATFORM_SMART_PRESETS.examples[0];

  return (
    <div className="bg-[#F3F9F7]">
      {/* Page Hero Band */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#EDF6F4] via-[#F3F9F7] to-[#F3F9F7] pt-10 pb-14 sm:pt-12 sm:pb-16 border-b border-[#E3EFEA]">
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-60"
          viewBox="0 0 1440 380"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M-40 300 C 240 235, 480 330, 820 280 C 1090 240, 1280 275, 1480 220"
            fill="none"
            stroke="#0095D9"
            strokeOpacity="0.12"
            strokeWidth="1.5"
          />
          <path
            d="M-40 335 C 280 270, 520 350, 860 305 C 1120 270, 1300 300, 1480 260"
            fill="none"
            stroke="#56B317"
            strokeOpacity="0.12"
            strokeWidth="1.2"
          />
          <path
            d="M 0 340 Q 360 290 720 340 T 1440 305 L 1440 380 L 0 380 Z"
            fill="#0095D9"
            fillOpacity="0.08"
          />
          <path
            d="M 760 380 Q 1120 280 1440 265 L 1440 380 Z"
            fill="#56B317"
            fillOpacity="0.14"
          />
        </svg>

        <div className="relative z-10 max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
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
            <span className="font-semibold text-[#0C2340]">Platform</span>
          </nav>

          {/* Hero Split: Copy + Map Preview */}
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0095D9]">
                <SatelliteDish className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{PLATFORM_HERO.eyebrow}</span>
              </div>

              <h1 className="mt-2.5 text-3xl sm:text-[42px] font-extrabold text-[#0C2340] leading-[1.14] tracking-tight">
                {PLATFORM_HERO.title}
              </h1>

              <div
                className="w-16 h-1 bg-[#56B317] rounded-full mt-4"
                aria-hidden="true"
              />

              <p data-reveal className="mt-5 text-[15px] sm:text-base leading-[1.7] text-[#2A3F54] font-medium">
                {PLATFORM_HERO.subtitle}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-[#435768]">
                {sp.description}
              </p>

              <p className="mt-4 text-xs font-semibold text-[#094A25]">
                {PLATFORM_HERO.accessNote}
              </p>

              {/* Hero CTAs */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={PLATFORM_LINKS.launchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#56B317] hover:bg-[#489912] text-white text-sm font-semibold transition-colors whitespace-nowrap focus-ring"
                >
                  <SatelliteDish className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{PLATFORM_HERO.launchLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={PLATFORM_LINKS.contactEmailUrl}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white hover:bg-[#EDF6F4] border border-[#0095D9]/65 text-[#0095D9] text-sm font-semibold transition-colors whitespace-nowrap focus-ring"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{PLATFORM_HERO.requestServicesLabel}</span>
                </a>

                <a
                  href={PLATFORM_LINKS.manualPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-white hover:bg-[#EDF6F4] border border-[#DBE8E2] text-[#0C2340] text-sm font-semibold transition-colors whitespace-nowrap focus-ring"
                >
                  <FileDown className="w-4 h-4 text-[#0095D9] shrink-0" aria-hidden="true" />
                  <span>{PLATFORM_HERO.manualLabel}</span>
                </a>
              </div>
            </div>

            {/* Frameless Interactive 3D Afghanistan & Satellite */}
            <div className="lg:col-span-5">
              <AfghanistanSatellite3D />
              <div className="mt-1.5 flex items-center justify-between gap-3 px-1 text-xs font-semibold text-[#435768]">
                <span className="truncate">{PLATFORM_HERO.mapCaption}</span>
                <a
                  href={PLATFORM_LINKS.launchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#0095D9] hover:text-[#0C2340] transition-colors shrink-0 focus-ring rounded"
                >
                  <span>Open App</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Key Metrics Strip */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
            {PLATFORM_HERO_STATS.map((stat) => (
              <div
                key={stat.label}
                data-stagger
                className="bg-white rounded-xl border border-[#DBE8E2] px-5 py-4 flex items-baseline justify-between gap-4"
              >
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#0095D9] tabular-nums">
                    {stat.value}
                  </div>
                  <div className="text-sm font-bold text-[#0C2340] mt-0.5">
                    {stat.label}
                  </div>
                </div>
                <div className="text-xs font-medium text-[#435768] text-right">
                  {stat.detail}
                </div>
              </div>
            ))}
          </div>

          {/* Powered By Datasets */}
          <div className="mt-6 bg-white/90 rounded-xl border border-[#DBE8E2] px-5 py-4">
            <div className="text-xs font-bold text-[#0C2340]">
              Powered by Satellite &amp; Cloud Datasets
            </div>
            <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#3B5063]">
              {PLATFORM_DATA_SOURCES.map((source, idx) => (
                <span key={source} className="inline-flex items-center gap-3">
                  <span className="font-medium text-[#2A3F54]">{source}</span>
                  {idx < PLATFORM_DATA_SOURCES.length - 1 && (
                    <span className="text-[#9AB0BF]" aria-hidden="true">
                      /
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Monitoring & Nationwide Coverage Showcase (Project + Mockup Alignment) */}
      <section className="py-12 sm:py-14 px-4 sm:px-6 lg:px-8 border-b border-[#E3EFEA] bg-white">
        <div className="max-w-[1160px] mx-auto space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* What the Platform Monitors */}
            <div className="lg:col-span-5 bg-[#F7FBFA] rounded-2xl border border-[#DBE8E2] p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <h2 className="text-xl font-bold text-[#0C2340]">
                  What the Platform Monitors
                </h2>
                <div
                  className="w-12 h-1 bg-[#56B317] rounded-full mt-2.5"
                  aria-hidden="true"
                />
                <ul className="mt-5 space-y-2.5">
                  {PLATFORM_MONITORS.map((item, idx) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 rounded-xl bg-white border border-[#DBE8E2] px-4 py-3 text-sm font-semibold text-[#0C2340]"
                    >
                      <MonitorIcon idx={idx} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Nationwide Coverage Dark-Green Feature Card */}
            <div className="lg:col-span-7 bg-[#094A25] rounded-2xl p-6 sm:p-8 text-white flex flex-col justify-between">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold">
                  Nationwide Coverage
                </h2>
                <div
                  className="w-12 h-1 bg-[#84CC16] rounded-full mt-2.5"
                  aria-hidden="true"
                />
                <p className="mt-4 text-sm leading-relaxed text-[#D4EAE0] max-w-2xl">
                  {sp.coverageTitle}: continuous multi-hazard satellite coverage
                  built for national, provincial, and district-level operational
                  workflows across Afghanistan.
                </p>
              </div>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-6 border-t border-white/15">
                {sp.coveragePoints.map((pt, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex items-center gap-1.5 text-xl font-extrabold text-[#84CC16] tabular-nums">
                      {idx === 1 ? (
                        <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <Layers className="w-4 h-4 shrink-0" aria-hidden="true" />
                      )}
                      <span>{pt.metric}</span>
                    </div>
                    <div className="text-xs font-bold text-white">
                      {pt.label}
                    </div>
                    <p className="text-[11px] leading-relaxed text-[#CFE5D9]">
                      {pt.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Core Intelligence Domains from Project Scope */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {sp.indexGroups.map((group, idx) => (
              <div
                key={group.id}
                data-stagger
                className="bg-[#F7FBFA] rounded-2xl border border-[#DBE8E2] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#E6F5FC] flex items-center justify-center text-[#0095D9] mb-4">
                    {idx === 0 ? (
                      <Droplets className="w-5 h-5" aria-hidden="true" />
                    ) : idx === 1 ? (
                      <ShieldAlert className="w-5 h-5" aria-hidden="true" />
                    ) : (
                      <Layers className="w-5 h-5" aria-hidden="true" />
                    )}
                  </div>
                  <h3 className="text-base font-bold text-[#0C2340]">
                    {group.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#435768]">
                    {group.description}
                  </p>
                </div>
                <ul className="mt-4 pt-4 border-t border-[#E3EFEA] space-y-1.5 text-xs text-[#2A3F54]">
                  {group.examples.map((ex, eIdx) => (
                    <li key={eIdx} className="flex items-center gap-2">
                      <Layers
                        className="w-3.5 h-3.5 text-[#56B317] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{ex}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Built for Afghanistan's Most Critical Data Gaps */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#E3EFEA] bg-[#F3F9F7]">
        <div className="max-w-[1160px] mx-auto">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#0095D9]">
              {PLATFORM_DATA_GAPS.eyebrow}
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0C2340] tracking-tight">
              {PLATFORM_DATA_GAPS.heading}
            </h2>
            <div
              className="w-12 h-1 bg-[#56B317] rounded-full mt-3"
              aria-hidden="true"
            />
            <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#3B5063]">
              {PLATFORM_DATA_GAPS.description}
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 md:grid-cols-2 gap-5">
            {PLATFORM_DATA_GAPS.features.map((feat) => (
              <div
                key={feat.id}
                data-stagger
                className="bg-white rounded-2xl border border-[#DBE8E2] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#E6F5FC] flex items-center justify-center shrink-0">
                      <DataGapIcon icon={feat.icon} />
                    </div>
                    <h3 className="text-lg font-bold text-[#0C2340]">
                      {feat.title}
                    </h3>
                  </div>
                  <p className="mt-3.5 text-sm leading-relaxed text-[#435768]">
                    {feat.description}
                  </p>
                </div>
                <div className="mt-4 pt-3.5 border-t border-[#E8F1ED] text-xs font-semibold text-[#0095D9]">
                  {feat.meta}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full Index Reference: 51 Indices · 7 Categories */}
      <section
        id="index-reference"
        className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#E3EFEA] bg-white"
      >
        <div className="max-w-[1160px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-3xl">
              <div className="text-xs font-semibold text-[#56B317]">
                {PLATFORM_INDEX_REFERENCE.countSummary}
              </div>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0C2340] tracking-tight">
                {PLATFORM_INDEX_REFERENCE.heading}
              </h2>
              <div
                className="w-12 h-1 bg-[#56B317] rounded-full mt-3"
                aria-hidden="true"
              />
              <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#2A3F54]">
                {PLATFORM_INDEX_REFERENCE.layerOverview}
              </p>
            </div>

            <button
              type="button"
              onClick={toggleAllCategories}
              className="self-start md:self-end px-4 py-2 rounded-lg border border-[#DBE8E2] bg-[#F7FBFA] hover:bg-[#EDF6F4] text-xs font-semibold text-[#0C2340] transition-colors whitespace-nowrap focus-ring cursor-pointer"
            >
              {allExpanded ? 'Collapse all categories' : 'Expand all categories'}
            </button>
          </div>

          {/* Data Coverage & Layer Type Legend */}
          <div className="mt-6 rounded-2xl border border-[#DBE8E2] bg-[#F7FBFA] p-5 space-y-3">
            <p className="text-xs sm:text-[13px] leading-relaxed text-[#2A3F54]">
              {PLATFORM_INDEX_REFERENCE.coverageNote}
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 border-t border-[#E3EFEA] text-xs font-semibold text-[#0C2340]">
              <span className="inline-flex items-center gap-2">
                <RefreshCw
                  className="w-3.5 h-3.5 text-[#0095D9] shrink-0"
                  aria-hidden="true"
                />
                <span>{PLATFORM_INDEX_REFERENCE.dynamicLegend}</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <MapIcon
                  className="w-3.5 h-3.5 text-[#56B317] shrink-0"
                  aria-hidden="true"
                />
                <span>{PLATFORM_INDEX_REFERENCE.staticLegend}</span>
              </span>
            </div>
          </div>

          {/* 7 Collapsible Categories (all open & accessible by default) */}
          <div className="mt-7 space-y-4">
            {PLATFORM_INDEX_REFERENCE.categories.map((category) => {
              const isOpen = Boolean(expandedCategories[category.id]);
              return (
                <div
                  key={category.id}
                  data-stagger
                  className="rounded-2xl border border-[#DBE8E2] bg-white overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`category-panel-${category.id}`}
                    onClick={() => toggleCategory(category.id)}
                    className="w-full px-5 sm:px-6 py-4 bg-[#F7FBFA] hover:bg-[#EDF6F4] transition-colors flex items-center justify-between gap-4 text-left focus-ring cursor-pointer"
                  >
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="text-base sm:text-lg font-bold text-[#0C2340]">
                        {category.title}
                      </h3>
                      <span className="text-xs font-semibold text-[#0095D9] tabular-nums">
                        {category.countLabel}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#435768] shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#0095D9]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <div
                    id={`category-panel-${category.id}`}
                    data-motion-enter
                    hidden={!isOpen}
                    className="px-5 sm:px-6 py-5 border-t border-[#E3EFEA] space-y-4"
                  >
                    <p className="text-sm leading-relaxed text-[#3B5063]">
                      {category.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {category.indices.map((idxItem) => {
                        const isStatic = idxItem.layerType === 'static';
                        return (
                          <span
                            key={`${category.id}-${idxItem.code}`}
                            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold tabular-nums ${
                              isStatic
                                ? 'border-[#CFE8BE] bg-[#F5FBE9] text-[#285B0A]'
                                : 'border-[#CFE8F4] bg-[#F2FAFE] text-[#0C2340]'
                            }`}
                          >
                            {isStatic ? (
                              <MapIcon
                                className="w-3.5 h-3.5 text-[#56B317] shrink-0"
                                aria-hidden="true"
                              />
                            ) : (
                              <RefreshCw
                                className="w-3.5 h-3.5 text-[#0095D9] shrink-0"
                                aria-hidden="true"
                              />
                            )}
                            <span>{idxItem.code}</span>
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Smart Date Presets Section */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#E3EFEA] bg-[#F3F9F7]">
        <div className="max-w-[1160px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-5">
            <div>
              <p className="text-xs font-semibold text-[#56B317]">
                {PLATFORM_SMART_PRESETS.eyebrow}
              </p>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0C2340] tracking-tight">
                {PLATFORM_SMART_PRESETS.heading}
              </h2>
              <div
                className="w-12 h-1 bg-[#56B317] rounded-full mt-3"
                aria-hidden="true"
              />
              <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#3B5063]">
                {PLATFORM_SMART_PRESETS.description}
              </p>
            </div>

            <div className="space-y-3">
              {PLATFORM_SMART_PRESETS.highlights.map((hl) => (
                <div
                  key={hl.title}
                  data-stagger
                  className="bg-white rounded-xl border border-[#DBE8E2] p-4"
                >
                  <h3 className="text-sm font-bold text-[#0C2340]">
                    {hl.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-[#435768]">
                    {hl.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Preset Example Panel */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-[#DBE8E2] p-6 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E8F1ED]">
              <div>
                <div className="text-xs font-semibold text-[#0095D9]">
                  Anchored Dataset Window Preview
                </div>
                <h3 className="text-base font-bold text-[#0C2340] mt-0.5">
                  {activeExample.indexLabel}
                </h3>
              </div>

              <div
                role="tablist"
                aria-label="Sample index date presets"
                className="flex items-center gap-1 p-1 bg-[#F3F9F7] rounded-lg border border-[#DBE8E2]"
              >
                {PLATFORM_SMART_PRESETS.examples.map((ex, index, examples) => (
                  <button
                    key={ex.id}
                    type="button"
                    role="tab"
                    id={'preset-tab-' + ex.id}
                    aria-controls="preset-preview"
                    aria-selected={ex.id === selectedExampleId}
                    tabIndex={ex.id === selectedExampleId ? 0 : -1}
                    onClick={() => setSelectedExampleId(ex.id)}
                    onKeyDown={(event) => {
                      let nextIndex: number;
                      switch (event.key) {
                        case 'ArrowRight':
                          nextIndex = (index + 1) % examples.length;
                          break;
                        case 'ArrowLeft':
                          nextIndex = (index - 1 + examples.length) % examples.length;
                          break;
                        case 'Home':
                          nextIndex = 0;
                          break;
                        case 'End':
                          nextIndex = examples.length - 1;
                          break;
                        default:
                          return;
                      }
                      event.preventDefault();
                      const next = examples[nextIndex];
                      setSelectedExampleId(next.id);
                      document.getElementById('preset-tab-' + next.id)?.focus();
                    }}
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors focus-ring cursor-pointer ${
                      ex.id === selectedExampleId
                        ? 'bg-white text-[#0C2340] shadow-xs'
                        : 'text-[#435768] hover:text-[#0C2340]'
                    }`}
                  >
                    {ex.id.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <div
              key={activeExample.id}
              data-motion-enter
              id="preset-preview"
              role="tabpanel"
              aria-labelledby={'preset-tab-' + activeExample.id}
              tabIndex={0}
              className="space-y-4 rounded-lg focus-ring"
            >
              <div>
                <div className="text-xs font-semibold text-[#435768] mb-2">
                  Time range examples
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {activeExample.presets.map((preset) => (
                    <div
                      key={preset}
                      className="rounded-lg border border-[#DBE8E2] bg-[#F7FBFA] px-3 py-2 text-center text-xs font-semibold tabular-nums text-[#0C2340]"
                    >
                      {preset}
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl border border-[#DBE8E2] bg-[#F7FBFA] px-4 py-3">
                  <div className="text-[11px] font-semibold text-[#5A7082]">
                    EXAMPLE START DATE
                  </div>
                  <div className="mt-1 text-sm font-bold text-[#0C2340] tabular-nums">
                    {activeExample.startDate}
                  </div>
                </div>
                <div className="rounded-xl border border-[#DBE8E2] bg-[#F7FBFA] px-4 py-3">
                  <div className="text-[11px] font-semibold text-[#5A7082]">
                    EXAMPLE END DATE
                  </div>
                  <div className="mt-1 text-sm font-bold text-[#0C2340] tabular-nums">
                    {activeExample.endDate}
                  </div>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-[#2A3F54]">
                {activeExample.note}
              </p>

              <div className="pt-4 border-t border-[#E8F1ED] space-y-2 text-xs leading-relaxed text-[#435768]">
                <p className="font-medium text-[#2A3F54]">
                  {PLATFORM_SMART_PRESETS.comparisonText}
                </p>
                <p>{PLATFORM_SMART_PRESETS.coverageLine}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Four Steps to Your First Map */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#E3EFEA] bg-white">
        <div className="max-w-[1160px] mx-auto">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#0095D9]">
              {PLATFORM_STEPS.eyebrow}
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0C2340] tracking-tight">
              {PLATFORM_STEPS.heading}
            </h2>
            <div
              className="w-12 h-1 bg-[#56B317] rounded-full mt-3"
              aria-hidden="true"
            />
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#3B5063]">
              {PLATFORM_STEPS.subtitle}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PLATFORM_STEPS.steps.map((item) => (
              <div
                key={item.step}
                data-stagger
                className="rounded-2xl border border-[#DBE8E2] bg-[#F7FBFA] p-6"
              >
                <div className="w-9 h-9 rounded-xl bg-[#E6F5FC] text-[#0095D9] text-sm font-extrabold flex items-center justify-center tabular-nums">
                  {item.step}
                </div>
                <h3 className="mt-4 text-base font-bold text-[#0C2340]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#435768]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-xl border border-[#DBE8E2] bg-[#EDF6F4] px-5 py-4 text-xs sm:text-sm leading-relaxed text-[#0C2340]">
            {PLATFORM_STEPS.accessNotice}
          </div>
        </div>
      </section>

      {/* Six Professional Services Offerings */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#E3EFEA] bg-[#F3F9F7]">
        <div className="max-w-[1160px] mx-auto">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#56B317]">
              {PLATFORM_PRO_SERVICES.eyebrow}
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0C2340] tracking-tight">
              {PLATFORM_PRO_SERVICES.heading}
            </h2>
            <div
              className="w-12 h-1 bg-[#56B317] rounded-full mt-3"
              aria-hidden="true"
            />
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#3B5063]">
              {PLATFORM_PRO_SERVICES.description}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PLATFORM_PRO_SERVICES.offerings.map((service) => (
              <div
                key={service.id}
                data-stagger
                className="bg-white rounded-2xl border border-[#DBE8E2] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#EDF8E4] flex items-center justify-center mb-4">
                    <ProServiceIcon icon={service.icon} />
                  </div>
                  <h3 className="text-base font-bold text-[#0C2340]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#435768]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E8F1ED] flex flex-col gap-2">
                  <div className="text-xs font-medium text-[#5A7082]">
                    {service.audience}
                  </div>
                  <a
                    href={PLATFORM_LINKS.contactEmailUrl}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0095D9] hover:text-[#0C2340] transition-colors focus-ring rounded w-fit"
                  >
                    <span>{service.actionLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Built By / Platform Team & Attribution */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#E3EFEA] bg-white">
        <div className="max-w-[1160px] mx-auto">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0095D9]">
              {PLATFORM_TEAM_ATTRIBUTION.eyebrow}
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0C2340] tracking-tight">
              {PLATFORM_TEAM_ATTRIBUTION.heading}
            </h2>
            <div
              className="w-12 h-1 bg-[#56B317] rounded-full mt-3"
              aria-hidden="true"
            />
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PLATFORM_TEAM_ATTRIBUTION.members.map((member) => (
              <div
                key={member.id}
                data-stagger
                className="rounded-2xl border border-[#DBE8E2] bg-[#F7FBFA] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-semibold text-[#56B317]">
                    {member.role}
                  </div>
                  <h3 className="mt-1.5 text-base font-bold text-[#0C2340]">
                    {member.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#435768]">
                    {member.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E3EFEA]">
                  <a
                    href={member.href}
                    target={member.isExternal ? '_blank' : undefined}
                    rel={member.isExternal ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0095D9] hover:text-[#0C2340] transition-colors focus-ring rounded break-all"
                  >
                    {member.isExternal ? (
                      <Globe2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    ) : (
                      <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    )}
                    <span>{member.linkLabel}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Complete User Manual & Documentation Chapters */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#E3EFEA] bg-[#F3F9F7]">
        <div className="max-w-[1160px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold text-[#56B317]">
                {PLATFORM_DOCUMENTATION.eyebrow}
              </p>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0C2340] tracking-tight">
                {PLATFORM_DOCUMENTATION.heading}
              </h2>
              <div
                className="w-12 h-1 bg-[#56B317] rounded-full mt-3"
                aria-hidden="true"
              />
              <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#3B5063]">
                {PLATFORM_DOCUMENTATION.description}
              </p>
            </div>

            <a
              href={PLATFORM_LINKS.manualPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0095D9] hover:bg-[#007BB5] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-ring"
            >
              <FileDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{PLATFORM_DOCUMENTATION.downloadLabel}</span>
            </a>
          </div>

          <div className="mt-7 rounded-2xl border border-[#DBE8E2] bg-white p-5 sm:p-6 flex items-start gap-3.5">
            <BookOpen
              className="w-5 h-5 text-[#0095D9] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div>
              <h3 className="text-sm font-bold text-[#0C2340]">
                {PLATFORM_DOCUMENTATION.interfaceOverviewHeading}
              </h3>
              <p className="mt-1 text-sm text-[#435768]">
                {PLATFORM_DOCUMENTATION.interfaceOverviewText}
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PLATFORM_DOCUMENTATION.chapters.map((ch) => (
              <div
                key={ch.chapter}
                data-stagger
                className="bg-white rounded-2xl border border-[#DBE8E2] p-6"
              >
                <div className="text-xs font-bold text-[#0095D9]">
                  {ch.chapter}
                </div>
                <h3 className="mt-1.5 text-base font-bold text-[#0C2340]">
                  {ch.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#435768]">
                  {ch.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Open the Platform Now + Institutional Briefings Band */}
      <section className="px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="max-w-[1160px] mx-auto space-y-6">
          <div className="bg-[#094A25] rounded-2xl p-6 sm:p-10 text-white">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                  {PLATFORM_FINAL_CTA.heading}
                </h2>
                <div
                  className="w-12 h-1 bg-[#84CC16] rounded-full mt-3"
                  aria-hidden="true"
                />
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#D4EAE0]">
                  {PLATFORM_FINAL_CTA.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={PLATFORM_LINKS.launchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#84CC16] hover:bg-[#73B510] text-[#09361B] text-sm font-bold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <SatelliteDish className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{PLATFORM_FINAL_CTA.launchLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={PLATFORM_LINKS.contactEmailUrl}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white/10 hover:bg-white/20 border border-white/25 text-white text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{PLATFORM_FINAL_CTA.servicesLabel}</span>
                </a>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold text-[#D4EAE0]">
              {PLATFORM_FINAL_CTA.facts.map((fact, idx) => (
                <span key={fact} className="inline-flex items-center gap-6">
                  <span className="tabular-nums">{fact}</span>
                  {idx < PLATFORM_FINAL_CTA.facts.length - 1 && (
                    <span className="text-white/30" aria-hidden="true">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>

          {/* Existing Project Institutional Briefing Card */}
          <div className="bg-white rounded-2xl border border-[#DBE8E2] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-2xl flex items-start gap-3.5">
              <Database
                className="w-5 h-5 text-[#0095D9] shrink-0 mt-1"
                aria-hidden="true"
              />
              <div>
                <h3 className="text-lg font-bold text-[#0C2340]">
                  {sp.ctaTitle}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#435768]">
                  {sp.ctaBody}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onRequestContact(sp.title)}
              className="px-5 py-3 rounded-lg bg-[#56B317] hover:bg-[#489912] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-ring cursor-pointer"
            >
              {sp.ctaButton}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
