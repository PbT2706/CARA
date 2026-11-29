import { useEffect, useMemo, useState } from 'react';
import { Search, Download, Eye, ArrowUpRight, RotateCcw, ChevronDown, ChevronUp } from 'lucide-react';
import {
  DOMESTIC_PACKAGES,
  INTERNATIONAL_PACKAGES,
  TRAVEL_THEMES,
  DurationBucket,
  HolidayPackage,
  PackageRegion,
  TravelTheme,
} from '../data/destinations';
import { CurrencyCode, formatPriceFromInr } from '../data/currencies';
import { DestinationArtwork } from './DestinationArtwork';

interface PackagesSectionProps {
  currency: CurrencyCode;
  activeRegion: PackageRegion;
  onRegionChange: (region: PackageRegion) => void;
  onOpenItinerary: (pkg: HolidayPackage, triggerPrint?: boolean) => void;
  onOpenEnquiry: (prefillDestination?: string) => void;
}

const MOBILE_INITIAL_COUNT = 6;

export function PackagesSection({
  currency,
  activeRegion,
  onRegionChange,
  onOpenItinerary,
  onOpenEnquiry,
}: PackagesSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTheme, setSelectedTheme] = useState<TravelTheme | 'All'>('All');
  const [selectedDuration, setSelectedDuration] = useState<DurationBucket | 'all'>('all');
  const [showAllMobile, setShowAllMobile] = useState(false);

  // Reset mobile expansion cleanly when switching regions
  useEffect(() => {
    setShowAllMobile(false);
  }, [activeRegion]);

  const sourceList = activeRegion === 'domestic' ? DOMESTIC_PACKAGES : INTERNATIONAL_PACKAGES;

  const filteredPackages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return sourceList.filter((pkg) => {
      const matchesQuery =
        !q ||
        pkg.name.toLowerCase().includes(q) ||
        pkg.locationLabel.toLowerCase().includes(q) ||
        pkg.tagline.toLowerCase().includes(q);
      const matchesTheme = selectedTheme === 'All' || pkg.themes.includes(selectedTheme);
      const matchesDuration =
        selectedDuration === 'all' || pkg.durationBucket === selectedDuration;
      return matchesQuery && matchesTheme && matchesDuration;
    });
  }, [sourceList, searchQuery, selectedTheme, selectedDuration]);

  const hasActiveFilters =
    searchQuery.trim() !== '' || selectedTheme !== 'All' || selectedDuration !== 'all';

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedTheme('All');
    setSelectedDuration('all');
  };

  return (
    <section id="destinations" className="border-t border-[#E6DDD0] bg-white py-14 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Heading & Region Switcher */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#B85D3B] sm:text-sm">
              Curated Journeys · Transparent Multi-Currency Estimates ({currency})
            </p>
            <h2 className="mt-2 font-editorial text-2xl font-semibold leading-tight text-[#122334] sm:text-4xl">
              {activeRegion === 'domestic'
                ? 'Domestic Holiday Packages — Discover India'
                : 'International Holiday Packages — Explore Worldwide'}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#475569] sm:mt-3 sm:text-base">
              {activeRegion === 'domestic'
                ? 'All 21 iconic Indian circuits crafted privately with vetted hotels, Force Urbania or Innova transport, and unhurried pacing for overseas guests.'
                : 'All 16 curated overseas holidays designed for Indian and NRI families with seamless transfers, vetted stays, and dietary comfort.'}
            </p>
          </div>

          {/* Primary Domestic / International Segmented Control — full-width 2-col on mobile */}
          <div
            role="tablist"
            aria-label="Destination Region"
            className="grid w-full grid-cols-2 rounded-xl border border-[#E6DDD0] bg-[#FAF7F2] p-1 lg:inline-flex lg:w-auto lg:rounded-lg"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeRegion === 'domestic'}
              onClick={() => onRegionChange('domestic')}
              className={`min-h-[44px] cursor-pointer rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap sm:px-5 sm:text-sm lg:rounded-md ${
                activeRegion === 'domestic'
                  ? 'bg-[#122334] text-white'
                  : 'text-[#122334]/75 hover:text-[#122334]'
              }`}
            >
              Domestic India ({DOMESTIC_PACKAGES.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeRegion === 'international'}
              onClick={() => onRegionChange('international')}
              className={`min-h-[44px] cursor-pointer rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap sm:px-5 sm:text-sm lg:rounded-md ${
                activeRegion === 'international'
                  ? 'bg-[#122334] text-white'
                  : 'text-[#122334]/75 hover:text-[#122334]'
              }`}
            >
              International ({INTERNATIONAL_PACKAGES.length})
            </button>
          </div>
        </div>

        {/* Mobile-Optimized Interactive Filter Bar */}
        <div className="mt-6 rounded-xl border border-[#E6DDD0] bg-[#FAF7F2] p-4 sm:mt-8 sm:rounded-lg sm:p-5">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:gap-4">
            {/* Search by destination — 16px on mobile prevents iOS Safari auto-zoom */}
            <div className="relative md:col-span-5">
              <label htmlFor="destination-search" className="sr-only">
                Search destination
              </label>
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                aria-hidden="true"
              />
              <input
                id="destination-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  activeRegion === 'domestic'
                    ? 'Search Gujarat, Rajasthan, Ladakh...'
                    : 'Search Dubai, Maldives, Bali, Africa...'
                }
                className="min-h-[44px] w-full rounded-lg border border-[#D6CBB8] bg-white py-2.5 pl-10 pr-4 text-base text-[#122334] placeholder:text-[#64748B] focus:border-[#C59B43] focus:outline-none sm:rounded sm:text-sm"
              />
            </div>

            {/* Duration Filter */}
            <div className="md:col-span-4">
              <label htmlFor="duration-filter" className="sr-only">
                Trip duration
              </label>
              <select
                id="duration-filter"
                value={selectedDuration}
                onChange={(e) => setSelectedDuration(e.target.value as DurationBucket | 'all')}
                className="min-h-[44px] w-full rounded-lg border border-[#D6CBB8] bg-white px-3.5 py-2.5 text-base text-[#122334] focus:border-[#C59B43] focus:outline-none sm:rounded sm:text-sm"
              >
                <option value="all">Any Duration</option>
                <option value="short">Short Escape (3–5 Days)</option>
                <option value="classic">Classic Journey (6–8 Days)</option>
                <option value="grand">Grand Tour (9+ Days)</option>
              </select>
            </div>

            {/* Count & Reset */}
            <div className="flex items-center justify-between md:col-span-3 md:justify-end md:gap-4">
              <p className="text-xs font-medium tabular-nums text-[#475569]">
                Showing {filteredPackages.length} of {sourceList.length} destinations
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 px-2 text-xs font-semibold text-[#B85D3B] hover:underline whitespace-nowrap"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Reset
                </button>
              )}
            </div>
          </div>

          {/* Horizontal Swipeable Travel Theme Bar on Mobile, Multi-line wrap on sm+ */}
          <div className="mt-3.5 border-t border-[#E6DDD0] pt-3.5 sm:mt-4 sm:pt-4">
            <div className="no-scrollbar -mx-1 flex flex-nowrap items-center gap-2 overflow-x-auto px-1 pb-0.5 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
              <span className="mr-1 shrink-0 text-xs font-medium text-[#64748B]">Style:</span>
              <button
                type="button"
                onClick={() => setSelectedTheme('All')}
                className={`min-h-[40px] cursor-pointer rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 sm:min-h-[34px] sm:rounded sm:py-1.5 ${
                  selectedTheme === 'All'
                    ? 'bg-[#122334] text-white'
                    : 'border border-[#E6DDD0] bg-white text-[#334155] hover:border-[#C59B43]'
                }`}
              >
                All Themes
              </button>
              {TRAVEL_THEMES.map((theme) => (
                <button
                  key={theme}
                  type="button"
                  onClick={() => setSelectedTheme(theme)}
                  className={`min-h-[40px] cursor-pointer rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 sm:min-h-[34px] sm:rounded sm:py-1.5 ${
                    selectedTheme === theme
                      ? 'bg-[#122334] text-white'
                      : 'border border-[#E6DDD0] bg-white text-[#334155] hover:border-[#C59B43]'
                  }`}
                >
                  {theme}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Packages Grid */}
        {filteredPackages.length === 0 ? (
          <div className="mt-8 rounded-xl border border-[#E6DDD0] bg-[#FAF7F2] px-6 py-12 text-center sm:mt-10 sm:rounded-lg">
            <h3 className="font-editorial text-2xl font-semibold text-[#122334]">
              No matching itineraries found
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#475569]">
              Every journey at Cara Tours &amp; Travels is 100% customisable. Clear your filters or
              tell our Bhuj desk your exact dream route.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={resetFilters}
                className="min-h-[48px] cursor-pointer rounded-lg border border-[#122334] px-5 py-2.5 text-sm font-semibold text-[#122334] hover:bg-white sm:rounded"
              >
                Show All {activeRegion === 'domestic' ? 'India' : 'International'} Packages
              </button>
              <button
                type="button"
                onClick={() => onOpenEnquiry(searchQuery || undefined)}
                className="min-h-[48px] cursor-pointer rounded-lg bg-[#B85D3B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#9E4B2D] sm:rounded"
              >
                Request Custom Itinerary
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {filteredPackages.map((pkg, idx) => {
                // On mobile (< sm), keep initial scroll concise unless expanded or actively filtering
                const hiddenOnMobileOnly =
                  !showAllMobile && !hasActiveFilters && idx >= MOBILE_INITIAL_COUNT;

                return (
                  <article
                    key={pkg.id}
                    className={`group flex-col overflow-hidden rounded-xl border border-[#E6DDD0] bg-[#FAF7F2]/60 transition-colors duration-200 hover:border-[#C59B43] sm:rounded-lg ${
                      hiddenOnMobileOnly ? 'hidden sm:flex' : 'flex'
                    }`}
                  >
                    <div className="relative">
                      <DestinationArtwork
                        title={pkg.name}
                        subtitle={pkg.locationLabel}
                        image={pkg.featuredImage}
                        motif={pkg.artMotif}
                        palette={pkg.palette}
                        className="aspect-[16/10]"
                      />
                    </div>

                    <div className="flex flex-1 flex-col p-4 sm:p-5">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#64748B]">
                        <span className="tabular-nums text-[#122334]">
                          {pkg.durationDays} Days / {pkg.durationNights} Nights
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{pkg.bestSeason}</span>
                      </div>

                      <h3 className="mt-1.5 font-editorial text-xl font-semibold text-[#122334] sm:mt-2 sm:text-2xl">
                        {pkg.name}
                      </h3>

                      <p className="mt-1.5 text-sm leading-relaxed text-[#475569] sm:mt-2">
                        {pkg.tagline}
                      </p>

                      <p className="mt-2.5 text-xs text-[#64748B] sm:mt-3">
                        {pkg.themes.slice(0, 4).join(' · ')}
                      </p>

                      <div className="mt-auto pt-4 sm:pt-5">
                        <div className="flex items-center justify-between border-t border-[#E6DDD0] pt-3.5 sm:pt-4">
                          <div>
                            <p className="text-[11px] font-medium text-[#64748B]">
                              Private journey from
                            </p>
                            <p className="text-lg font-bold tabular-nums text-[#122334]">
                              {formatPriceFromInr(pkg.basePriceInr, currency)}
                              <span className="ml-1 text-xs font-normal text-[#64748B]">
                                / person
                              </span>
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => onOpenItinerary(pkg, true)}
                            title={`Download Sample Itinerary PDF for ${pkg.name}`}
                            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded px-2 text-xs font-semibold text-[#122334] transition-colors hover:text-[#B85D3B] whitespace-nowrap"
                          >
                            <Download className="h-4 w-4 text-[#C59B43]" aria-hidden="true" />
                            <span>PDF</span>
                          </button>
                        </div>

                        <div className="mt-3.5 grid grid-cols-2 gap-2.5 sm:mt-4">
                          <button
                            type="button"
                            onClick={() => onOpenItinerary(pkg, false)}
                            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#122334]/20 bg-white px-3 py-2.5 text-xs font-semibold text-[#122334] transition-colors hover:border-[#122334] active:scale-[0.98] whitespace-nowrap sm:rounded"
                          >
                            <Eye className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                            <span>Itinerary</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => onOpenEnquiry(pkg.name)}
                            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#B85D3B] px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#9E4B2D] active:scale-[0.98] whitespace-nowrap sm:rounded"
                          >
                            <span>Enquire</span>
                            <ArrowUpRight className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Mobile-only Progressive Disclosure Toggle for smooth thumb browsing */}
            {!hasActiveFilters && filteredPackages.length > MOBILE_INITIAL_COUNT && (
              <div className="mt-6 sm:hidden">
                <button
                  type="button"
                  onClick={() => setShowAllMobile((prev) => !prev)}
                  className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#122334]/25 bg-[#FAF7F2] px-5 text-sm font-semibold text-[#122334] active:scale-[0.99]"
                >
                  {showAllMobile ? (
                    <>
                      <span>Show Fewer Destinations</span>
                      <ChevronUp className="h-4 w-4 text-[#B85D3B]" />
                    </>
                  ) : (
                    <>
                      <span>
                        Show All {filteredPackages.length}{' '}
                        {activeRegion === 'domestic' ? 'India' : 'International'} Destinations (
                        {filteredPackages.length - MOBILE_INITIAL_COUNT} more)
                      </span>
                      <ChevronDown className="h-4 w-4 text-[#B85D3B]" />
                    </>
                  )}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
