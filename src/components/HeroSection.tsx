import { type MouseEvent, useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { GENERATED_IMAGES } from '../data/destinations';
import { useGoogleReviews } from '../hooks/useGoogleReviews';

interface HeroSectionProps {
  onOpenEnquiry: (prefillDestination?: string) => void;
}

const HERO_SLIDES = [
  {
    id: 'kutch',
    label: 'White Rann of Kutch, Gujarat',
    caption: 'Home-turf Rann Utsav & Bhuj heritage curated directly by our Kutch team',
    image: GENERATED_IMAGES.rannKutch,
  },
  {
    id: 'rajasthan',
    label: 'Udaipur Lake Palaces, Rajasthan',
    caption: 'Royal sandstone havelis & private Lake Pichola twilight cruises',
    image: GENERATED_IMAGES.rajasthanPalace,
  },
  {
    id: 'kerala',
    label: 'Alleppey Backwaters, Kerala',
    caption: 'Private luxury houseboats & unhurried multi-generational wellness escapes',
    image: GENERATED_IMAGES.keralaBackwaters,
  },
  {
    id: 'international',
    label: 'Luxury International Escapes',
    caption: 'Maldives, Dubai, Mauritius, Europe & Southeast Asia crafted with care',
    image: GENERATED_IMAGES.internationalEscape,
  },
];

export function HeroSection({ onOpenEnquiry }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const googleReviews = useGoogleReviews();

  const trackRef = useRef<HTMLDivElement | null>(null);
  const activeIndexRef = useRef(0);
  const isPausedRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollLeftRef = useRef(0);
  const scrollRafRef = useRef<number | null>(null);
  const touchResumeTimeoutRef = useRef<number | null>(null);

  const scrollToSlide = useCallback((index: number, behavior: ScrollBehavior = 'smooth') => {
    const wrappedIndex = (index + HERO_SLIDES.length) % HERO_SLIDES.length;
    const track = trackRef.current;
    activeIndexRef.current = wrappedIndex;
    setActiveIndex(wrappedIndex);

    if (track) {
      track.scrollTo({
        left: wrappedIndex * track.clientWidth,
        behavior,
      });
    }
  }, []);

  // Keep activeIndex in sync when user swipes or scrolls the track horizontally
  const handleTrackScroll = useCallback(() => {
    if (scrollRafRef.current !== null) return;
    scrollRafRef.current = window.requestAnimationFrame(() => {
      scrollRafRef.current = null;
      const track = trackRef.current;
      if (!track || track.clientWidth === 0) return;
      const nextIndex = Math.round(track.scrollLeft / track.clientWidth);
      const clamped = Math.max(0, Math.min(HERO_SLIDES.length - 1, nextIndex));
      if (clamped !== activeIndexRef.current) {
        activeIndexRef.current = clamped;
        setActiveIndex(clamped);
      }
    });
  }, []);

  // Re-align scroll offset on viewport resize (e.g., mobile orientation change)
  useEffect(() => {
    const handleResize = () => {
      const track = trackRef.current;
      if (!track) return;
      track.scrollTo({
        left: activeIndexRef.current * track.clientWidth,
        behavior: 'instant' as ScrollBehavior,
      });
    };
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current);
      }
      if (touchResumeTimeoutRef.current !== null) {
        window.clearTimeout(touchResumeTimeoutRef.current);
      }
    };
  }, []);

  // Gentle auto-advance that pauses while the visitor is interacting
  useEffect(() => {
    const timer = window.setInterval(() => {
      if (!isPausedRef.current) {
        scrollToSlide(activeIndexRef.current + 1, 'smooth');
      }
    }, 6500);
    return () => window.clearInterval(timer);
  }, [scrollToSlide]);

  // Desktop click-and-drag support on top of native touch/trackpad scroll
  const handleMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track) return;
    setIsDragging(true);
    isPausedRef.current = true;
    dragStartXRef.current = e.pageX;
    dragStartScrollLeftRef.current = track.scrollLeft;
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const track = trackRef.current;
    if (!track) return;
    e.preventDefault();
    const delta = e.pageX - dragStartXRef.current;
    track.scrollLeft = dragStartScrollLeftRef.current - delta;
  };

  const endMouseDrag = () => {
    if (!isDragging) return;
    setIsDragging(false);
    isPausedRef.current = false;
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    const targetIndex = Math.round(track.scrollLeft / track.clientWidth);
    scrollToSlide(Math.max(0, Math.min(HERO_SLIDES.length - 1, targetIndex)), 'smooth');
  };

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      id="home"
      className="relative"
      onMouseEnter={() => {
        isPausedRef.current = true;
      }}
      onMouseLeave={() => {
        if (isDragging) endMouseDrag();
        isPausedRef.current = false;
      }}
    >
      {/* Full-Bleed Scrollable Editorial Showcase */}
      <div className="relative min-h-[500px] w-full overflow-hidden bg-[#0C1824] sm:min-h-[min(620px,86vh)] lg:min-h-[min(700px,82vh)]">
        {/* Horizontally scrollable 4-image track (native swipe on touch + drag on desktop) */}
        <div
          ref={trackRef}
          onScroll={handleTrackScroll}
          onTouchStart={() => {
            isPausedRef.current = true;
            if (touchResumeTimeoutRef.current !== null) {
              window.clearTimeout(touchResumeTimeoutRef.current);
            }
          }}
          onTouchEnd={() => {
            if (touchResumeTimeoutRef.current !== null) {
              window.clearTimeout(touchResumeTimeoutRef.current);
            }
            touchResumeTimeoutRef.current = window.setTimeout(() => {
              isPausedRef.current = false;
            }, 3500);
          }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={endMouseDrag}
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured destinations showcase"
          className={`no-scrollbar absolute inset-0 z-0 flex h-full w-full overflow-x-auto ${
            isDragging
              ? 'cursor-grabbing select-none'
              : 'cursor-grab snap-x snap-mandatory scroll-smooth'
          }`}
        >
          {HERO_SLIDES.map((slide, idx) => (
            <div
              key={slide.id}
              className="relative h-full w-full shrink-0 snap-center snap-always"
            >
              <img
                src={slide.image}
                alt={slide.label}
                draggable={false}
                referrerPolicy="no-referrer"
                loading={idx === 0 ? 'eager' : 'lazy'}
                fetchPriority={idx === 0 ? 'high' : 'auto'}
                decoding="async"
                className={`h-full w-full select-none object-cover object-center ${
                  idx === activeIndex ? 'animate-kenburns' : ''
                }`}
              />
            </div>
          ))}
        </div>

        {/* Measured multi-stop contrast scrim (pointer-events-none so swipes pass to track) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#0C1824]/95 via-[#122334]/50 to-[#0C1824]/30"
        />

        {/* Editorial Content Overlay (pointer-events-none wrapper, pointer-events-auto on controls) */}
        <div className="pointer-events-none relative z-20 mx-auto flex min-h-[500px] max-w-7xl flex-col justify-end px-4 pb-8 pt-14 sm:min-h-[min(620px,86vh)] sm:px-6 sm:pb-16 sm:pt-20 lg:min-h-[min(700px,82vh)] lg:pb-20">
          <div className="max-w-3xl animate-fade-up">
            <p className="mb-3 text-xs font-medium tracking-wide text-[#D8B465] sm:mb-4 sm:text-sm">
              Bhuj, Kutch, Gujarat · Established 2016
            </p>
            <h1
              className="font-editorial font-semibold leading-[1.08] tracking-tight text-[#FAF7F2]"
              style={{ fontSize: 'clamp(2.2rem, 5.2vw, 4.35rem)' }}
            >
              Crafting Extraordinary Journeys.
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#FAF7F2]/90 sm:mt-5 sm:text-lg">
              Bespoke Indian &amp; international holidays thoughtfully planned for global travelers
              and NRI families since 2016.
            </p>

            {/* Full-width 48px primary mobile touch buttons, inline on sm+ */}
            <div className="pointer-events-auto mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <button
                type="button"
                onClick={() => onOpenEnquiry()}
                className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-lg bg-[#B85D3B] px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#9E4B2D] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8B465] whitespace-nowrap sm:w-auto sm:rounded"
              >
                <span>Plan Custom Trip</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#destinations"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg border border-[#FAF7F2]/45 bg-[#0C1824]/40 px-6 py-3 text-sm font-semibold text-[#FAF7F2] backdrop-blur-sm transition-colors duration-200 hover:border-[#D8B465] hover:bg-[#0C1824]/65 whitespace-nowrap sm:w-auto sm:rounded"
              >
                Explore Destinations
              </a>
            </div>
          </div>

          {/* Editorial Slide Switcher with Prev/Next Arrows & Touch Hitboxes */}
          <div className="mt-7 flex flex-col gap-3 border-t border-[#FAF7F2]/20 pt-4 sm:mt-10 sm:flex-row sm:items-center sm:justify-between sm:pt-5">
            <p className="text-xs leading-relaxed text-[#FAF7F2]/85 sm:text-sm">
              <span className="font-semibold text-[#D8B465]">{currentSlide.label}</span>
              <span aria-hidden="true" className="mx-1.5 text-[#FAF7F2]/40">—</span>
              <span className="hidden sm:inline">{currentSlide.caption}</span>
              <span className="sm:hidden">{currentSlide.caption.split('—')[0]}</span>
            </p>

            <div className="pointer-events-auto flex items-center justify-between gap-3 sm:justify-end">
              <div className="flex items-center gap-1" role="tablist" aria-label="Featured destinations">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    aria-label={`Show ${slide.label}`}
                    onClick={() => scrollToSlide(idx)}
                    className="flex min-h-[40px] cursor-pointer items-center px-1"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all duration-300 ${
                        idx === activeIndex
                          ? 'w-9 bg-[#D8B465]'
                          : 'w-5 bg-[#FAF7F2]/35 hover:bg-[#FAF7F2]/65'
                      }`}
                    />
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5">
                <span className="mr-1 text-xs font-medium tabular-nums text-[#FAF7F2]/75">
                  0{activeIndex + 1} / 0{HERO_SLIDES.length}
                </span>
                <button
                  type="button"
                  onClick={() => scrollToSlide(activeIndex - 1)}
                  aria-label="Previous destination image"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#FAF7F2]/30 bg-[#0C1824]/45 text-[#FAF7F2] backdrop-blur-sm transition-colors hover:border-[#D8B465] hover:bg-[#0C1824]/75 hover:text-[#D8B465]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSlide(activeIndex + 1)}
                  aria-label="Next destination image"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#FAF7F2]/30 bg-[#0C1824]/45 text-[#FAF7F2] backdrop-blur-sm transition-colors hover:border-[#D8B465] hover:bg-[#0C1824]/75 hover:text-[#D8B465]"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Responsive Trust Strip — compact 2x2 grid on mobile, 4-column bar on desktop */}
      <div className="border-b border-[#E6DDD0] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 px-4 sm:px-6 lg:grid-cols-4 lg:divide-x lg:divide-[#E6DDD0]">
          <div className="border-b border-r border-[#E6DDD0] py-4 pr-3 sm:py-5 sm:pr-6 lg:border-b-0 lg:border-r-0">
            <p className="text-[11px] font-medium text-[#64748B] sm:text-xs">Rooted Local Expertise</p>
            <p className="mt-1 text-xs font-semibold leading-snug text-[#122334] sm:text-sm">
              Established 2016 in Bhuj, Kutch
            </p>
          </div>

          <div className="border-b border-[#E6DDD0] py-4 pl-3 sm:py-5 sm:px-6 lg:border-b-0">
            <p className="text-[11px] font-medium text-[#64748B] sm:text-xs">Global NRI Desk</p>
            <p className="mt-1 text-xs font-semibold leading-snug text-[#122334] sm:text-sm">
              UK, USA, Aus, Canada, Italy &amp; Africa
            </p>
          </div>

          <div className="border-r border-[#E6DDD0] py-4 pr-3 sm:py-5 sm:pr-6 lg:border-r-0 lg:px-6">
            <p className="text-[11px] font-medium text-[#64748B] sm:text-xs">Private Planning</p>
            <p className="mt-1 text-xs font-semibold leading-snug text-[#122334] sm:text-sm">
              100% Customised Itineraries
            </p>
          </div>

          <a
            href="#stories"
            className="group flex items-center justify-between py-4 pl-3 transition-colors hover:bg-[#FAF7F2]/70 sm:py-5 sm:pl-6"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <svg className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
                  />
                </svg>
                <span className="truncate text-[11px] font-medium text-[#64748B] sm:text-xs">
                  Google Verified
                </span>
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-1">
                <span className="text-xs font-bold tabular-nums text-[#122334] sm:text-sm">
                  {googleReviews.score}
                </span>
                <div className="flex items-center text-[#C59B43]" aria-label={`${googleReviews.score} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3 w-3 fill-current sm:h-3.5 sm:w-3.5" />
                  ))}
                </div>
                <span className="text-[11px] tabular-nums text-[#64748B] sm:text-xs">
                  ({googleReviews.totalReviews})
                </span>
              </div>
            </div>
            <ArrowRight className="hidden h-4 w-4 shrink-0 text-[#C59B43] transition-transform group-hover:translate-x-1 sm:block" />
          </a>
        </div>
      </div>
    </section>
  );
}
