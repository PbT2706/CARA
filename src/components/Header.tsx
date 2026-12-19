import { useEffect, useRef, useState } from 'react';
import { Menu, X, MessageCircle, ChevronRight, ChevronDown } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { PACKAGE_REGIONS, PackageRegion } from '../data/destinations';

interface HeaderProps {
  onOpenEnquiry: (prefillDestination?: string) => void;
  onNavigateRegion: (region: PackageRegion) => void;
}

const OVERSEAS_REGIONS = PACKAGE_REGIONS.filter((region) => region.id !== 'domestic');

export function Header({
  onOpenEnquiry,
  onNavigateRegion,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [regionsMenuOpen, setRegionsMenuOpen] = useState(false);
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const moreDropdownRef = useRef<HTMLDivElement | null>(null);

  // Subtle elevation once the page is scrolled past the hero top
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock background scroll when mobile drawer is open
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileMenuOpen]);

  // Auto-close the mobile drawer once the viewport reaches the lg nav breakpoint
  // so the background scroll-lock is never left stuck on a resized/rotated laptop.
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const mql = window.matchMedia('(min-width: 1024px)');
    const handleChange = () => {
      if (mql.matches) setMobileMenuOpen(false);
    };
    handleChange();
    mql.addEventListener('change', handleChange);
    return () => mql.removeEventListener('change', handleChange);
  }, [mobileMenuOpen]);

  // Close desktop regions dropdown on outside click or Escape
  useEffect(() => {
    if (!regionsMenuOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setRegionsMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setRegionsMenuOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [regionsMenuOpen]);

  // Close the "More" dropdown on outside click or Escape
  useEffect(() => {
    if (!moreMenuOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (moreDropdownRef.current && !moreDropdownRef.current.contains(e.target as Node)) {
        setMoreMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMoreMenuOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [moreMenuOpen]);

  const handleRegionClick = (region: PackageRegion) => {
    setMobileMenuOpen(false);
    setRegionsMenuOpen(false);
    onNavigateRegion(region);
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b border-[#E6DDD0] bg-[#FAF7F2]/95 backdrop-blur-md transition-shadow duration-300 ${
        scrolled ? 'shadow-lg shadow-[#122334]/5' : ''
      }`}
    >
      {/* Top Utility Bar — desktop & tablet only to preserve mobile 15% sticky viewport cap */}
      <div className="hidden border-b border-[#1B334B] bg-[#122334] text-[#FAF7F2] md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-2 text-xs">
          <div className="flex items-center gap-3 text-[#FAF7F2]/85">
            <span className="whitespace-nowrap">Trusted by Global Travelers Since 2016</span>
            <span aria-hidden="true" className="text-[#C59B43]">·</span>
            <span className="whitespace-nowrap">Bhuj, Gujarat, India</span>
          </div>

          <div className="flex items-center gap-5 shrink-0">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-[#D8B465] transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>24/7 WhatsApp Desk</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Row — compact 56px height on mobile */}
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:h-16 sm:gap-6 sm:px-6 lg:h-[72px]">
        {/* Zone 1: Single-line editorial Brand Wordmark */}
        <a
          href="#home"
          className="font-editorial text-lg font-semibold tracking-tight text-[#122334] whitespace-nowrap shrink-0 sm:text-2xl"
        >
          Cara Tours &amp; Travels
        </a>

        {/* Zone 2: Clean single-line text links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-4 text-sm font-medium text-[#122334]/80 lg:flex xl:gap-6"
        >
          <a href="#home" className="whitespace-nowrap shrink-0 transition-colors hover:text-[#B85D3B]">
            Home
          </a>
          <a href="#about" className="whitespace-nowrap shrink-0 transition-colors hover:text-[#B85D3B]">
            About Us
          </a>
          <button
            type="button"
            onClick={() => handleRegionClick('domestic')}
            className="cursor-pointer whitespace-nowrap shrink-0 transition-colors hover:text-[#B85D3B]"
          >
            India Holidays
          </button>

          {/* Overseas Regions Dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setRegionsMenuOpen((prev) => !prev)}
              aria-expanded={regionsMenuOpen}
              aria-haspopup="menu"
              className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#B85D3B]"
            >
              <span>World Regions</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  regionsMenuOpen ? 'rotate-180 text-[#B85D3B]' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {regionsMenuOpen && (
              <div
                role="menu"
                className="absolute left-0 top-full mt-3 w-60 rounded-lg border border-[#E6DDD0] bg-white p-1.5 shadow-xl"
              >
                {OVERSEAS_REGIONS.map((region) => (
                  <button
                    key={region.id}
                    type="button"
                    role="menuitem"
                    onClick={() => handleRegionClick(region.id)}
                    className="flex w-full cursor-pointer items-center justify-between rounded-md px-3 py-2.5 text-left text-sm font-medium text-[#122334] transition-colors hover:bg-[#FAF7F2] hover:text-[#B85D3B]"
                  >
                    <span>{region.tabLabel}</span>
                    <ChevronRight className="h-3.5 w-3.5 text-[#C59B43]" aria-hidden="true" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <a href="#services" className="whitespace-nowrap shrink-0 transition-colors hover:text-[#B85D3B]">
            Services
          </a>

          {/* "More" dropdown — keeps the desktop bar lean while every section stays reachable */}
          <div ref={moreDropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setMoreMenuOpen((prev) => !prev)}
              aria-expanded={moreMenuOpen}
              aria-haspopup="menu"
              className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#B85D3B]"
            >
              <span>More</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  moreMenuOpen ? 'rotate-180 text-[#B85D3B]' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {moreMenuOpen && (
              <div
                role="menu"
                className="absolute left-0 top-full mt-3 w-56 rounded-lg border border-[#E6DDD0] bg-white p-1.5 shadow-xl"
              >
                {[
                  { label: 'Special Experiences', href: '#special-experiences' },
                  { label: 'Car Rental', href: '#fleet' },
                  { label: 'Traveler Stories', href: '#stories' },
                ].map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    role="menuitem"
                    onClick={() => setMoreMenuOpen(false)}
                    className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-left text-sm font-medium text-[#122334] transition-colors hover:bg-[#FAF7F2] hover:text-[#B85D3B]"
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="h-3.5 w-3.5 text-[#C59B43]" aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>

          <a href="#contact" className="whitespace-nowrap shrink-0 transition-colors hover:text-[#B85D3B]">
            Contact
          </a>
        </nav>

        {/* Zone 3: Primary CTA + 44px Touch Menu Trigger */}
        <div className="flex items-center gap-2 shrink-0 sm:gap-3">
          <button
            type="button"
            onClick={() => onOpenEnquiry()}
            className="hidden cursor-pointer rounded bg-[#B85D3B] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#9E4B2D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#122334] whitespace-nowrap shrink-0 sm:inline-flex"
          >
            Plan Custom Trip
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded border border-[#E6DDD0] bg-white text-[#122334] active:scale-95 lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Full-Height Touch-Optimized Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="max-h-[calc(100dvh-3.5rem)] overflow-y-auto border-t border-[#E6DDD0] bg-[#FAF7F2] px-4 pb-8 pt-4 shadow-xl sm:px-6 lg:hidden">
          <p className="text-[11px] font-medium text-[#64748B]">
            Trusted by Global Travelers Since 2016 · Bhuj, Gujarat
          </p>

          <nav aria-label="Mobile Navigation" className="mt-3 divide-y divide-[#E6DDD0]">
            {[
              { label: 'Home', href: '#home' },
              { label: 'About Us & Philosophy', href: '#about' },
              { label: 'Special Holiday Experiences', href: '#special-experiences' },
              { label: 'Car Rental & Luxury Vehicles', href: '#fleet' },
              { label: 'Our Travel Services', href: '#services' },
              { label: 'Traveler Stories & Reviews', href: '#stories' },
              { label: 'Contact & Bhuj Office Map', href: '#contact' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[48px] items-center justify-between text-base font-medium text-[#122334] active:text-[#B85D3B]"
              >
                <span>{item.label}</span>
                <ChevronRight className="h-4 w-4 text-[#C59B43]" aria-hidden="true" />
              </a>
            ))}
            {PACKAGE_REGIONS.map((region) => (
              <button
                key={region.id}
                type="button"
                onClick={() => handleRegionClick(region.id)}
                className="flex min-h-[48px] w-full cursor-pointer items-center justify-between text-left text-base font-medium text-[#122334] active:text-[#B85D3B]"
              >
                <span>{region.tabLabel}</span>
                <ChevronRight className="h-4 w-4 text-[#C59B43]" aria-hidden="true" />
              </button>
            ))}
          </nav>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenEnquiry();
              }}
              className="flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-lg bg-[#B85D3B] px-5 text-sm font-semibold text-white active:scale-[0.99]"
            >
              Plan Custom Trip
            </button>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg border border-[#122334] bg-white px-5 text-sm font-semibold text-[#122334]"
            >
              <MessageCircle className="h-4 w-4 text-[#1E7E48]" />
              <span>WhatsApp Bhuj Desk</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
