import { RouteLink } from './RouteLink';
import { PLATFORM_LINKS } from '../data/platformData';
import {
  FocusEvent,
  KeyboardEvent as ReactKeyboardEvent,
  useEffect,
  useRef,
  useState,
} from 'react';
import { ChevronDown, Menu, SatelliteDish, X } from 'lucide-react';
import { NavItem, PageRoute, SiteContent } from '../data/content';

interface HeaderProps {
  content: SiteContent;
  activeRoute: PageRoute;
}

type DropdownKey = 'about' | 'resources';

export function Header({ content, activeRoute }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<DropdownKey | null>(null);
  const [mobileGroupOpen, setMobileGroupOpen] = useState<DropdownKey | null>(
    null,
  );

  const navContainerRef = useRef<HTMLDivElement>(null);
  const aboutTriggerRef = useRef<HTMLButtonElement>(null);
  const resourcesTriggerRef = useRef<HTMLButtonElement>(null);
  const aboutMenuRef = useRef<HTMLDivElement>(null);
  const resourcesMenuRef = useRef<HTMLDivElement>(null);

  const itemById = (id: string): NavItem | undefined =>
    content.nav.items.find((item) => item.id === id);

  const servicesItem = itemById('services');
  const platformItem = itemById('platform');
  const contactItem = itemById('contact');
  const aboutItems = [
    itemById('team'),
    itemById('projects'),
  ].filter((item): item is NavItem => Boolean(item));
  const resourceItems = [
    itemById('training'),
    itemById('bulletins'),
    itemById('digital-solutions'),
  ].filter((item): item is NavItem => Boolean(item));

  const isGroupActive = (items: NavItem[]) =>
    items.some((item) => item.route !== 'home' && item.route === activeRoute);

  useEffect(() => {
    const handleOutsidePointer = (e: PointerEvent) => {
      if (
        navContainerRef.current &&
        !navContainerRef.current.contains(e.target as Node)
      ) {
        setOpenMenu(null);
      }
    };

    const handleGlobalKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };

    document.addEventListener('pointerdown', handleOutsidePointer);
    window.addEventListener('keydown', handleGlobalKey);
    return () => {
      document.removeEventListener('pointerdown', handleOutsidePointer);
      window.removeEventListener('keydown', handleGlobalKey);
    };
  }, []);

  const closeNavigation = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  const focusMenuItem = (key: DropdownKey, index: number) => {
    const container =
      key === 'about' ? aboutMenuRef.current : resourcesMenuRef.current;
    if (!container) return;
    const buttons = Array.from(
      container.querySelectorAll<HTMLAnchorElement>('a[role="menuitem"]'),
    );
    if (buttons.length === 0) return;
    const clamped =
      ((index % buttons.length) + buttons.length) % buttons.length;
    buttons[clamped]?.focus();
  };

  const handleTriggerKeyDown = (
    key: DropdownKey,
    e: ReactKeyboardEvent<HTMLButtonElement>,
  ) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpenMenu(key);
      window.requestAnimationFrame(() => focusMenuItem(key, 0));
    } else if (e.key === 'Escape' && openMenu === key) {
      e.preventDefault();
      setOpenMenu(null);
    }
  };

  const handleDropdownKeyDown = (
    key: DropdownKey,
    e: ReactKeyboardEvent<HTMLDivElement>,
  ) => {
    const container =
      key === 'about' ? aboutMenuRef.current : resourcesMenuRef.current;
    if (!container) return;
    const buttons = Array.from(
      container.querySelectorAll<HTMLAnchorElement>('a[role="menuitem"]'),
    );
    const activeIdx = buttons.findIndex(
      (btn) => btn === document.activeElement,
    );

    if (e.key === 'Escape') {
      e.preventDefault();
      setOpenMenu(null);
      if (key === 'about') {
        aboutTriggerRef.current?.focus();
      } else {
        resourcesTriggerRef.current?.focus();
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      focusMenuItem(key, activeIdx + 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      focusMenuItem(key, activeIdx <= 0 ? buttons.length - 1 : activeIdx - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      focusMenuItem(key, 0);
    } else if (e.key === 'End') {
      e.preventDefault();
      focusMenuItem(key, buttons.length - 1);
    }
  };

  const handleDropdownBlur = (
    key: DropdownKey,
    e: FocusEvent<HTMLDivElement>,
  ) => {
    if (
      openMenu === key &&
      !e.currentTarget.contains(e.relatedTarget as Node | null)
    ) {
      setOpenMenu(null);
    }
  };

  const desktopLinkClass = (isActive: boolean) =>
    `whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors focus-ring cursor-pointer ${
      isActive
        ? 'border-[#56B317] text-[#0C2340] font-bold'
        : 'border-transparent hover:text-[#0095D9] hover:border-[#0095D9]/40'
    }`;

  return (
    <header
      ref={navContainerRef}
      className="sticky top-0 z-40 bg-[#F3F9F7]/95 backdrop-blur-xs border-b border-[#DBE8E2]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Top Header: Show ONLY the Chashma-Sar logo symbol (no wordmark text) */}
        <RouteLink

          route="home" onClick={closeNavigation}
          className="inline-flex items-center pe-5   shrink-0 focus-ring rounded-lg py-1 cursor-pointer"
          aria-label={content.brand.name}
        >
          <img
            src="/assets/chashma-sar-logo.png"
            alt={content.brand.name}
            className="h-9 w-auto object-contain shrink-0"
          />
          <span className="hidden sm:inline-block text-sm font-bold tracking-tight text-[#0C2340] whitespace-nowrap ps-3">
            {content.brand.name}
          </span>
        </RouteLink>

        {/* Desktop Navigation: Services | Platform | Company (Team, Projects) | Resources (Training, Bulletins, Digital Solutions) | Contact Us */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-6 text-[13px] font-medium text-[#2A3F54]"
        >
          {servicesItem && (
            <RouteLink

              route={servicesItem.route} anchor={servicesItem.anchor} onClick={closeNavigation}
              aria-current={activeRoute === 'services' ? 'page' : undefined}
              className={desktopLinkClass(activeRoute === 'services')}
            >
              {servicesItem.label}
            </RouteLink>
          )}

          {platformItem && (
            <RouteLink

              route={platformItem.route} anchor={platformItem.anchor} onClick={closeNavigation}
              aria-current={activeRoute === 'platform' ? 'page' : undefined}
              className={desktopLinkClass(activeRoute === 'platform')}
            >
              {platformItem.label}
            </RouteLink>
          )}

          {/* Company Dropdown (Team, Projects) */}
          <div
            className="relative"
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') setOpenMenu('about');
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === 'mouse') {
                setOpenMenu((cur) => (cur === 'about' ? null : cur));
              }
            }}
            onBlur={(e) => handleDropdownBlur('about', e)}
            onKeyDown={(e) => handleDropdownKeyDown('about', e)}
          >
            <button
              ref={aboutTriggerRef}
              type="button"
              aria-haspopup="menu"
              aria-expanded={openMenu === 'about'}
              aria-controls="nav-menu-about"
              onClick={() =>
                setOpenMenu((cur) => (cur === 'about' ? null : 'about'))
              }
              onKeyDown={(e) => handleTriggerKeyDown('about', e)}
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors focus-ring cursor-pointer ${
                openMenu === 'about' || isGroupActive(aboutItems)
                  ? 'border-[#56B317] text-[#0C2340] font-bold'
                  : 'border-transparent hover:text-[#0095D9] hover:border-[#0095D9]/40'
              }`}
            >
              <span>{content.nav.aboutGroupLabel}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openMenu === 'about' ? 'rotate-180 text-[#0095D9]' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {openMenu === 'about' && (
              <div
                id="nav-menu-about"
                ref={aboutMenuRef}
                data-motion-enter
                role="menu"
                aria-label={content.nav.aboutGroupLabel}
                className="absolute left-0 top-full pt-2 z-50 min-w-[190px]"
              >
                <div className="bg-white rounded-xl border border-[#DBE8E2] shadow-[0_10px_28px_rgba(12,35,64,0.1)] py-1.5">
                  {aboutItems.map((item) => {
                    const isChildActive = item.route === activeRoute;
                    return (
                      <RouteLink
                        key={item.id}

                        role="menuitem"
                        aria-current={isChildActive ? 'page' : undefined}
                        route={item.route} anchor={item.anchor} onClick={closeNavigation}
                        className={`block w-full text-left px-4 py-2 text-[13px] transition-colors focus-ring cursor-pointer ${
                          isChildActive
                            ? 'bg-[#E6F5FC] text-[#0095D9] font-semibold'
                            : 'font-medium text-[#2A3F54] hover:bg-[#F3F9F7] hover:text-[#0095D9]'
                        }`}
                      >
                        {item.label}
                      </RouteLink>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Resources Dropdown (Training, Bulletins, Digital Solutions) */}
          <div
            className="relative"
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') setOpenMenu('resources');
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === 'mouse') {
                setOpenMenu((cur) => (cur === 'resources' ? null : cur));
              }
            }}
            onBlur={(e) => handleDropdownBlur('resources', e)}
            onKeyDown={(e) => handleDropdownKeyDown('resources', e)}
          >
            <button
              ref={resourcesTriggerRef}
              type="button"
              aria-haspopup="menu"
              aria-expanded={openMenu === 'resources'}
              aria-controls="nav-menu-resources"
              onClick={() =>
                setOpenMenu((cur) => (cur === 'resources' ? null : 'resources'))
              }
              onKeyDown={(e) => handleTriggerKeyDown('resources', e)}
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors focus-ring cursor-pointer ${
                openMenu === 'resources' || isGroupActive(resourceItems)
                  ? 'border-[#56B317] text-[#0C2340] font-bold'
                  : 'border-transparent hover:text-[#0095D9] hover:border-[#0095D9]/40'
              }`}
            >
              <span>{content.nav.resourcesGroupLabel}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openMenu === 'resources' ? 'rotate-180 text-[#0095D9]' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {openMenu === 'resources' && (
              <div
                id="nav-menu-resources"
                ref={resourcesMenuRef}
                data-motion-enter
                role="menu"
                aria-label={content.nav.resourcesGroupLabel}
                className="absolute left-0 top-full pt-2 z-50 min-w-[210px]"
              >
                <div className="bg-white rounded-xl border border-[#DBE8E2] shadow-[0_10px_28px_rgba(12,35,64,0.1)] py-1.5">
                  {resourceItems.map((item) => {
                    const isChildActive = item.route === activeRoute;
                    return (
                      <RouteLink
                        key={item.id}

                        role="menuitem"
                        aria-current={isChildActive ? 'page' : undefined}
                        route={item.route} anchor={item.anchor} onClick={closeNavigation}
                        className={`block w-full text-left px-4 py-2 text-[13px] transition-colors focus-ring cursor-pointer ${
                          isChildActive
                            ? 'bg-[#E6F5FC] text-[#0095D9] font-semibold'
                            : 'font-medium text-[#2A3F54] hover:bg-[#F3F9F7] hover:text-[#0095D9]'
                        }`}
                      >
                        {item.label}
                      </RouteLink>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {contactItem && (
            <RouteLink

              route={contactItem.route} anchor={contactItem.anchor} onClick={closeNavigation}
              aria-current={activeRoute === 'contact' ? 'page' : undefined}
              className={desktopLinkClass(activeRoute === 'contact')}
            >
              {contactItem.label}
            </RouteLink>
          )}
        </nav>

        {/* Actions: Compact circular satellite-signal Launch Platform button + Mobile Hamburger */}
        <div className="flex items-center justify-end gap-3 shrink-0 lg:min-w-36">
          <a
            href={PLATFORM_LINKS.launchUrl} target="_blank" rel="noopener noreferrer" onClick={closeNavigation}
            aria-label={content.nav.launchPlatform}
            title={content.nav.launchPlatform}
            className="launch-platform-btn hidden lg:inline-flex items-center justify-center h-9 min-w-9 rounded-full bg-[#56B317] hover:bg-[#489912] text-white text-xs font-semibold transition-all duration-200 whitespace-nowrap focus-ring cursor-pointer"
          >
            <SatelliteDish className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="launch-platform-label">
              {content.nav.launchPlatform}
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={
              mobileOpen ? content.nav.closeMenuLabel : content.nav.menuLabel
            }
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#DBE8E2] bg-white text-[#0C2340] hover:bg-[#EDF5F2] transition-colors focus-ring cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Hamburger Drawer */}
      {mobileOpen && (
        <div data-motion-enter className="lg:hidden bg-white border-t border-[#DBE8E2] px-4 py-4 shadow-sm">
          <nav
            aria-label="Mobile"
            className="flex flex-col gap-1 max-w-[1280px] mx-auto"
          >
            {servicesItem && (
              <RouteLink

                route={servicesItem.route} anchor={servicesItem.anchor} onClick={closeNavigation}
                aria-current={activeRoute === 'services' ? 'page' : undefined}
                className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors focus-ring cursor-pointer ${
                  activeRoute === 'services'
                    ? 'bg-[#E6F5FC] text-[#0095D9] font-semibold'
                    : 'text-[#0C2340] hover:bg-[#F3F9F7]'
                }`}
              >
                {servicesItem.label}
              </RouteLink>
            )}

            {platformItem && (
              <RouteLink

                route={platformItem.route} anchor={platformItem.anchor} onClick={closeNavigation}
                aria-current={activeRoute === 'platform' ? 'page' : undefined}
                className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors focus-ring cursor-pointer ${
                  activeRoute === 'platform'
                    ? 'bg-[#E6F5FC] text-[#0095D9] font-semibold'
                    : 'text-[#0C2340] hover:bg-[#F3F9F7]'
                }`}
              >
                {platformItem.label}
              </RouteLink>
            )}

            {/* Mobile Company Group */}
            <div>
              <button
                type="button"
                aria-expanded={mobileGroupOpen === 'about'}
                onClick={() =>
                  setMobileGroupOpen((cur) => (cur === 'about' ? null : 'about'))
                }
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-[#0C2340] hover:bg-[#F3F9F7] transition-colors focus-ring cursor-pointer"
              >
                <span>{content.nav.aboutGroupLabel}</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#5A7082] transition-transform duration-150 ${
                    mobileGroupOpen === 'about' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {mobileGroupOpen === 'about' && (
                <div data-motion-enter className="ps-4 flex flex-col gap-1 pb-1">
                  {aboutItems.map((item) => {
                    const isChildActive = item.route === activeRoute;
                    return (
                      <RouteLink
                        key={item.id}

                        aria-current={isChildActive ? 'page' : undefined}
                        route={item.route} anchor={item.anchor} onClick={closeNavigation}
                        className={`text-left px-3 py-2 rounded-lg text-sm transition-colors focus-ring cursor-pointer ${
                          isChildActive
                            ? 'bg-[#E6F5FC] text-[#0095D9] font-semibold'
                            : 'text-[#2A3F54] hover:bg-[#F3F9F7] hover:text-[#0095D9]'
                        }`}
                      >
                        {item.label}
                      </RouteLink>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Mobile Resources Group */}
            <div>
              <button
                type="button"
                aria-expanded={mobileGroupOpen === 'resources'}
                onClick={() =>
                  setMobileGroupOpen((cur) =>
                    cur === 'resources' ? null : 'resources',
                  )
                }
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-[#0C2340] hover:bg-[#F3F9F7] transition-colors focus-ring cursor-pointer"
              >
                <span>{content.nav.resourcesGroupLabel}</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#5A7082] transition-transform duration-150 ${
                    mobileGroupOpen === 'resources' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {mobileGroupOpen === 'resources' && (
                <div data-motion-enter className="ps-4 flex flex-col gap-1 pb-1">
                  {resourceItems.map((item) => {
                    const isChildActive = item.route === activeRoute;
                    return (
                      <RouteLink
                        key={item.id}

                        aria-current={isChildActive ? 'page' : undefined}
                        route={item.route} anchor={item.anchor} onClick={closeNavigation}
                        className={`text-left px-3 py-2 rounded-lg text-sm transition-colors focus-ring cursor-pointer ${
                          isChildActive
                            ? 'bg-[#E6F5FC] text-[#0095D9] font-semibold'
                            : 'text-[#2A3F54] hover:bg-[#F3F9F7] hover:text-[#0095D9]'
                        }`}
                      >
                        {item.label}
                      </RouteLink>
                    );
                  })}
                </div>
              )}
            </div>

            {contactItem && (
              <RouteLink

                route={contactItem.route} anchor={contactItem.anchor} onClick={closeNavigation}
                aria-current={activeRoute === 'contact' ? 'page' : undefined}
                className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors focus-ring cursor-pointer ${
                  activeRoute === 'contact'
                    ? 'bg-[#E6F5FC] text-[#0095D9] font-semibold'
                    : 'text-[#0C2340] hover:bg-[#F3F9F7]'
                }`}
              >
                {contactItem.label}
              </RouteLink>
            )}

            <div className="pt-3 mt-2 border-t border-[#DBE8E2]">
              <a
                href={PLATFORM_LINKS.launchUrl} target="_blank" rel="noopener noreferrer" onClick={closeNavigation}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-[#56B317] hover:bg-[#489912] text-white text-sm font-semibold transition-colors focus-ring cursor-pointer"
              >
                <SatelliteDish className="w-4 h-4" aria-hidden="true" />
                <span>{content.nav.launchPlatform}</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
