import type { MouseEvent } from 'react';
import { ArrowUp, ExternalLink } from 'lucide-react';
import { HOTEL_CONFIG, NAV_ITEMS } from '../config/hotel';
import { useSmoothScroll } from './SmoothScrollProvider';

export function Footer() {
  const { scrollToTarget } = useSmoothScroll();

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    scrollToTarget(href);
  };

  return (
    <footer className="bg-[#183D35] text-[#F8F6F0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-[#F8F6F0]/15">
          {/* Brand summary */}
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, '#home')}
              className="font-serif text-3xl font-medium tracking-tight text-white inline-block mb-4 hover:opacity-85 transition-opacity"
            >
              {HOTEL_CONFIG.name}
            </a>
            <p className="text-sm leading-relaxed text-[#E9E1D3]/85 max-w-sm">
              Welcoming hospitality and comfortable accommodation near AMU Gate
              in Aligarh, Uttar Pradesh.
            </p>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-sans font-medium tracking-[0.18em] uppercase text-[#A8B5A0] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className="text-[#F8F6F0]/85 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact details */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-sans font-medium tracking-[0.18em] uppercase text-[#A8B5A0] mb-4">
              Contact &amp; Location
            </h3>
            <div className="space-y-2.5 text-sm text-[#F8F6F0]/85">
              <p>{HOTEL_CONFIG.landmark}</p>
              <p>{HOTEL_CONFIG.contact.phoneDisplay}</p>
              <p>{HOTEL_CONFIG.contact.emailDisplay}</p>
              <a
                href={HOTEL_CONFIG.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 pt-2 text-[#E9E1D3] hover:text-white underline underline-offset-4 transition-colors"
              >
                View on Google Maps
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-[#E9E1D3]/75">
          <p>© 2026 Hotel Gulmarg. All Rights Reserved.</p>
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="inline-flex items-center gap-1.5 text-[#E9E1D3]/85 hover:text-white transition-colors self-start sm:self-auto"
          >
            Back to top
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
