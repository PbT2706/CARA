import { ArrowRight } from 'lucide-react';
import { GENERATED_IMAGES } from '../data/destinations';
import { Reveal } from './Reveal';
import { CountUp } from './CountUp';

interface AboutSectionProps {
  onOpenEnquiry: (prefillDestination?: string) => void;
}

const TIMELINE = [
  {
    year: '2016',
    title: 'Founded in Bhuj, Kutch',
    detail:
      'Started in the cultural heart of Kutch, Gujarat with a single promise: plan every holiday with personal warmth rather than mass-market shortcuts.',
  },
  {
    year: '2018',
    title: 'Pan-India & Rann Utsav Specialists',
    detail:
      'Expanded vetted hotel, heritage palace, and private vehicle partnerships across India while becoming trusted Bhuj insiders for Rann Utsav.',
  },
  {
    year: '2021',
    title: 'Dedicated NRI & Overseas Family Desk',
    detail:
      'Grew organically through family referrals across the UK, USA, Australia, Canada, Italy, and East Africa—introducing Force Urbania fleets and seamless global planning.',
  },
  {
    year: 'Today',
    title: 'Curated Domestic & Global Destinations',
    detail:
      'Crafting bespoke Indian homecomings and international luxury holidays backed by 24/7 WhatsApp concierge care across every time zone.',
  },
];

export function AboutSection({ onOpenEnquiry }: AboutSectionProps) {
  return (
    <section id="about" className="border-t border-[#E6DDD0] bg-[#122334] py-14 text-[#FAF7F2] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Brand Story */}
          <Reveal className="lg:col-span-7">
            <p className="text-sm font-medium text-[#D8B465]">
              About Cara Tours &amp; Travels · Since 2016
            </p>
            <h2 className="mt-3 font-editorial text-3xl font-semibold leading-tight text-[#FAF7F2] sm:text-4xl">
              Personal Attention. Thoughtful Planning. Memorable Journeys.
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#FAF7F2]/85 sm:mt-6">
              Founded in 2016 in Bhuj—the historic heart of Kutch, Gujarat—Cara Tours &amp; Travels
              was created with a clear vision:{' '}
              <span className="font-semibold text-white">
                “To make travel more personal, comfortable and memorable.”
              </span>
            </p>

            <p className="mt-4 text-base leading-relaxed text-[#FAF7F2]/80">
              We never believe in one-size-fits-all holidays. Before recommending a single hotel or
              route, we take time to understand your family’s expectations, pace, dietary comfort,
              and travel dreams—then deliver every arrangement with complete transparency and
              quiet attention to detail.
            </p>

            <p className="mt-4 text-base leading-relaxed text-[#FAF7F2]/80">
              Over the years, our deepest pride has been the lasting trust earned through family
              referrals across the United Kingdom, Australia, United States, Africa, Canada, Italy,
              and beyond.
            </p>

            {/* Core Ethos Statement — clean horizontal hairline framing (no border-l-4) */}
            <blockquote className="mt-7 border-y border-[#C59B43]/35 py-5 sm:mt-8 sm:py-6">
              <p className="font-editorial text-xl italic leading-relaxed text-[#FAF7F2] sm:text-2xl">
                “At Cara Tours &amp; Travels, we don&apos;t just arrange holidays. We create
                experiences, build relationships and turn travel dreams into beautiful memories.”
              </p>
              <footer className="mt-3 text-xs font-medium tracking-wide text-[#D8B465]">
                Cara Tours &amp; Travels · Bhuj, Kutch, Gujarat
              </footer>
            </blockquote>

            <div className="mt-7 flex flex-col items-start gap-4 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
              <button
                type="button"
                onClick={() => onOpenEnquiry()}
                className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#C59B43] px-6 py-3 text-sm font-semibold text-[#122334] transition-colors hover:bg-[#D8B465] whitespace-nowrap sm:w-auto sm:rounded"
              >
                <span>Speak With Our Bhuj Team</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <div className="text-xs text-[#FAF7F2]/75">
                <span className="font-semibold text-[#FAF7F2]">Direct Human Guidance</span>
                <span aria-hidden="true" className="mx-2 text-[#C59B43]">·</span>
                <span>Zero Call-Center Scripts</span>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Visual Heritage Card + Timeline */}
          <Reveal delay={0.15} className="space-y-6 lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-[#FAF7F2]/15 bg-[#1B334B] sm:rounded-lg">
              <img
                src={GENERATED_IMAGES.familyHeritage}
                alt="Multi-generational family enjoying a serene heritage holiday in India"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="grid grid-cols-3 divide-x divide-[#FAF7F2]/15 px-3 py-4 text-center sm:px-4">
                <div>
                  <p className="font-editorial text-2xl font-semibold tabular-nums text-[#D8B465]">
                    2016
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#FAF7F2]/75">Founded in Bhuj</p>
                </div>
                <div>
                  <p className="font-editorial text-2xl font-semibold tabular-nums text-[#D8B465]">
                    <CountUp value={100} suffix="%" />
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#FAF7F2]/75">Customised Trips</p>
                </div>
                <div>
                  <p className="font-editorial text-2xl font-semibold tabular-nums text-[#D8B465]">
                    <CountUp value={18} suffix="+" />
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#FAF7F2]/75">Guest Countries</p>
                </div>
              </div>
            </div>

            {/* Clean Editorial Timeline */}
            <div className="rounded-xl border border-[#FAF7F2]/15 bg-[#0C1824]/55 p-5 sm:rounded-lg sm:p-6">
              <h3 className="font-editorial text-lg font-semibold text-[#FAF7F2]">
                Our Journey Since 2016
              </h3>
              <ol className="mt-5 space-y-5">
                {TIMELINE.map((step) => (
                  <li key={step.year} className="grid grid-cols-12 gap-3 border-b border-[#FAF7F2]/10 pb-4 last:border-b-0 last:pb-0">
                    <span className="col-span-3 font-editorial text-sm font-semibold tabular-nums text-[#D8B465]">
                      {step.year}
                    </span>
                    <div className="col-span-9">
                      <p className="text-sm font-semibold text-[#FAF7F2]">{step.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#FAF7F2]/75">
                        {step.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
