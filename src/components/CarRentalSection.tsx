import { useState } from 'react';
import { ArrowUpRight, Car, Check, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { Reveal } from './Reveal';
import fleetCarRentalImg from '../assets/images/fleet_car_rental_1797072521653.jpg';
import fleetTempoTravellerImg from '../assets/images/fleet_tempo_traveller_1797072522652.jpg';
import fleetUrbaniaVanImg from '../assets/images/fleet_urbania_van_1797072524246.jpg';
import fleetSelfDriveImg from '../assets/images/fleet_self_drive_1797072524007.jpg';

interface CarRentalSectionProps {
  onOpenEnquiry: (prefillDestination?: string) => void;
}

interface FleetCategory {
  id: string;
  index: string;
  title: string;
  metaLabel: string;
  summary: string;
  image: string;
  imageAlt: string;
  options: string[];
  enquiryLabel: string;
  whatsappText: string;
}

const FLEET_CATEGORIES: FleetCategory[] = [
  {
    id: 'car-rental-hire',
    index: '01',
    title: 'Car Rental / Car Hire',
    metaLabel: 'Chauffeur-Driven · Local, Outstation & Airport',
    summary:
      'Immaculate air-conditioned sedans, executive SUVs, and Toyota Innova Crysta vehicles driven by courteous, route-experienced chauffeurs.',
    image: fleetCarRentalImg,
    imageAlt: 'White Toyota Innova Crysta and executive sedan parked at a heritage courtyard',
    options: [
      'Sedan Cars',
      'Premium SUVs',
      'Innova / Innova Crysta',
      'Local and Outstation Transfers',
      'Airport Transfers',
    ],
    enquiryLabel: 'Car Rental / Car Hire (Sedan, SUV, Innova Crysta)',
    whatsappText:
      'Hello Cara Tours & Travels, I would like to enquire about Car Rental / Car Hire (Sedan, Premium SUV, or Innova Crysta) for my upcoming trip.',
  },
  {
    id: 'luxury-tempo-travellers',
    index: '02',
    title: 'Luxury Tempo Travellers',
    metaLabel: 'Plush Group Seating · Extended Family & Tours',
    summary:
      'Spacious wide-body cabin coaches with generous luggage storage and Maharaja 1x1 reclining captain seats built for long highway comfort.',
    image: fleetTempoTravellerImg,
    imageAlt: 'Luxury Maharaja Tempo Traveller cabin interior with cream leather 1x1 reclining seats',
    options: [
      'Maharaja Tempo Traveller (1x1 seating)',
      'Luxury Tempo Traveller',
      'Group Travel Vehicles',
    ],
    enquiryLabel: 'Luxury Tempo Travellers (Maharaja 1x1 / Group Travel)',
    whatsappText:
      'Hello Cara Tours & Travels, I would like to enquire about booking a Luxury / Maharaja Tempo Traveller (1x1 seating) for our group.',
  },
  {
    id: 'luxury-vans',
    index: '03',
    title: 'Luxury Vans',
    metaLabel: 'Flagship Force Urbania · Family & Corporate',
    summary:
      'Whisper-quiet suspension, panoramic windows, and ergonomic individual seating—our signature choice for multi-generational NRI families and corporate delegations.',
    image: fleetUrbaniaVanImg,
    imageAlt: 'Modern pearl-white Force Urbania luxury passenger van overlooking scenic Kutch landscapes',
    options: [
      'Luxury Urbania Van',
      'Premium Group Transportation',
      'Comfortable Family and Corporate Travel',
    ],
    enquiryLabel: 'Luxury Vans (Force Urbania)',
    whatsappText:
      'Hello Cara Tours & Travels, I would like to enquire about hiring a Luxury Force Urbania Van for family or corporate travel.',
  },
  {
    id: 'self-drive-car-rental',
    index: '04',
    title: 'Self-Drive Car Rental',
    metaLabel: 'Flexible Independence · Bhuj City & Kutch',
    summary:
      'Well-maintained, thoroughly inspected self-drive sedans and SUVs available for convenient pick-up in Bhuj so you can explore Kutch at your own rhythm.',
    image: fleetSelfDriveImg,
    imageAlt: 'Modern silver SUV parked along a sunlit heritage boulevard in Bhuj, Gujarat',
    options: ['Self-drive Sedan', 'Self-drive SUV', 'Bhuj City Rental'],
    enquiryLabel: 'Self-Drive Car Rental (Bhuj City)',
    whatsappText:
      'Hello Cara Tours & Travels, I would like to enquire about Self-Drive Car Rental (Sedan or SUV) in Bhuj.',
  },
];

function FleetCardImage({ src, alt, title }: { src: string; alt: string; title: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-gradient-to-br from-[#122334] via-[#1B334B] to-[#274664] p-6 text-center text-[#FAF7F2]">
        <Car className="h-9 w-9 text-[#D8B465]" aria-hidden="true" />
        <p className="mt-3 font-editorial text-lg font-semibold">{title}</p>
        <p className="mt-1 text-xs text-[#FAF7F2]/75">Cara Tours &amp; Travels Fleet</p>
      </div>
    );
  }

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#122334]">
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0C1824]/60 via-[#0C1824]/15 to-transparent"
      />
    </div>
  );
}

export function CarRentalSection({ onOpenEnquiry }: CarRentalSectionProps) {
  return (
    <section
      id="fleet"
      className="border-t border-[#E6DDD0] bg-[#F4EDE2] py-14 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Header */}
        <Reveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#B85D3B] sm:text-sm">
              Private Chauffeur &amp; Self-Drive Fleet · Bhuj, Gujarat &amp; Pan-India
            </p>
            <h2 className="mt-2 text-balance font-editorial text-2xl font-semibold leading-tight text-[#122334] sm:text-4xl">
              Car Rental &amp; Luxury Vehicles
            </h2>
            <p className="mt-2 font-editorial text-lg font-medium text-[#122334]/85 sm:text-xl">
              Comfortable journeys. Premium vehicles. Professional service.
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-[#475569] sm:mt-3 sm:text-base">
              Explore our exclusive range of vehicles for local travel, outstation journeys,
              airport transfers, family holidays and group transportation.
            </p>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => onOpenEnquiry('Car Rental & Luxury Vehicles')}
              className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#122334] px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#1B334B] active:scale-[0.99] whitespace-nowrap sm:min-h-[44px] sm:w-auto sm:rounded"
            >
              <span>Request Vehicle Availability</span>
              <ArrowUpRight className="h-4 w-4 text-[#D8B465]" aria-hidden="true" />
            </button>
          </div>
        </Reveal>

        {/* 4 Vehicle Categories Grid */}
        <Reveal className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 sm:mt-10 sm:gap-7">
          {FLEET_CATEGORIES.map((category) => (
            <article
              key={category.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#E6DDD0] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C59B43] hover:shadow-xl hover:shadow-[#122334]/10 sm:rounded-lg"
            >
              <FleetCardImage
                src={category.image}
                alt={category.imageAlt}
                title={category.title}
              />

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#64748B]">
                  <span className="font-semibold tabular-nums text-[#C59B43]">
                    {category.index}.
                  </span>
                  <span>{category.metaLabel}</span>
                </div>

                <h3 className="mt-1.5 font-editorial text-xl font-semibold text-[#122334] sm:text-2xl">
                  {category.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {category.summary}
                </p>

                {/* Exact Vehicle Options List */}
                <ul className="mt-4 space-y-2 border-t border-[#F2ECE1] pt-4">
                  {category.options.map((option) => (
                    <li
                      key={option}
                      className="flex items-start gap-2.5 text-sm font-medium text-[#122334]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#B85D3B]"
                        aria-hidden="true"
                      />
                      <span>{option}</span>
                    </li>
                  ))}
                </ul>

                {/* Card Actions */}
                <div className="mt-auto pt-5">
                  <div className="grid grid-cols-2 gap-2.5 border-t border-[#E6DDD0] pt-4">
                    <button
                      type="button"
                      onClick={() => onOpenEnquiry(category.enquiryLabel)}
                      className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#B85D3B] px-4 py-2.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#9E4B2D] active:scale-[0.98] whitespace-nowrap sm:rounded"
                    >
                      <span>Enquire Now</span>
                      <ArrowUpRight className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                    </button>

                    <a
                      href={buildWhatsAppUrl(category.whatsappText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#122334]/20 bg-[#FAF7F2] px-4 py-2.5 text-xs font-semibold text-[#122334] transition-colors duration-200 hover:border-[#122334] hover:bg-white active:scale-[0.98] whitespace-nowrap sm:rounded"
                    >
                      <MessageCircle className="h-4 w-4 text-[#1E7E48] sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                      <span>WhatsApp Desk</span>
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </Reveal>

        {/* Fleet Standards Bar */}
        <div className="mt-8 rounded-xl bg-[#122334] px-5 py-6 text-[#FAF7F2] sm:mt-10 sm:rounded-lg sm:px-8 sm:py-7">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-medium text-[#D8B465]">
                Our Fleet Assurance · Every Journey
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#FAF7F2]/85 sm:text-base">
                Clean, sanitised air-conditioned interiors · Experienced, English- and
                Hindi-speaking chauffeurs · Punctual Bhuj &amp; Ahmedabad airport pickups ·
                Dedicated 24/7 WhatsApp support from our Bhuj travel desk.
              </p>
            </div>
            <div className="flex flex-col gap-2.5 sm:flex-row lg:col-span-4 lg:justify-end">
              <a
                href={buildWhatsAppUrl(
                  'Hello Cara Tours & Travels, I would like to check vehicle availability for Car Rental / Luxury Vehicles.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#C59B43] px-5 py-2.5 text-sm font-semibold text-[#122334] transition-colors duration-200 hover:bg-[#D8B465] whitespace-nowrap sm:rounded"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Book via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
