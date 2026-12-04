import {
  ArrowLeft,
  Calendar,
  Compass,
  Database,
  GraduationCap,
  Layers,
  MapPin,
} from 'lucide-react';
import { PageRoute, SiteContent } from '../data/content';
import { PlatformPage } from './PlatformPage';
import { ProjectsPage } from './ProjectsPage';
import { ServicesPage } from './ServicesPage';
import { TeamPage } from './TeamPage';

interface SubpageProps {
  route: Exclude<PageRoute, 'home'>;
  content: SiteContent;
  onBackHome: () => void;
  onNavigate: (route: PageRoute, anchor?: string) => void;
  onRequestContact: (topic: string) => void;
}

export function SubpageView({
  route,
  content,
  onBackHome,
  onNavigate,
  onRequestContact,
}: SubpageProps) {
  const { subpages } = content;

  if (route === 'team') {
    return <TeamPage content={content} onNavigate={onNavigate} />;
  }

  if (route === 'projects') {
    return <ProjectsPage onNavigate={onNavigate} />;
  }

  if (route === 'services') {
    return (
      <ServicesPage
        content={content}
        onBackHome={onBackHome}
        onRequestContact={onRequestContact}
      />
    );
  }

  if (route === 'platform') {
    return (
      <PlatformPage
        content={content}
        onBackHome={onBackHome}
        onRequestContact={onRequestContact}
      />
    );
  }

  return (
    <section className="py-12 sm:py-16 bg-[#F3F9F7] min-h-[68vh]">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#0095D9] hover:text-[#0C2340] transition-colors focus-ring rounded-lg py-1 cursor-pointer"
        >
          <ArrowLeft
            className="w-4 h-4 rtl:rotate-180"
            aria-hidden="true"
          />
          <span>{subpages.backHome}</span>
        </button>

        {route === 'training' && (
          <div className="mt-6 space-y-8">
            <div className="bg-white rounded-2xl border border-[#DBE8E2] p-6 sm:p-10">
              <div className="text-xs font-semibold text-[#56B317] mb-2">
                {subpages.training.eyebrow}
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-[#0C2340] tracking-tight">
                {subpages.training.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#435768] max-w-3xl">
                {subpages.training.description}
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#0C2340] mb-5">
                {subpages.training.tracksTitle}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {subpages.training.tracks.map((track) => (
                  <div
                    key={track.id}
                    className="bg-white rounded-2xl border border-[#DBE8E2] p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-10 h-10 rounded-xl bg-[#EDF8E4] flex items-center justify-center text-[#56B317] mb-4">
                        <GraduationCap className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <h3 className="text-base font-bold text-[#0C2340]">
                        {track.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#435768]">
                        {track.focus}
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-[#E8F1ED] text-xs text-[#0095D9] font-medium">
                      {track.audience}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={() => onRequestContact(subpages.training.title)}
                className="px-6 py-3 rounded-lg bg-[#56B317] hover:bg-[#489912] text-white text-sm font-semibold transition-colors focus-ring cursor-pointer"
              >
                {subpages.training.ctaButton}
              </button>
            </div>
          </div>
        )}

        {route === 'bulletins' && (
          <div className="mt-6 space-y-8">
            <div className="bg-white rounded-2xl border border-[#DBE8E2] p-6 sm:p-10">
              <div className="text-xs font-semibold text-[#0095D9] mb-2">
                {subpages.bulletins.eyebrow}
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-[#0C2340] tracking-tight">
                {subpages.bulletins.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#435768] max-w-3xl">
                {subpages.bulletins.description}
              </p>

              <div className="mt-8 pt-6 border-t border-[#E8F1ED] grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="flex items-start gap-3">
                  <Calendar
                    className="w-5 h-5 text-[#0095D9] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs text-[#5A7082]">
                      {subpages.bulletins.cadenceLabel}
                    </div>
                    <div className="text-base font-bold text-[#0C2340]">
                      {subpages.bulletins.cadenceValue}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Layers
                    className="w-5 h-5 text-[#56B317] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs text-[#5A7082]">
                      {subpages.bulletins.scopeLabel}
                    </div>
                    <div className="text-base font-bold text-[#0C2340] tabular-nums">
                      {subpages.bulletins.scopeValue}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-5 h-5 text-[#0095D9] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs text-[#5A7082]">
                      {subpages.bulletins.coverageLabel}
                    </div>
                    <div className="text-base font-bold text-[#0C2340] tabular-nums">
                      {subpages.bulletins.coverageValue}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#0C2340] mb-5">
                {subpages.bulletins.highlightsTitle}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {subpages.bulletins.highlights.map((hl, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl border border-[#DBE8E2] p-6"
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

            <div className="bg-[#094A25] text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <h2 className="text-xl font-bold">
                  {subpages.bulletins.requestTitle}
                </h2>
                <p className="mt-1.5 text-sm text-[#D6EAE0]">
                  {subpages.bulletins.requestBody}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onRequestContact(subpages.bulletins.title)}
                className="px-5 py-3 rounded-lg bg-[#84CC16] hover:bg-[#73B510] text-[#09361B] text-sm font-bold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
              >
                {subpages.bulletins.requestButton}
              </button>
            </div>
          </div>
        )}

        {route === 'digital-solutions' && (
          <div className="mt-6 space-y-8">
            <div className="bg-white rounded-2xl border border-[#DBE8E2] p-6 sm:p-10">
              <div className="text-xs font-semibold text-[#0095D9] mb-2">
                {subpages.digitalSolutions.eyebrow}
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-[#0C2340] tracking-tight">
                {subpages.digitalSolutions.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#435768] max-w-3xl">
                {subpages.digitalSolutions.description}
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#0C2340] mb-5">
                {subpages.digitalSolutions.capabilitiesTitle}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {subpages.digitalSolutions.capabilities.map((cap, idx) => (
                  <div
                    key={cap.id}
                    className="bg-white rounded-2xl border border-[#DBE8E2] p-6 flex items-start gap-4"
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

            <div>
              <button
                type="button"
                onClick={() => onRequestContact(subpages.digitalSolutions.title)}
                className="px-6 py-3 rounded-lg bg-[#56B317] hover:bg-[#489912] text-white text-sm font-semibold transition-colors focus-ring cursor-pointer"
              >
                {subpages.digitalSolutions.ctaButton}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
