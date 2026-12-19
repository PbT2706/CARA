import { useState } from 'react';
import { ArrowUpRight, Compass, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { Reveal } from './Reveal';
import rannUtsavImg from '../assets/images/spotlight_rann_tent_city_1795932139765.jpg';
import cordeliaCruiseImg from '../assets/images/exp_cordelia_cruise_1797072920465.jpg';
import charDhamImg from '../assets/images/exp_char_dham_1797072920853.jpg';
import jyotirlingaImg from '../assets/images/exp_jyotirlinga_1797072922127.jpg';

interface SpecialExperiencesSectionProps {
  onOpenEnquiry: (prefillDestination?: string) => void;
}

interface SpecialExperience {
  id: string;
  index: string;
  title: string;
  duration: string;
  categoryLabel: string;
  description: string;
  image: string;
  imageAlt: string;
  whatsappText: string;
}

const SPECIAL_EXPERIENCES: SpecialExperience[] = [
  {
    id: 'rann-utsav-kutch',
    index: '01',
    title: 'Rann Utsav – Kutch',
    duration: '2–5 Nights',
    categoryLabel: 'Desert Festival & Heritage',
    description:
      'Experience the magical White Desert, luxury tent accommodation, cultural performances and traditional Gujarati hospitality.',
    image: rannUtsavImg,
    imageAlt:
      'Luxury Kutchi Tent City suites glowing warmly with lanterns under the White Desert twilight sky',
    whatsappText:
      'Hello Cara Tours & Travels, I would like to enquire about Rann Utsav – Kutch (2–5 Nights) luxury tent accommodation and itinerary.',
  },
  {
    id: 'cordelia-cruises',
    index: '02',
    title: 'Cordelia Cruises',
    duration: '3–7 Nights',
    categoryLabel: 'Luxury Ocean Voyage',
    description:
      'Enjoy a memorable cruise holiday with ocean views, onboard entertainment, dining and exciting destinations.',
    image: cordeliaCruiseImg,
    imageAlt:
      'Modern white luxury cruise liner sailing across calm turquoise ocean waters at golden hour',
    whatsappText:
      'Hello Cara Tours & Travels, I would like to enquire about Cordelia Cruises (3–7 Nights) sailings and cabin options.',
  },
  {
    id: 'char-dham-yatra',
    index: '03',
    title: 'Char Dham Yatra',
    duration: '10–12+ Nights',
    categoryLabel: 'Himalayan Pilgrimage',
    description:
      'Embark on a spiritually enriching journey through the sacred Himalayan pilgrimage destinations.',
    image: charDhamImg,
    imageAlt:
      'Ancient carved stone Himalayan temple nestled beneath sunlit snow-capped peaks in Uttarakhand',
    whatsappText:
      'Hello Cara Tours & Travels, I would like to enquire about planning a comfortable Char Dham Yatra (10–12+ Nights).',
  },
  {
    id: 'twelve-jyotirlinga-tour',
    index: '04',
    title: '12 Jyotirlinga Tour',
    duration: 'Customised duration',
    categoryLabel: 'Sacred Temple Circuit',
    description:
      "Experience a divine pilgrimage covering India's twelve sacred Jyotirlinga temples.",
    image: jyotirlingaImg,
    imageAlt:
      'Grand carved sandstone Shiva temple courtyard illuminated by warm golden evening oil lamps',
    whatsappText:
      'Hello Cara Tours & Travels, I would like to enquire about a customised 12 Jyotirlinga Tour across India.',
  },
];

function ExperienceCardImage({ src, alt, title }: { src: string; alt: string; title: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-gradient-to-br from-[#122334] via-[#1B334B] to-[#274664] p-6 text-center text-[#FAF7F2]">
        <Compass className="h-9 w-9 text-[#D8B465]" aria-hidden="true" />
        <p className="mt-3 font-editorial text-lg font-semibold">{title}</p>
        <p className="mt-1 text-xs text-[#FAF7F2]/75">Cara Tours &amp; Travels Signature Experience</p>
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

export function SpecialExperiencesSection({ onOpenEnquiry }: SpecialExperiencesSectionProps) {
  return (
    <section
      id="special-experiences"
      className="border-t border-[#E6DDD0] bg-[#FAF7F2] py-14 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Heading */}
        <Reveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#B85D3B] sm:text-sm">
              Signature Journeys · Festivals, Cruises &amp; Sacred Pilgrimages
            </p>
            <h2 className="mt-2 text-balance font-editorial text-2xl font-semibold leading-tight text-[#122334] sm:text-4xl">
              Special Holiday Experiences
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#475569] sm:mt-3 sm:text-base">
              Iconic seasonal festivals, luxury sea voyages, and thoughtfully paced sacred
              pilgrimages—curated with vetted stays, familiar dining care, and direct coordination
              from our Bhuj travel desk.
            </p>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => onOpenEnquiry('Special Holiday Experiences')}
              className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#122334] px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#1B334B] active:scale-[0.99] whitespace-nowrap sm:min-h-[44px] sm:w-auto sm:rounded"
            >
              <span>Plan a Special Experience</span>
              <ArrowUpRight className="h-4 w-4 text-[#D8B465]" aria-hidden="true" />
            </button>
          </div>
        </Reveal>

        {/* 4 Special Experience Cards */}
        <Reveal className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 sm:mt-10 sm:gap-7">
          {SPECIAL_EXPERIENCES.map((experience) => (
            <article
              key={experience.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#E6DDD0] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C59B43] hover:shadow-xl hover:shadow-[#122334]/10 sm:rounded-lg"
            >
              <ExperienceCardImage
                src={experience.image}
                alt={experience.imageAlt}
                title={experience.title}
              />

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#64748B]">
                  <span className="font-semibold tabular-nums text-[#C59B43]">
                    {experience.index}.
                  </span>
                  <span className="font-semibold tabular-nums text-[#122334]">
                    {experience.duration}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{experience.categoryLabel}</span>
                </div>

                <h3 className="mt-2 font-editorial text-xl font-semibold text-[#122334] sm:text-2xl">
                  {experience.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#475569] sm:text-base">
                  {experience.description}
                </p>

                <div className="mt-auto pt-5">
                  <div className="grid grid-cols-2 gap-2.5 border-t border-[#E6DDD0] pt-4">
                    <button
                      type="button"
                      onClick={() => onOpenEnquiry(`${experience.title} (${experience.duration})`)}
                      className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#B85D3B] px-4 py-2.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#9E4B2D] active:scale-[0.98] whitespace-nowrap sm:rounded"
                    >
                      <span>Enquire Now</span>
                      <ArrowUpRight className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                    </button>

                    <a
                      href={buildWhatsAppUrl(experience.whatsappText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#122334]/20 bg-[#FAF7F2] px-4 py-2.5 text-xs font-semibold text-[#122334] transition-colors duration-200 hover:border-[#122334] hover:bg-white active:scale-[0.98] whitespace-nowrap sm:rounded"
                    >
                      <MessageCircle
                        className="h-4 w-4 text-[#1E7E48] sm:h-3.5 sm:w-3.5"
                        aria-hidden="true"
                      />
                      <span>WhatsApp Desk</span>
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
