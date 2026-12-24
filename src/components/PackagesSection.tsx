import { useEffect, useState } from 'react';
import { Download, Eye, ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import {
  HolidayPackage,
  PACKAGE_REGIONS,
  PACKAGES_BY_REGION,
  PackageRegion,
  REGION_META_MAP,
} from '../data/destinations';
import { DestinationArtwork } from './DestinationArtwork';
import { Reveal } from './Reveal';

interface PackagesSectionProps {
  activeRegion: PackageRegion;
  onRegionChange: (region: PackageRegion) => void;
  onOpenItinerary: (pkg: HolidayPackage, triggerPrint?: boolean) => void;
  onOpenEnquiry: (prefillDestination?: string) => void;
}

const MOBILE_INITIAL_COUNT = 6;

export function PackagesSection({
  activeRegion,
  onRegionChange,
  onOpenItinerary,
  onOpenEnquiry,
}: PackagesSectionProps) {
  const [showAllMobile, setShowAllMobile] = useState(false);

  // Reset mobile expansion cleanly when switching regions
  useEffect(() => {
    setShowAllMobile(false);
  }, [activeRegion]);

  const regionMeta = REGION_META_MAP[activeRegion];
  const packages = PACKAGES_BY_REGION[activeRegion];

  return (
    <section id="destinations" className="border-t border-[#E6DDD0] bg-white py-14 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Heading */}
        <Reveal className="max-w-3xl">
          <p className="text-xs font-medium text-[#B85D3B] sm:text-sm">
            Curated Journeys · 100% Bespoke Private Itineraries
          </p>
          <h2 className="mt-2 font-editorial text-2xl font-semibold leading-tight text-[#122334] sm:text-4xl">
            {regionMeta.heading}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#475569] sm:mt-3 sm:text-base">
            {regionMeta.description}
          </p>
        </Reveal>

        {/* Regional Tabs — Horizontally swipeable on mobile, clean wrapped bar on larger screens */}
        <div
          role="tablist"
          aria-label="Destination Regions"
          className="no-scrollbar -mx-4 mt-6 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:mt-7 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
        >
          {PACKAGE_REGIONS.map((region) => {
            const isActive = activeRegion === region.id;
            return (
              <button
                key={region.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onRegionChange(region.id)}
                className={`min-h-[44px] shrink-0 cursor-pointer rounded-lg border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap sm:rounded-md sm:px-5 sm:text-sm ${
                  isActive
                    ? 'border-[#122334] bg-[#122334] text-white'
                    : 'border-[#E6DDD0] bg-[#FAF7F2] text-[#122334]/80 hover:border-[#C59B43] hover:text-[#122334]'
                }`}
              >
                {region.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Packages Grid — keyed by region so it re-reveals on tab switch */}
        <Reveal key={activeRegion} className="mt-7 grid grid-cols-1 gap-5 sm:mt-9 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {packages.map((pkg, idx) => {
            // On mobile (< sm), keep initial scroll concise unless expanded
            const hiddenOnMobileOnly = !showAllMobile && idx >= MOBILE_INITIAL_COUNT;

            return (
              <article
                key={pkg.id}
                className={`group flex-col overflow-hidden rounded-xl border border-[#E6DDD0] bg-[#FAF7F2]/60 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C59B43] hover:shadow-xl hover:shadow-[#122334]/10 sm:rounded-lg ${
                  hiddenOnMobileOnly ? 'hidden sm:flex' : 'flex'
                }`}
              >
                <div className="relative">
                  <DestinationArtwork
                    title={pkg.name}
                    subtitle={pkg.locationLabel}
                    image={pkg.featuredImage}
                    imageSrcSet={pkg.featuredImageSrcSet}
                    imageAlt={pkg.featuredImageAlt}
                    motif={pkg.artMotif}
                    palette={pkg.palette}
                    className="aspect-[16/10]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#64748B]">
                    <span className="tabular-nums text-[#122334]">
                      {pkg.durationLabel ?? `${pkg.durationDays} Days / ${pkg.durationNights} Nights`}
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
                      <p className="text-xs font-medium text-[#64748B]">
                        100% Customisable Private Journey
                      </p>

                      <button
                        type="button"
                        onClick={() => onOpenItinerary(pkg, true)}
                        title={`Download Sample Itinerary PDF for ${pkg.name}`}
                        className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded px-2 text-xs font-semibold text-[#122334] transition-colors hover:text-[#B85D3B] whitespace-nowrap"
                      >
                        <Download className="h-4 w-4 text-[#C59B43]" aria-hidden="true" />
                        <span>Sample PDF</span>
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
        </Reveal>

        {/* Mobile-only Progressive Disclosure Toggle for smooth thumb browsing */}
        {packages.length > MOBILE_INITIAL_COUNT && (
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
                  <span>Show All {regionMeta.shortLabel} Destinations</span>
                  <ChevronDown className="h-4 w-4 text-[#B85D3B]" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
