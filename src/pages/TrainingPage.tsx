import { RouteLink } from '../components/RouteLink';
import {
  ArrowRight,
  BarChart3,
  Building2,
  CheckCircle2,
  Coins,
  ExternalLink,
  FlaskConical,
  Globe2,
  GraduationCap,
  Map as MapIcon,
  Minus,
  Play,
} from 'lucide-react';
import { SiteContent } from '../data/content';
import { TRAINING_PAGE_DATA, TrainingAudience } from '../data/resourcesData';

interface TrainingPageProps {
  content: SiteContent;
  onRequestContact: (topic: string) => void;
}

function AudienceIcon({ icon }: { icon: TrainingAudience['icon'] }) {
  const cls = 'w-5 h-5 text-[#0095D9] shrink-0';
  switch (icon) {
    case 'globe':
      return <Globe2 className={cls} aria-hidden="true" />;
    case 'finance':
      return <Coins className={cls} aria-hidden="true" />;
    case 'gov':
      return <Building2 className={cls} aria-hidden="true" />;
    case 'research':
      return <FlaskConical className={cls} aria-hidden="true" />;
    case 'data':
      return <BarChart3 className={cls} aria-hidden="true" />;
    case 'map':
      return <MapIcon className={cls} aria-hidden="true" />;
  }
}

export function TrainingPage({
  content,
  onRequestContact,
}: TrainingPageProps) {
  const sp = content.subpages.training;
  const td = TRAINING_PAGE_DATA;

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
            <span className="font-semibold text-[#0C2340]">Training</span>
          </nav>

          <div className="mt-5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#56B317]">
              <span>{td.eyebrow}</span>
              <span aria-hidden="true" className="text-[#9AB0BF]">
                ·
              </span>
              <span className="text-[#0095D9]">{sp.eyebrow}</span>
            </div>
            <h1 className="mt-2 text-3xl sm:text-[42px] font-extrabold text-[#0C2340] leading-[1.14] tracking-tight">
              {td.title}
            </h1>
            <div
              className="w-16 h-1 bg-[#56B317] rounded-full mt-4"
              aria-hidden="true"
            />
            <p data-reveal className="mt-5 text-[15px] sm:text-base leading-[1.7] text-[#2A3F54] font-medium">
              {td.subtitle}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-[#435768]">
              {sp.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onRequestContact(td.primaryCtaTopic)}
                className="px-5 py-3 rounded-lg bg-[#56B317] hover:bg-[#489912] text-white text-sm font-semibold transition-colors whitespace-nowrap focus-ring cursor-pointer"
              >
                {td.primaryCtaLabel}
              </button>
              <RouteLink
                route="training" anchor="training-options"
                className="px-5 py-3 rounded-lg bg-white hover:bg-[#EDF6F4] border border-[#0095D9]/65 text-[#0C2340] text-sm font-semibold transition-colors whitespace-nowrap focus-ring cursor-pointer"
              >
                {td.secondaryCtaLabel}
              </RouteLink>
            </div>
          </div>

          <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {td.stats.map((stat) => (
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

      {/* See the Platform in Action — Tutorial Video */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#E3EFEA] bg-white">
        <div className="max-w-[1160px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <a
              data-interactive-card
              data-reveal
              href={td.tutorial.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block rounded-2xl overflow-hidden border border-[#DBE8E2] bg-[#0C2340] aspect-[4/3] focus-ring"
              aria-label="Watch Platform Overview training tutorial on YouTube"
            >
              <img
                src={td.tutorial.thumbnailSrc}
                alt={td.tutorial.thumbnailAlt}
                className="w-full h-full object-cover opacity-95 group-hover:opacity-80 transition-opacity"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C2340]/75 via-[#0C2340]/15 to-transparent flex flex-col justify-between p-5">
                <span className="self-start rounded-lg bg-white/95 px-3 py-1 text-xs font-semibold text-[#0C2340]">
                  {td.tutorial.tag}
                </span>
                <span className="inline-flex items-center gap-2 self-start rounded-lg bg-[#56B317] group-hover:bg-[#489912] px-4 py-2 text-xs font-semibold text-white transition-colors">
                  <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                  <span>Watch Tutorial on YouTube</span>
                </span>
              </div>
            </a>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-semibold text-[#0095D9]">
              {td.tutorial.eyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340] tracking-tight">
              {td.tutorial.title}
            </h2>
            <div
              className="w-12 h-1 bg-[#56B317] rounded-full"
              aria-hidden="true"
            />
            <p className="text-[15px] leading-relaxed text-[#2A3F54] font-medium">
              {td.tutorial.description}
            </p>
            <p className="text-sm leading-relaxed text-[#435768]">
              {td.tutorial.channelNote}
            </p>
            <div className="pt-2">
              <a
                href={td.tutorial.channelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0095D9] hover:bg-[#007BB5] text-white text-sm font-semibold transition-colors focus-ring"
              >
                <span>{td.tutorial.channelCtaLabel}</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Training Options */}
      <section
        id="training-options"
        className="scroll-mt-24 py-14 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#E3EFEA] bg-[#F3F9F7]"
      >
        <div className="max-w-[1160px] mx-auto space-y-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#56B317]">
              {td.optionsSection.eyebrow}
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0C2340] tracking-tight">
              {td.optionsSection.heading}
            </h2>
            <div
              className="w-12 h-1 bg-[#56B317] rounded-full mt-3"
              aria-hidden="true"
            />
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#3B5063]">
              {td.optionsSection.description}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {td.optionsSection.tiers.map((tier) => {
              const isFeatured = tier.id === 'comprehensive';
              return (
                <article
                  key={tier.id}
                  data-stagger
                  className={`rounded-2xl bg-white p-6 sm:p-7 flex flex-col justify-between ${
                    isFeatured
                      ? 'border-2 border-[#56B317] shadow-[0_8px_28px_rgba(12,35,64,0.06)]'
                      : 'border border-[#DBE8E2]'
                  }`}
                >
                  <div>
                    <div className="pb-5 border-b border-[#E8F1ED]">
                      <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                        <span
                          className={
                            isFeatured ? 'text-[#56B317]' : 'text-[#0095D9]'
                          }
                        >
                          {tier.tierLabel}
                        </span>
                        <span className="text-[#435768]">{tier.duration}</span>
                      </div>
                      <h3 className="mt-2 text-xl font-bold text-[#0C2340]">
                        {tier.name}
                      </h3>
                      <div className="mt-3 text-2xl font-extrabold text-[#0095D9] tabular-nums">
                        {tier.price}
                      </div>
                      <div className="mt-1 text-xs font-medium text-[#435768]">
                        {tier.priceSub}
                      </div>
                    </div>

                    <ul className="mt-5 space-y-2.5">
                      {tier.features.map((feat) => (
                        <li
                          key={feat.label}
                          className={`flex items-start gap-2.5 text-sm ${
                            feat.included
                              ? 'text-[#0C2340]'
                              : 'text-[#8CA0AF] line-through'
                          }`}
                        >
                          {feat.included ? (
                            <CheckCircle2
                              className="w-4 h-4 text-[#56B317] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                          ) : (
                            <Minus
                              className="w-4 h-4 text-[#B4C4CE] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                          )}
                          <span>
                            {feat.label}
                            {!feat.included && (
                              <span className="sr-only"> (not included)</span>
                            )}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#E8F1ED]">
                    {tier.ctaType === 'mailto' ? (
                      <a
                        href={tier.ctaTarget}
                        className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#0C2340] hover:bg-[#17355C] text-white text-sm font-semibold transition-colors focus-ring"
                      >
                        <span>{tier.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onRequestContact(tier.ctaTarget)}
                        className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold transition-colors focus-ring cursor-pointer ${
                          isFeatured
                            ? 'bg-[#56B317] hover:bg-[#489912] text-white'
                            : 'bg-white hover:bg-[#EDF6F4] border border-[#0095D9]/65 text-[#0095D9]'
                        }`}
                      >
                        <span>{tier.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          <div className="rounded-2xl border border-[#DBE8E2] bg-white p-5 sm:p-6 text-sm leading-relaxed text-[#2A3F54]">
            {td.optionsSection.compareNote}
          </div>
        </div>
      </section>

      {/* Who Is It For + Existing Core Training Tracks */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#E3EFEA] bg-white">
        <div className="max-w-[1160px] mx-auto space-y-12">
          <div>
            <p className="text-xs font-semibold text-[#0095D9]">
              {td.whoSection.eyebrow}
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0C2340] tracking-tight">
              {td.whoSection.heading}
            </h2>
            <div
              className="w-12 h-1 bg-[#56B317] rounded-full mt-3"
              aria-hidden="true"
            />

            <div className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {td.whoSection.audiences.map((aud) => (
                <div
                  key={aud.title}
                  data-stagger
                  className="rounded-2xl border border-[#DBE8E2] bg-[#F7FBFA] p-6"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#E6F5FC] flex items-center justify-center mb-4">
                    <AudienceIcon icon={aud.icon} />
                  </div>
                  <h3 className="text-base font-bold text-[#0C2340]">
                    {aud.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#435768]">
                    {aud.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Core Training & Capacity Tracks */}
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#0C2340]">
              {sp.tracksTitle}
            </h2>
            <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-5">
              {sp.tracks.map((track) => (
                <div
                  key={track.id}
                  data-stagger
                  className="rounded-2xl border border-[#DBE8E2] bg-[#F7FBFA] p-6 flex flex-col justify-between"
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
                  <div className="mt-5 pt-4 border-t border-[#E3EFEA] text-xs text-[#0095D9] font-medium">
                    {track.audience}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What You Will Learn */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#E3EFEA] bg-[#F3F9F7]">
        <div className="max-w-[1160px] mx-auto">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#56B317]">
              {td.learnSection.eyebrow}
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0C2340] tracking-tight">
              {td.learnSection.heading}
            </h2>
            <div
              className="w-12 h-1 bg-[#56B317] rounded-full mt-3"
              aria-hidden="true"
            />
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {td.learnSection.outcomes.map((item) => (
              <div
                key={item.number}
                data-stagger
                className="bg-white rounded-2xl border border-[#DBE8E2] p-6"
              >
                <div className="text-xs font-bold text-[#0095D9] tabular-nums">
                  {item.number}
                </div>
                <h3 className="mt-2 text-base font-bold text-[#0C2340]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#435768]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Register for Training (Restrained Dark-Green Band) */}
      <section className="px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="max-w-[1160px] mx-auto bg-[#094A25] rounded-2xl p-6 sm:p-10 text-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold text-[#9EE04B]">
                {td.registrationSection.eyebrow} ·{' '}
                {td.registrationSection.sectionTitle}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                {td.registrationSection.heading}
              </h2>
              <div
                className="w-12 h-1 bg-[#84CC16] rounded-full"
                aria-hidden="true"
              />
              {td.registrationSection.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className="text-sm sm:text-[15px] leading-relaxed text-[#D4EAE0]"
                >
                  {para}
                </p>
              ))}

              <ul className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-[13px] text-[#E6F4EC]">
                {td.registrationSection.highlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-2">
                    <CheckCircle2
                      className="w-4 h-4 text-[#84CC16] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => onRequestContact(sp.title)}
                  className="px-5 py-3 rounded-lg bg-[#84CC16] hover:bg-[#73B510] text-[#09361B] text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
                >
                  {sp.ctaButton}
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-white/10 border border-white/15 p-5 sm:p-6 space-y-4">
              <div>
                <h3 className="text-lg font-bold text-white">
                  {td.registrationSection.chooseTitle}
                </h3>
                <p className="mt-1 text-xs text-[#D4EAE0]">
                  {td.registrationSection.chooseSubtitle}
                </p>
              </div>

              <div className="space-y-3">
                {td.registrationSection.quickOptions.map((opt) =>
                  opt.ctaType === 'mailto' ? (
                    <a
                      key={opt.id}
                      data-stagger
                      data-interactive-card
                      href={opt.ctaTarget}
                      className="block rounded-xl bg-white/95 hover:bg-white text-[#0C2340] p-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84CC16]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold">{opt.title}</span>
                        <ArrowRight
                          className="w-4 h-4 text-[#0095D9] shrink-0"
                          aria-hidden="true"
                        />
                      </div>
                      <div className="mt-1 text-xs text-[#435768]">
                        {opt.subtitle}
                      </div>
                    </a>
                  ) : (
                    <button
                      key={opt.id}
                      data-stagger
                      data-interactive-card
                      type="button"
                      onClick={() => onRequestContact(opt.ctaTarget)}
                      className="w-full text-left block rounded-xl bg-white/95 hover:bg-white text-[#0C2340] p-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84CC16] cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold">{opt.title}</span>
                        <ArrowRight
                          className="w-4 h-4 text-[#56B317] shrink-0"
                          aria-hidden="true"
                        />
                      </div>
                      <div className="mt-1 text-xs text-[#435768]">
                        {opt.subtitle}
                      </div>
                    </button>
                  ),
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
