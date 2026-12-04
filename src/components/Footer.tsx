import { RouteLink } from './RouteLink';
import { PLATFORM_LINKS } from '../data/platformData';
import { SiteContent } from '../data/content';

interface FooterProps {
  content: SiteContent;
}

export function Footer({ content }: FooterProps) {
  return (
    <footer className="bg-[#094A25] text-white">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          {/* Footer Brand Lockup: Full logo symbol + wordmark */}
          <RouteLink
            route="home"
            className="flex items-center gap-3 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84CC16] rounded-lg cursor-pointer shrink-0"
          >
            <img
              src="/assets/chashma-sar-logo.png"
              alt={content.brand.name}
              className="h-10 w-auto object-contain shrink-0"
            />
            <div>
              <div className="text-base font-bold tracking-wide text-white leading-tight">
                {content.brand.name}
              </div>
              <div className="text-[11px] font-medium text-[#9EE04B] tracking-wider mt-0.5">
                {content.brand.subtitle}
              </div>
            </div>
          </RouteLink>

          {/* Footer Navigation Links */}
          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#E2F0E8]"
          >
            {content.nav.items.map((item) => (
              <RouteLink
                key={item.id}
                route={item.route} anchor={item.anchor}
                className="hover:text-[#9EE04B] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84CC16] rounded cursor-pointer"
              >
                {item.label}
              </RouteLink>
            ))}
          </nav>

          {/* Footer Launch Platform CTA */}
          <a
            href={PLATFORM_LINKS.launchUrl} target="_blank" rel="noopener noreferrer"
            className="px-4 py-2 rounded-lg bg-[#84CC16] hover:bg-[#73B510] text-[#09361B] text-xs font-bold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
          >
            {content.nav.launchPlatform}
          </a>
        </div>

        <div className="mt-6 pt-5 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#C7DFD1]">
          <span>{content.footer.rights}</span>
          <span className="tabular-nums">
            {content.contact.license} · {content.contact.tin}
          </span>
        </div>
      </div>
    </footer>
  );
}
