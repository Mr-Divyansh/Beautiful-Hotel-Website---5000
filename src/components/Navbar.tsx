import { useEffect, useState, type MouseEvent } from 'react';
import { Menu, X } from 'lucide-react';
import { HOTEL_CONFIG, NAV_ITEMS } from '../config/hotel';
import { useSmoothScroll } from './SmoothScrollProvider';

interface NavbarProps {
  onEnquireClick: (presetMessage?: string) => void;
}

export function Navbar({ onEnquireClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('home');
  const { scrollToTarget, pauseScroll, resumeScroll } = useSmoothScroll();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track active section cleanly via IntersectionObserver
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.href.replace('#', ''));
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  // Lock page scroll while mobile drawer is open
  useEffect(() => {
    if (!menuOpen) return;
    pauseScroll();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      resumeScroll();
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen, pauseScroll, resumeScroll]);

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    scrollToTarget(href);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'bg-[#F8F6F0]/95 backdrop-blur-md border-b border-[#E9E1D3] text-[#183D35] shadow-[0_2px_18px_rgba(24,61,53,0.06)]'
          : 'bg-transparent text-[#F8F6F0]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-16 lg:h-20 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="font-serif text-[1.45rem] sm:text-2xl lg:text-[1.65rem] font-semibold tracking-tight whitespace-nowrap shrink-0 transition-opacity hover:opacity-80"
        >
          {HOTEL_CONFIG.name}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const id = item.href.replace('#', '');
            const isActive = activeId === id;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'true' : undefined}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`text-sm font-medium whitespace-nowrap shrink-0 relative py-1 transition-colors after:absolute after:left-0 after:bottom-0 after:h-px after:transition-all after:duration-200 ${
                  isActive ? 'after:w-full' : 'after:w-0 hover:after:w-full'
                } ${
                  scrolled
                    ? isActive
                      ? 'text-[#183D35] after:bg-[#183D35]'
                      : 'text-[#242824]/75 hover:text-[#183D35] after:bg-[#183D35]'
                    : isActive
                    ? 'text-white after:bg-[#F8F6F0]'
                    : 'text-[#F8F6F0]/85 hover:text-white after:bg-[#F8F6F0]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onEnquireClick();
            }}
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-md text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
              scrolled || menuOpen
                ? 'bg-[#183D35] text-[#F8F6F0] hover:bg-[#112D27]'
                : 'bg-[#F8F6F0] text-[#183D35] hover:bg-[#E9E1D3]'
            }`}
          >
            Enquire Now
          </button>

          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md transition-colors cursor-pointer ${
              scrolled || menuOpen
                ? 'text-[#183D35] hover:bg-[#E9E1D3]/70'
                : 'text-[#F8F6F0] hover:bg-white/15'
            }`}
          >
            {menuOpen ? (
              <X className="w-6 h-6 stroke-[1.75]" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6 stroke-[1.75]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Menu */}
      <div
        id="mobile-nav-drawer"
        className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-out bg-[#F8F6F0] border-b border-[#E9E1D3] ${
          menuOpen
            ? 'max-h-[520px] opacity-100'
            : 'max-h-0 opacity-0 pointer-events-none border-b-0'
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="px-6 py-5 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const id = item.href.replace('#', '');
            const isActive = activeId === id;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'true' : undefined}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`min-h-[44px] flex items-center text-base font-medium border-b border-[#E9E1D3]/70 last:border-b-0 transition-colors ${
                  isActive
                    ? 'text-[#183D35] font-semibold'
                    : 'text-[#242824]/85 hover:text-[#183D35]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onEnquireClick();
            }}
            className="mt-4 w-full min-h-[46px] py-3 px-5 rounded-md bg-[#183D35] text-[#F8F6F0] text-sm font-medium hover:bg-[#112D27] transition-colors cursor-pointer"
          >
            Enquire Now
          </button>
        </nav>
      </div>
    </header>
  );
}
