import {
  type FocusEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import { BookOpen, ChevronRight, FileDown, Mail, Minimize2 } from 'lucide-react';

interface FoldedBulletinSheetProps {
  downloadUrl: string;
  newsletterUrl?: string;
}

export function FoldedBulletinSheet({ downloadUrl, newsletterUrl }: FoldedBulletinSheetProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const coverButtonRef = useRef<HTMLButtonElement>(null);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const subscribeButtonRef = useRef<HTMLButtonElement>(null);
  const spreadId = useId();
  const signupId = useId();

  const [isHovered, setIsHovered] = useState(false);
  const [manualOpen, setManualOpen] = useState<boolean | null>(null);
  const [isKeyboardFocused, setIsKeyboardFocused] = useState(false);

  const isOpen = manualOpen ?? (isHovered || isKeyboardFocused);

  useEffect(() => {
    const handleOutsidePointer = (e: globalThis.PointerEvent) => {
      if (
        isOpen &&
        !dialogRef.current?.open &&
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setManualOpen(false);
      }
    };

    document.addEventListener('pointerdown', handleOutsidePointer);
    return () => {
      document.removeEventListener('pointerdown', handleOutsidePointer);
    };
  }, [isOpen]);

  useEffect(() => {
    let mouseIsInside = false;

    const updateHover = (isInside: boolean) => {
      if (mouseIsInside === isInside) return;

      mouseIsInside = isInside;
      setIsHovered(isInside);
      if (!dialogRef.current?.open) {
        setManualOpen((open) => open === !isInside ? null : open);
      }
    };

    // Moving paper edges can fire boundary events under a stationary cursor.
    // Measure the untransformed stage only when the mouse actually moves.
    const handleMouseMove = (event: globalThis.PointerEvent) => {
      if (event.pointerType !== 'mouse') return;

      const bounds = containerRef.current?.getBoundingClientRect();
      if (!bounds) return;
      updateHover(
        !dialogRef.current?.open &&
          event.clientX >= bounds.left && event.clientX < bounds.right &&
          event.clientY >= bounds.top && event.clientY < bounds.bottom,
      );
    };

    const resetHover = () => updateHover(false);
    const handleWindowExit = (event: globalThis.PointerEvent) => {
      if (event.pointerType === 'mouse' && !event.relatedTarget) resetHover();
    };

    window.addEventListener('pointermove', handleMouseMove, { capture: true, passive: true });
    window.addEventListener('pointerout', handleWindowExit);
    window.addEventListener('blur', resetHover);
    return () => {
      window.removeEventListener('pointermove', handleMouseMove, true);
      window.removeEventListener('pointerout', handleWindowExit);
      window.removeEventListener('blur', resetHover);
    };
  }, []);

  const handleFocus = (event: FocusEvent<HTMLDivElement>) => {
    if (
      !event.currentTarget.contains(event.relatedTarget as Node | null) &&
      event.target.matches(':focus-visible')
    ) {
      setIsKeyboardFocused(true);
      setManualOpen((open) => open === false ? null : open);
    }
  };

  const handleBlur = (e: FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setIsKeyboardFocused(false);
    }
  };

  const closeSheet = () => {
    setManualOpen(false);
    coverButtonRef.current?.focus();
  };

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape' && isOpen) {
      event.preventDefault();
      closeSheet();
    }
  };

  const handleCoverClick = () => setManualOpen(!isOpen);

  return (
    <>
      <div
        ref={containerRef}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        className="cs-bulletin-stage relative w-full max-w-[536px] px-2 py-4 sm:py-6"
      >
        <style>{bulletinStyles}</style>
        <div className="cs-bulletin-spread" data-open={isOpen}>
          <div className="cs-bulletin-cover cs-bulletin-paper relative z-20 flex min-w-0 flex-col justify-between">
            <button
              ref={coverButtonRef}
              type="button"
              onClick={handleCoverClick}
              aria-expanded={isOpen}
              aria-controls={spreadId}
              aria-label={isOpen ? 'Fold bulletin preview' : 'Unfold bulletin preview'}
              className="cs-bulletin-toggle absolute inset-0 z-10 cursor-pointer rounded-[inherit]"
            />
            <span aria-hidden="true" className="cs-bulletin-cover-crease" />
            <div className="p-4 sm:p-[18px] pb-3 space-y-3">
              {/* Report Header: Brand Logo + Category Label (No Dates) */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <img
                    src="/assets/chashma-sar-logo.png"
                    alt="Chashma-Sar"
                    className="h-6 w-auto object-contain shrink-0"
                  />
                  <span className="text-xs font-extrabold tracking-tight text-[#0C2340] truncate">
                    Chashma-Sar
                  </span>
                </div>
                <span className="text-[10px] font-bold tracking-[0.14em] uppercase text-[#006294] shrink-0">
                  BULLETIN
                </span>
              </div>

              {/* Real Existing Bulletin Title */}
              <div>
                <span className="block text-[17px] font-extrabold text-[#0C2340] leading-[1.28] tracking-tight">
                  Afghanistan Multi-Hazard Climate &amp; Water Intelligence Bulletin
                </span>
                <div
                  aria-hidden="true"
                  className="mt-2.5 h-[2.5px] w-full rounded-full bg-gradient-to-r from-[#0095D9] via-[#0095D9] to-[#56B317]"
                />
              </div>

              {/* Subtle Climate & Hydrology Graphic (Watershed Contours, River Line & Rainfall Marks) */}
              <div
                aria-hidden="true"
                className="relative rounded-xl border border-[#DCEAE3] bg-gradient-to-b from-[#EDF7FB] via-[#F4FAF8] to-[#ECF7EB] p-2.5 overflow-hidden"
              >
                <svg
                  viewBox="0 0 220 92"
                  className="w-full h-[84px] block"
                  role="presentation"
                >
                  <g fill="none" stroke="#56B317" strokeOpacity=".27" strokeWidth="1">
                    <path d="M0 55 C28 48 33 30 70 32 S111 57 142 51 S182 39 220 44" />
                    <path d="M0 61 C31 54 40 37 70 40 S109 63 145 57 S183 45 220 50" />
                    <path d="M82 17 C99 14 108 22 119 22 S139 13 160 15" />
                    <path d="M90 11 C105 8 111 16 123 16 S144 6 171 11" />
                  </g>
                  {/* Gentle terrain contour lines */}
                  <path
                    d="M 6 68 Q 52 46, 108 60 T 214 52"
                    fill="none"
                    stroke="#56B317"
                    strokeOpacity="0.28"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M 4 78 Q 62 58, 120 71 T 216 64"
                    fill="none"
                    stroke="#56B317"
                    strokeOpacity="0.2"
                    strokeWidth="1"
                  />
                  {/* Terraced basin hillsides */}
                  <path
                    d="M 0 92 L 0 64 Q 44 48, 92 66 Q 138 82, 220 56 L 220 92 Z"
                    fill="#56B317"
                    fillOpacity="0.22"
                  />
                  <path
                    d="M 0 92 L 0 76 Q 68 62, 134 78 Q 178 88, 220 72 L 220 92 Z"
                    fill="#56B317"
                    fillOpacity="0.34"
                  />
                  {/* Winding river channel */}
                  <path
                    d="M 150 22 C 132 34, 152 46, 122 58 C 96 68, 72 72, 42 92 L 66 92 C 92 75, 114 70, 134 60 C 164 46, 144 33, 156 22 Z"
                    fill="#0095D9"
                    fillOpacity="0.88"
                  />
                  {/* Subtle cloud & rainfall marks */}
                  <path
                    d="M 38 30 a 9 9 0 0 1 17 -3 a 7 7 0 0 1 11 6 a 6 6 0 0 1 -1 12 H 39 a 7 7 0 0 1 -1 -15 Z"
                    fill="#FFFFFF"
                    stroke="#0095D9"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                  <line
                    x1="41"
                    y1="49"
                    x2="38"
                    y2="56"
                    stroke="#0095D9"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  <line
                    x1="50"
                    y1="49"
                    x2="47"
                    y2="57"
                    stroke="#0095D9"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  <line
                    x1="59"
                    y1="49"
                    x2="56"
                    y2="56"
                    stroke="#0095D9"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  {/* Compass / climate station mark */}
                  <circle
                    cx="186"
                    cy="26"
                    r="9"
                    fill="none"
                    stroke="#0C2340"
                    strokeOpacity="0.28"
                    strokeWidth="1.2"
                  />
                  <circle cx="186" cy="26" r="2.2" fill="#56B317" />
                </svg>
              </div>

              {/* Short Summary from Existing Website Bulletin Content (Zero Dates) */}
              <p className="text-[13px] leading-[1.58] text-[#2A3F54]">
                Satellite-based flood, drought, and groundwater intelligence
                covering all 34 provinces and 400+ districts.
              </p>
              {newsletterUrl ? (
                <a href={newsletterUrl} className="cs-bulletin-subscribe">
                  <Mail size={16} aria-hidden="true" />
                  Subscribe
                </a>
              ) : (
                <button
                  ref={subscribeButtonRef}
                  type="button"
                  aria-haspopup="dialog"
                  aria-controls={signupId}
                  onClick={() => dialogRef.current?.showModal()}
                  className="cs-bulletin-subscribe"
                >
                  <Mail size={16} aria-hidden="true" />
                  Subscribe
                </button>
              )}
            </div>

            <div>
              {/* Subtle Unfold Cue */}
              <div className="px-4 sm:px-[18px] pb-2.5 flex items-center justify-between text-[11px] font-semibold">
                <span className="text-[#5A7082] tabular-nums">
                  51 Satellite Indices
                </span>
                <span className="inline-flex items-center gap-1 text-[#006294] transition-colors">
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isOpen ? 'Fold sheet' : 'Unfold report'}</span>
                  <ChevronRight
                    className={`w-3.5 h-3.5 transition-transform duration-300 ${
                      isOpen ? 'rotate-90 sm:rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </span>
              </div>

              {/* Chashma-Sar Blue & Lime Bottom Wave Motif */}
              <svg
                aria-hidden="true"
                viewBox="0 0 260 20"
                preserveAspectRatio="none"
                className="w-full h-4 block"
              >
                <path
                  d="M 0 11 Q 72 2, 148 11 T 260 6 L 260 20 L 0 20 Z"
                  fill="#0095D9"
                />
                <path
                  d="M 88 20 Q 168 6, 260 12 L 260 20 Z"
                  fill="#56B317"
                />
              </svg>
            </div>
          </div>

          <div
            id={spreadId}
            aria-hidden={!isOpen}
            className="cs-bulletin-inner"
          >
            <div className="cs-bulletin-inner-clip">
              <div className="cs-bulletin-paper cs-bulletin-right relative flex h-full min-w-0 flex-col justify-between">
                <span aria-hidden="true" className="cs-bulletin-inner-crease" />

                <div className="p-4 sm:p-[18px] pb-3 space-y-2.5">
                  {/* Topic Header (No Dates) */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#37671A]">
                      Operational Climate Reporting
                    </span>
                    <button
                      type="button"
                      onClick={closeSheet}
                      tabIndex={isOpen ? 0 : -1}
                      aria-label="Fold bulletin sheet"
                      className="inline-flex min-h-8 shrink-0 items-center gap-1 text-xs font-semibold text-[#5A7082] hover:text-[#0C2340] transition-colors rounded focus-ring cursor-pointer"
                    >
                      <Minimize2 className="w-3 h-3" aria-hidden="true" />
                      <span>Fold</span>
                    </button>
                  </div>

                  {/* Longer Excerpt from Existing Bulletin Content (Zero Dates) */}
                  <div className="space-y-2">
                    <h3 className="text-[15px] font-bold text-[#0C2340] leading-snug">
                      Flood, Drought &amp; Groundwater Overview
                    </h3>
                    <p className="text-[13px] leading-[1.52] text-[#2A3F54]">
                      10 provinces in the north and west-central highlands
                      recorded a severe to extreme rain deficit, while 12
                      provinces in the east and northeast, from Kapisa to Kunar,
                      stayed extremely wet.
                    </p>
                    <p className="text-[13px] leading-[1.52] text-[#435768]">
                      Led by Kunar at 21.3 mm and Nangarhar at 18.6 mm, 12
                      eastern districts are forecast 25 mm or more while deficit
                      provinces receive 0.4 to 4 mm.
                    </p>
                  </div>

                  {/* Simple Report Graphic using Real Verified Bulletin Figures (No Dates) */}
                  <div className="pt-2.5 border-t border-[#DCEAE3] grid grid-cols-3 gap-2">
                    <div>
                      <div className="text-base font-extrabold text-[#006294] tabular-nums leading-none">
                        10
                      </div>
                      <div className="mt-1 text-[11px] leading-snug text-[#435768]">
                        Provinces need action
                      </div>
                    </div>
                    <div>
                      <div className="text-base font-extrabold text-[#37671A] tabular-nums leading-none">
                        12
                      </div>
                      <div className="mt-1 text-[11px] leading-snug text-[#435768]">
                        Districts &ge; 25 mm
                      </div>
                    </div>
                    <div>
                      <div className="text-base font-extrabold text-[#0C2340] tabular-nums leading-none">
                        34
                      </div>
                      <div className="mt-1 text-[11px] leading-snug text-[#435768]">
                        Provinces covered
                      </div>
                    </div>
                  </div>

                  <svg aria-hidden="true" focusable="false" viewBox="0 0 220 26"
                    preserveAspectRatio="none" className="block h-7 w-full rounded bg-[#EDF7F5]">
                    <path d="M0 19 Q37 3 81 15 T161 12 T220 8 M0 24 Q37 8 81 20 T161 17 T220 13"
                      fill="none" stroke="#56B317" strokeOpacity=".34" />
                    <path d="M0 15 C38 23 56 3 95 9 S147 22 178 12 S204 4 220 6"
                      fill="none" stroke="#0095D9" strokeOpacity=".72" strokeWidth="1.6" />
                  </svg>

                  {/* Action to Read / Download Existing Bulletin PDF */}
                  <div className="pt-1">
                    <a
                      href={downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={isOpen ? 0 : -1}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-[#006294] hover:bg-[#0C416D] text-white text-xs font-semibold transition-colors whitespace-nowrap focus-ring"
                    >
                      <FileDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>View Bulletin (PDF)</span>
                    </a>
                  </div>
                </div>

                {/* Matching Bottom Wave Across the Right Page */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 260 20"
                  preserveAspectRatio="none"
                  className="w-full h-4 block"
                >
                  <path
                    d="M 0 6 Q 82 14, 164 6 T 260 11 L 260 20 L 0 20 Z"
                    fill="#0095D9"
                  />
                  <path
                    d="M 0 12 Q 94 18, 178 7 L 260 14 L 260 20 L 0 20 Z"
                    fill="#56B317"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      {!newsletterUrl && (
        <dialog
          ref={dialogRef}
          id={signupId}
          aria-labelledby={signupId + '-title'}
          aria-describedby={signupId + '-help'}
          onClose={() => subscribeButtonRef.current?.focus()}
          className="cs-bulletin-signup fixed inset-0 m-auto w-[calc(100%_-_2rem)] max-w-sm rounded-2xl border border-[#CFE0D8] bg-white p-6 text-[#0C2340] shadow-xl"
        >
          <h2 id={signupId + '-title'} className="text-lg font-bold">Subscribe to Chashma-Sar</h2>
          <form className="mt-3 space-y-3" onSubmit={(event) => event.preventDefault()}>
            <p id={signupId + '-help'} className="text-sm text-[#2A3F54]">
              Email signup is currently unavailable.
            </p>
            <label htmlFor={signupId + '-email'} className="block text-sm font-semibold">
              Email address
            </label>
            <input id={signupId + '-email'} name="email" type="email" autoComplete="email"
              disabled className="w-full rounded-lg border border-[#CFE0D8] bg-[#F4FAF8] px-3 py-2" />
            <button type="button" onClick={() => dialogRef.current?.close()}
              className="rounded-lg bg-[#0C416D] px-4 py-2 text-sm font-semibold text-white focus-ring">
              Close
            </button>
          </form>
        </dialog>
      )}
    </>
  );
}

const bulletinStyles = `
  .cs-bulletin-stage { container-type: inline-size; }
  .cs-bulletin-spread {
    --fold-duration: 580ms;
    --fold-curve: cubic-bezier(.35, 0, .2, 1);
    display: grid;
    max-width: 332px;
    margin-inline: auto;
    perspective: 1000px;
    perspective-origin: center;
  }
  .cs-bulletin-paper {
    border: 1px solid #cfe0d8;
    background: linear-gradient(150deg, #fff, #fafdfc 58%, #eef7f3);
  }
  .cs-bulletin-cover {
    border-radius: 16px;
    box-shadow: 0 2px 0 -1px #c3d4ce, 0 5px 0 -3px #d0dfd9,
      0 14px 28px -12px rgb(12 35 64 / .24);
  }
  .cs-bulletin-toggle:focus-visible, .cs-bulletin-subscribe:focus-visible {
    outline: 2px solid #006294;
    outline-offset: 3px;
  }
  .cs-bulletin-cover .cs-bulletin-subscribe {
    position: relative;
    z-index: 21;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    width: 100%;
    min-height: 44px;
    padding: 8px 12px;
    border: 1px solid #0c416d;
    border-radius: 8px;
    background: #0c416d;
    color: #fff;
    font-size: 14px;
    font-weight: 700;
    text-decoration: none;
    cursor: pointer;
  }
  .cs-bulletin-cover .cs-bulletin-subscribe:hover { background: #0c2340; }
  .cs-bulletin-cover .cs-bulletin-subscribe svg { color: #a6e35b; }
  .cs-bulletin-inner {
    display: grid;
    grid-template-rows: 0fr;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transform: rotateX(-48deg);
    transform-origin: top center;
    transition: grid-template-rows var(--fold-duration) var(--fold-curve),
      transform var(--fold-duration) var(--fold-curve),
      opacity 300ms ease, visibility 0s var(--fold-duration);
  }
  .cs-bulletin-spread[data-open="true"] .cs-bulletin-inner {
    grid-template-rows: 1fr;
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
    transform: rotateX(0deg);
    transition-delay: 0s;
  }
  .cs-bulletin-inner-clip { min-height: 0; overflow: clip; }
  .cs-bulletin-right { border-top: 0; border-radius: 0 0 16px 16px; }
  .cs-bulletin-spread[data-open="true"] .cs-bulletin-cover {
    border-bottom-right-radius: 0;
    border-bottom-left-radius: 0;
  }
  .cs-bulletin-cover-crease, .cs-bulletin-inner-crease {
    position: absolute;
    pointer-events: none;
  }
  .cs-bulletin-inner-crease {
    inset: 0 0 auto;
    height: 12px;
    background: linear-gradient(to bottom, rgb(12 35 64 / .08), transparent);
  }
  .cs-bulletin-signup::backdrop { background: rgb(12 35 64 / .48); }

  @container (min-width: 448px) {
    .cs-bulletin-spread {
      max-width: none;
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .cs-bulletin-spread .cs-bulletin-cover {
      transform: translateX(50%) rotateY(-10deg);
      transform-origin: right center;
      transition: transform var(--fold-duration) var(--fold-curve),
        border-radius var(--fold-duration) var(--fold-curve);
    }
    .cs-bulletin-spread[data-open="true"] .cs-bulletin-cover {
      border-radius: 16px 0 0 16px;
      transform: translateX(0) rotateY(0deg);
    }
    .cs-bulletin-spread .cs-bulletin-inner {
      grid-template-rows: 1fr;
      opacity: 1;
      transform: translateX(50%) rotateY(176deg);
      transform-origin: left center;
      backface-visibility: hidden;
      transition: transform var(--fold-duration) var(--fold-curve),
        visibility 0s var(--fold-duration);
    }
    .cs-bulletin-spread[data-open="true"] .cs-bulletin-inner {
      transform: translateX(0) rotateY(23deg);
    }
    .cs-bulletin-inner-clip { overflow: visible; }
    .cs-bulletin-right {
      border-top: 1px solid #cfe0d8;
      border-left: 0;
      border-radius: 0 16px 16px 0;
      box-shadow: 0 2px 0 -1px #c3d4ce, 0 14px 28px -12px rgb(12 35 64 / .24);
    }
    .cs-bulletin-cover-crease {
      inset: 0 0 0 auto;
      width: 14px;
      opacity: .35;
      background: linear-gradient(to left, rgb(12 35 64 / .09), transparent);
      transition: opacity var(--fold-duration);
    }
    .cs-bulletin-spread[data-open="true"] .cs-bulletin-cover-crease { opacity: 1; }
    .cs-bulletin-inner-crease {
      inset: 0 auto 0 0;
      height: auto;
      width: 16px;
      background: linear-gradient(to right, rgb(12 35 64 / .12), transparent);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .cs-bulletin-stage *, .cs-bulletin-signup { transition: none !important; }
  }
`;
