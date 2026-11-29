import { useEffect, useState } from 'react';
import { Menu, X, MessageCircle, Globe, ChevronRight } from 'lucide-react';
import { CURRENCIES, CurrencyCode } from '../data/currencies';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { PackageRegion } from '../data/destinations';

interface HeaderProps {
  currency: CurrencyCode;
  onCurrencyChange: (code: CurrencyCode) => void;
  onOpenEnquiry: (prefillDestination?: string) => void;
  onNavigateRegion: (region: PackageRegion) => void;
}

export function Header({
  currency,
  onCurrencyChange,
  onOpenEnquiry,
  onNavigateRegion,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

  const handleRegionClick = (region: PackageRegion) => {
    setMobileMenuOpen(false);
    onNavigateRegion(region);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6DDD0] bg-[#FAF7F2]/95 backdrop-blur-md">
      {/* Top Utility Bar — desktop & tablet only to preserve mobile 15% sticky viewport cap */}
      <div className="hidden border-b border-[#1B334B] bg-[#122334] text-[#FAF7F2] md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-2 text-xs">
          <div className="flex items-center gap-3 text-[#FAF7F2]/85">
            <span className="whitespace-nowrap">Trusted by Global Travelers Since 2016</span>
            <span aria-hidden="true" className="text-[#C59B43]">·</span>
            <span className="whitespace-nowrap">Bhuj, Gujarat, India</span>
          </div>

          <div className="flex items-center gap-5 shrink-0">
            <div className="flex items-center gap-2">
              <Globe className="h-3.5 w-3.5 text-[#C59B43]" aria-hidden="true" />
              <div className="flex items-center gap-1" role="group" aria-label="Currency selector">
                {CURRENCIES.map((c) => {
                  const active = c.code === currency;
                  return (
                    <button
                      key={c.code}
                      type="button"
                      onClick={() => onCurrencyChange(c.code)}
                      className={`cursor-pointer rounded px-2 py-0.5 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#C59B43] text-[#122334]'
                          : 'text-[#FAF7F2]/75 hover:text-white'
                      }`}
                    >
                      {c.code}
                    </button>
                  );
                })}
              </div>
            </div>

            <span aria-hidden="true" className="h-3.5 w-px bg-[#FAF7F2]/20" />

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
          className="hidden items-center gap-5 text-sm font-medium text-[#122334]/80 xl:flex xl:gap-6"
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
          <button
            type="button"
            onClick={() => handleRegionClick('international')}
            className="cursor-pointer whitespace-nowrap shrink-0 transition-colors hover:text-[#B85D3B]"
          >
            International
          </button>
          <a href="#rann-utsav" className="whitespace-nowrap shrink-0 transition-colors hover:text-[#B85D3B]">
            Rann Utsav
          </a>
          <a href="#services" className="whitespace-nowrap shrink-0 transition-colors hover:text-[#B85D3B]">
            Services
          </a>
          <a href="#stories" className="whitespace-nowrap shrink-0 transition-colors hover:text-[#B85D3B]">
            Traveler Stories
          </a>
          <a href="#contact" className="whitespace-nowrap shrink-0 transition-colors hover:text-[#B85D3B]">
            Contact
          </a>
        </nav>

        {/* Zone 3: Mobile Currency Selector + Primary CTA + 44px Touch Menu Trigger */}
        <div className="flex items-center gap-2 shrink-0 sm:gap-3">
          <select
            aria-label="Select display currency"
            value={currency}
            onChange={(e) => onCurrencyChange(e.target.value as CurrencyCode)}
            className="min-h-[40px] rounded border border-[#D6CBB8] bg-white px-2 py-1 text-xs font-semibold text-[#122334] md:hidden"
          >
            {CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.code} {c.symbol}
              </option>
            ))}
          </select>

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
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded border border-[#E6DDD0] bg-white text-[#122334] active:scale-95 xl:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Full-Height Touch-Optimized Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="max-h-[calc(100dvh-3.5rem)] overflow-y-auto border-t border-[#E6DDD0] bg-[#FAF7F2] px-4 pb-8 pt-4 shadow-xl sm:px-6 xl:hidden">
          <p className="text-[11px] font-medium text-[#64748B]">
            Trusted by Global Travelers Since 2016 · Bhuj, Gujarat
          </p>

          {/* Touch-friendly Currency Switcher Grid */}
          <div className="mt-3 rounded-lg border border-[#E6DDD0] bg-white p-3 md:hidden">
            <p className="text-[11px] font-semibold text-[#64748B]">Display Prices In</p>
            <div className="mt-2 grid grid-cols-3 gap-1.5">
              {CURRENCIES.map((c) => {
                const active = c.code === currency;
                return (
                  <button
                    key={c.code}
                    type="button"
                    onClick={() => onCurrencyChange(c.code)}
                    className={`min-h-[40px] cursor-pointer rounded text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-[#122334] text-white'
                        : 'border border-[#E6DDD0] bg-[#FAF7F2] text-[#122334]'
                    }`}
                  >
                    {c.code} ({c.symbol})
                  </button>
                );
              })}
            </div>
          </div>

          <nav aria-label="Mobile Navigation" className="mt-4 divide-y divide-[#E6DDD0]">
            {[
              { label: 'Home', href: '#home' },
              { label: 'About Us & Philosophy', href: '#about' },
              { label: 'Rann Utsav & Kutch Spotlight', href: '#rann-utsav' },
              { label: 'Our 19 Travel Services', href: '#services' },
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
            <button
              type="button"
              onClick={() => handleRegionClick('domestic')}
              className="flex min-h-[48px] w-full cursor-pointer items-center justify-between text-left text-base font-medium text-[#122334] active:text-[#B85D3B]"
            >
              <span>India Holidays (21 Destinations)</span>
              <ChevronRight className="h-4 w-4 text-[#C59B43]" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleRegionClick('international')}
              className="flex min-h-[48px] w-full cursor-pointer items-center justify-between text-left text-base font-medium text-[#122334] active:text-[#B85D3B]"
            >
              <span>International Holidays (16 Destinations)</span>
              <ChevronRight className="h-4 w-4 text-[#C59B43]" aria-hidden="true" />
            </button>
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
