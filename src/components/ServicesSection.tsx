import { useState } from 'react';
import {
  Compass,
  Sparkles,
  MapPin,
  Globe2,
  Users,
  Heart,
  CalendarCheck,
  ShieldCheck,
  Sun,
  GraduationCap,
  Landmark,
  Tent,
  Building2,
  Car,
  KeyRound,
  Bus,
  Plane,
  TrainFront,
  BookOpenCheck,
  ArrowRight,
} from 'lucide-react';
import { SERVICE_CATEGORIES, ServiceCategory } from '../data/services';
import { Reveal } from './Reveal';

interface ServicesSectionProps {
  onOpenEnquiry: (prefillDestination?: string) => void;
}

const SERVICE_ICONS: Record<string, typeof Compass> = {
  'customised-private': Compass,
  'luxury-holidays': Sparkles,
  'domestic-packages': MapPin,
  'international-packages': Globe2,
  'family-holidays': Users,
  'honeymoon-packages': Heart,
  'fixed-departure': CalendarCheck,
  'senior-citizen': ShieldCheck,
  'womens-special': Sun,
  'student-group': GraduationCap,
  'pilgrimage-tours': Landmark,
  'rann-utsav-booking': Tent,
  'hotel-reservations': Building2,
  'car-rental': Car,
  'self-drive': KeyRound,
  'tempo-urbania': Bus,
  'air-ticket': Plane,
  'train-ticket': TrainFront,
  'passport-assistance': BookOpenCheck,
};

export function ServicesSection({ onOpenEnquiry }: ServicesSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | ServiceCategory['id']>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SERVICE_CATEGORIES
      : SERVICE_CATEGORIES.filter((c) => c.id === selectedCategory);

  return (
    <section id="services" className="border-t border-[#E6DDD0] bg-[#FAF7F2] py-14 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-medium text-[#B85D3B] sm:text-sm">
            End-to-End Travel Desk · 19 Specialist Services
          </p>
          <h2 className="mt-2 font-editorial text-2xl font-semibold leading-tight text-[#122334] sm:text-4xl">
            Every Detail Arranged Under One Trusted Roof
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#475569] sm:mt-3 sm:text-base">
            Whether you need a private Force Urbania for twelve family members arriving from London,
            a gentle senior-friendly pilgrimage, or direct Rann Utsav Tent City reservations, our
            Bhuj desk coordinates every piece seamlessly.
          </p>
        </Reveal>

        {/* Horizontal Swipeable Category Filter Tabs — keeps mobile scanning fast */}
        <div
          role="tablist"
          aria-label="Filter services by category"
          className="no-scrollbar -mx-4 mt-6 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:mt-8 sm:flex-wrap sm:overflow-visible sm:px-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`min-h-[42px] cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:rounded ${
              selectedCategory === 'all'
                ? 'bg-[#122334] text-white'
                : 'border border-[#E6DDD0] bg-white text-[#122334] hover:border-[#C59B43]'
            }`}
          >
            All Services (19)
          </button>
          {SERVICE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`min-h-[42px] cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:rounded ${
                selectedCategory === cat.id
                  ? 'bg-[#122334] text-white'
                  : 'border border-[#E6DDD0] bg-white text-[#122334] hover:border-[#C59B43]'
              }`}
            >
              {cat.title} ({cat.items.length})
            </button>
          ))}
        </div>

        <div className="mt-8 space-y-10 sm:mt-10 sm:space-y-14">
          {visibleCategories.map((category) => (
            <div key={category.id} className="border-t border-[#E6DDD0] pt-6 sm:pt-8">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
                <div className="lg:col-span-4">
                  <p className="font-editorial text-xs font-semibold text-[#C59B43] sm:text-sm">
                    {category.index}. Category
                  </p>
                  <h3 className="mt-1 font-editorial text-xl font-semibold text-[#122334] sm:text-2xl">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#475569] sm:mt-2">
                    {category.subtitle}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 lg:col-span-8">
                  {category.items.map((service) => {
                    const Icon = SERVICE_ICONS[service.id] ?? Compass;
                    return (
                      <div
                        key={service.id}
                        className="group flex flex-col justify-between rounded-xl border border-[#E6DDD0] bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C59B43] hover:shadow-lg hover:shadow-[#122334]/10 sm:rounded-lg sm:p-5"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E6DDD0] bg-[#FAF7F2] text-[#122334]">
                              <Icon className="h-4 w-4 text-[#B85D3B]" aria-hidden="true" />
                            </div>
                            {service.highlight && (
                              <span className="text-[11px] font-semibold text-[#C59B43]">
                                {service.highlight}
                              </span>
                            )}
                          </div>

                          <h4 className="mt-3 font-editorial text-lg font-semibold text-[#122334]">
                            {service.title}
                          </h4>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                            {service.description}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onOpenEnquiry(service.title)}
                          className="mt-3 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-between border-t border-[#F2ECE1] pt-2.5 text-xs font-semibold text-[#122334] transition-colors group-hover:text-[#B85D3B] sm:mt-4 sm:min-h-0 sm:w-auto sm:justify-start sm:gap-1.5 sm:border-t-0 sm:pt-0"
                        >
                          <span>Enquire about this service</span>
                          <ArrowRight className="h-4 w-4 text-[#C59B43] transition-transform group-hover:translate-x-0.5 sm:h-3.5 sm:w-3.5" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
