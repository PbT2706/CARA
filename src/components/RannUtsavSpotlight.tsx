import { ArrowRight, Download, Check } from 'lucide-react';
import { CurrencyCode, formatPriceFromInr } from '../data/currencies';
import { DOMESTIC_PACKAGES, GENERATED_IMAGES, HolidayPackage } from '../data/destinations';

interface RannUtsavSpotlightProps {
  currency: CurrencyCode;
  onOpenEnquiry: (prefillDestination?: string) => void;
  onOpenItinerary: (pkg: HolidayPackage, triggerPrint?: boolean) => void;
}

export function RannUtsavSpotlight({
  currency,
  onOpenEnquiry,
  onOpenItinerary,
}: RannUtsavSpotlightProps) {
  const gujaratPkg = DOMESTIC_PACKAGES[0];

  const homeTurfPoints = [
    'Direct Bhuj-based reservations for official Dhordo Tent City suites & luxury Kutchi Bhungas',
    'Priority Full-Moon & Winter White Desert permit handling with private sunrise/sunset access',
    'Curated visits to authentic Bhujodi weavers, Ajrakhpur block printers & Nirona Rogan masters',
    'Immediate local on-ground support in Kutch with Force Urbania & Innova Hycross fleet',
  ];

  return (
    <section id="rann-utsav" className="bg-[#FAF7F2] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Visual Composition */}
          <div className="flex flex-col gap-4 lg:col-span-6">
            <div className="relative flex-1 overflow-hidden rounded-xl bg-[#122334] min-h-[260px] sm:min-h-[340px] sm:rounded-lg">
              <img
                src={GENERATED_IMAGES.rannTentCity}
                alt="Luxury Kutchi Bhunga suite glowing with lanterns overlooking the desert at twilight"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0C1824]/92 via-[#0C1824]/45 to-transparent p-5 text-[#FAF7F2] sm:p-6">
                <p className="text-xs font-medium text-[#D8B465]">
                  Signature Bhuj Specialty · November to February
                </p>
                <p className="mt-1 font-editorial text-lg font-semibold sm:text-xl">
                  Rann Utsav – Tent City &amp; Kutch Heritage
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 divide-x divide-[#E6DDD0] rounded-xl border border-[#E6DDD0] bg-white px-3 py-3.5 sm:rounded-lg sm:px-4 sm:py-4">
              <div className="pr-2 sm:pr-3">
                <p className="text-[11px] text-[#64748B] sm:text-xs">Tent City</p>
                <p className="mt-0.5 text-xs font-semibold tabular-nums text-[#122334] sm:text-sm">
                  From {formatPriceFromInr(24500, currency)}
                </p>
              </div>
              <div className="px-2 sm:px-3">
                <p className="text-[11px] text-[#64748B] sm:text-xs">Local Office</p>
                <p className="mt-0.5 text-xs font-semibold text-[#122334] sm:text-sm">Bhuj, Kutch</p>
              </div>
              <div className="pl-2 sm:pl-3">
                <p className="text-[11px] text-[#64748B] sm:text-xs">Dining Care</p>
                <p className="mt-0.5 text-xs font-semibold text-[#122334] sm:text-sm">Veg · Jain</p>
              </div>
            </div>
          </div>

          {/* Right Editorial Narrative */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-medium text-[#B85D3B] sm:text-sm">
              Signature Spotlight · Our Home Turf Since 2016
            </p>
            <h2 className="mt-2.5 font-editorial text-2xl font-semibold leading-tight text-[#122334] sm:mt-3 sm:text-4xl">
              Experience Rann Utsav &amp; Kutch With Local Insiders Who Call Bhuj Home
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#334155] sm:mt-5 sm:text-base">
              While most agencies arrange Kutch remotely from metro cities, Cara Tours &amp; Travels
              has operated out of Bhuj since 2016. When your family arrives for the White Desert
              festival, our own coordinators greet you at Bhuj Airport, secure preferred Dhordo Tent
              City or boutique Bhunga suites, and craft an intimate journey through Kutch’s royal
              palaces, Mandvi coastline, and centuries-old artisan villages.
            </p>

            <ul className="mt-5 space-y-3 border-t border-[#E6DDD0] pt-5 sm:mt-6 sm:pt-6">
              {homeTurfPoints.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-[#1E293B]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B43]" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <button
                type="button"
                onClick={() => onOpenEnquiry('Rann Utsav – Tent City & Kutch Heritage')}
                className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#122334] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1B334B] active:scale-[0.99] whitespace-nowrap sm:w-auto sm:rounded"
              >
                <span>Plan Rann Utsav Stay</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onOpenItinerary(gujaratPkg, false)}
                className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#122334]/25 bg-white px-5 py-3 text-sm font-semibold text-[#122334] transition-colors hover:border-[#C59B43] hover:bg-[#FAF7F2] whitespace-nowrap sm:w-auto sm:rounded"
              >
                <Download className="h-4 w-4 text-[#B85D3B]" aria-hidden="true" />
                <span>Sample Kutch Itinerary (PDF)</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
