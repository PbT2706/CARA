import { useState } from 'react';
import { Star, Play, X, ArrowRight, ZoomIn } from 'lucide-react';
import {
  CUSTOMER_TESTIMONIALS,
  INTERNATIONAL_EXPERIENCE_PILLARS,
  PHOTO_GALLERY_ITEMS,
  VIDEO_REELS,
  PhotoGalleryItem,
  VideoReelItem,
} from '../data/socialProof';
import { GENERATED_IMAGES } from '../data/destinations';
import { useGoogleReviews } from '../hooks/useGoogleReviews';
import { Reveal } from './Reveal';
import { CountUp } from './CountUp';

interface SocialProofSectionProps {
  onOpenVideo: (reel: VideoReelItem) => void;
  onOpenEnquiry: (prefillDestination?: string) => void;
}

type ProofTab = 'reviews' | 'photos' | 'videos' | 'nri-family';
type PhotoFilter = 'All' | PhotoGalleryItem['category'];

export function SocialProofSection({ onOpenVideo, onOpenEnquiry }: SocialProofSectionProps) {
  const [activeTab, setActiveTab] = useState<ProofTab>('reviews');
  const [photoFilter, setPhotoFilter] = useState<PhotoFilter>('All');
  const [lightboxPhoto, setLightboxPhoto] = useState<PhotoGalleryItem | null>(null);
  const googleReviews = useGoogleReviews();

  const filteredPhotos =
    photoFilter === 'All'
      ? PHOTO_GALLERY_ITEMS
      : PHOTO_GALLERY_ITEMS.filter((item) => item.category === photoFilter);

  return (
    <section id="stories" className="border-t border-[#E6DDD0] bg-white py-14 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Heading + Horizontal Swipeable Tab Controls on Mobile */}
        <Reveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#B85D3B] sm:text-sm">
              Traveler Stories &amp; Verified Social Proof
            </p>
            <h2 className="mt-2 font-editorial text-2xl font-semibold leading-tight text-[#122334] sm:text-4xl">
              Trusted by Global Families &amp; Overseas Travelers
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#475569] sm:mt-3 sm:text-base">
              Read verified Google reviews, swipe through real holiday moments, watch short customer
              reels, and see how we design effortless India and international trips for families
              flying in from abroad.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Traveler experience views"
            className="no-scrollbar -mx-4 flex flex-nowrap gap-1.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:rounded-lg sm:border sm:border-[#E6DDD0] sm:bg-[#FAF7F2] sm:p-1"
          >
            {(
              [
                { id: 'reviews', label: 'Google Reviews' },
                { id: 'photos', label: 'Holiday Photos' },
                { id: 'videos', label: 'Video Gallery' },
                { id: 'nri-family', label: 'Family & NRI Care' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[42px] cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:min-h-[38px] sm:rounded-md sm:text-sm ${
                  activeTab === tab.id
                    ? 'bg-[#122334] text-white'
                    : 'border border-[#E6DDD0] bg-[#FAF7F2] text-[#122334]/80 hover:text-[#122334] sm:border-transparent sm:bg-transparent'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </Reveal>

        {/* TAB 1: GOOGLE REVIEWS + CUSTOMER TESTIMONIALS */}
        {activeTab === 'reviews' && (
          <div className="mt-8 space-y-10 sm:mt-10 sm:space-y-12">
            {/* Live-Style Google Rating Summary Bar */}
            <div className="flex flex-col gap-4 rounded-xl border border-[#E6DDD0] bg-[#FAF7F2] p-5 sm:flex-row sm:items-center sm:justify-between sm:rounded-lg sm:p-6">
              <div className="flex items-center gap-3.5 sm:gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#E6DDD0] bg-white">
                  <svg className="h-6 w-6" viewBox="0 0 24 24" aria-hidden="true">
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
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <CountUp
                      value={Number(googleReviews.score) || 0}
                      decimals={1}
                      className="font-editorial text-2xl font-bold tabular-nums text-[#122334]"
                    />
                    <div className="flex items-center text-[#C59B43]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs leading-snug text-[#475569]">
                    Google Verified Rating · {googleReviews.totalReviews} reviews across
                    UK, USA, Australia, Canada, Italy &amp; Africa
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveTab('videos')}
                className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#122334]/20 bg-white px-4 py-2.5 text-xs font-semibold text-[#122334] transition-colors hover:border-[#C59B43] sm:w-auto sm:rounded whitespace-nowrap"
              >
                <Play className="h-3.5 w-3.5 text-[#B85D3B]" />
                <span>Watch Customer Video Stories</span>
              </button>
            </div>

            {/* Horizontal Snap Carousel on Mobile -> 3-Col Grid on Desktop */}
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-editorial text-xl font-semibold text-[#122334]">
                  Recent Google Customer Reviews
                </h3>
                <span className="text-[11px] font-medium text-[#64748B] md:hidden">
                  Swipe to read →
                </span>
              </div>
              <div className="no-scrollbar -mx-4 mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3">
                {googleReviews.reviews.map((review) => (
                  <article
                    key={review.id}
                    className="flex w-[84vw] max-w-[330px] shrink-0 snap-center flex-col justify-between rounded-xl border border-[#E6DDD0] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C59B43] hover:shadow-xl hover:shadow-[#122334]/10 md:w-auto md:max-w-none md:rounded-lg"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center text-[#C59B43]" aria-label={`${review.rating} stars`}>
                          {Array.from({ length: review.rating }).map((_, idx) => (
                            <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                          ))}
                        </div>
                        <span className="text-xs text-[#64748B]">{review.dateLabel}</span>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-[#334155]">“{review.text}”</p>
                    </div>

                    <div className="mt-4 border-t border-[#E6DDD0] pt-3">
                      <p className="text-sm font-semibold text-[#122334]">
                        {review.author}
                        {review.origin && (
                          <span className="font-normal text-[#64748B]"> — {review.origin}</span>
                        )}
                      </p>
                      {review.tripTaken && (
                        <p className="mt-0.5 text-xs text-[#64748B]">{review.tripTaken}</p>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Written NRI & Global Testimonials — Horizontal Snap on Mobile, Grid on Desktop */}
            <div className="border-t border-[#E6DDD0] pt-8 sm:pt-10">
              <div className="flex items-end justify-between gap-2">
                <div>
                  <h3 className="font-editorial text-xl font-semibold text-[#122334] sm:text-2xl">
                    Global Family &amp; Traveler Testimonials
                  </h3>
                  <p className="mt-1 text-xs text-[#475569] sm:text-sm">
                    Stories from multi-generational NRI families and international couples.
                  </p>
                </div>
                <span className="shrink-0 text-[11px] font-medium text-[#64748B] md:hidden">
                  Swipe →
                </span>
              </div>

              <div className="no-scrollbar -mx-4 mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:mt-6 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3">
                {CUSTOMER_TESTIMONIALS.map((story) => (
                  <article
                    key={story.id}
                    className="flex w-[84vw] max-w-[330px] shrink-0 snap-center flex-col justify-between rounded-xl border border-[#E6DDD0] bg-[#FAF7F2] p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C59B43] hover:shadow-xl hover:shadow-[#122334]/10 md:w-auto md:max-w-none md:rounded-lg md:p-6"
                  >
                    <div>
                      <p className="text-xs font-medium text-[#B85D3B]">
                        {story.category} · {story.origin}
                      </p>
                      <h4 className="mt-1.5 font-editorial text-lg font-semibold text-[#122334] sm:text-xl">
                        {story.familyName} — {story.origin}
                      </h4>
                      <p className="mt-1 text-xs font-medium text-[#64748B]">
                        {story.tripTitle} · {story.groupSummary}
                      </p>

                      <p className="mt-3.5 text-sm leading-relaxed text-[#334155]">
                        “{story.quote}”
                      </p>
                    </div>

                    <p className="mt-4 border-t border-[#E6DDD0] pt-3 text-xs font-medium text-[#122334]">
                      Journey delivered:{' '}
                      <span className="font-normal text-[#475569]">{story.outcome}</span>
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: REAL HOLIDAY PHOTOGRAPHS */}
        {activeTab === 'photos' && (
          <div className="mt-8 sm:mt-10">
            <div className="no-scrollbar -mx-4 flex flex-nowrap items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
              {(['All', 'Kutch & Gujarat', 'Rajasthan', 'Kerala', 'International'] as const).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setPhotoFilter(cat)}
                    className={`min-h-[42px] cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:min-h-[36px] sm:rounded ${
                      photoFilter === cat
                        ? 'bg-[#122334] text-white'
                        : 'border border-[#E6DDD0] bg-[#FAF7F2] text-[#334155] hover:border-[#C59B43]'
                    }`}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {filteredPhotos.map((photo) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxPhoto(photo)}
                  className="group relative flex cursor-pointer flex-col overflow-hidden rounded-xl border border-[#E6DDD0] bg-[#FAF7F2] text-left transition-colors hover:border-[#C59B43] sm:rounded-lg"
                >
                  <div className={`relative w-full overflow-hidden bg-[#122334] ${photo.aspectClass}`}>
                    <img
                      src={photo.image}
                      alt={photo.title}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <div className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#0C1824]/65 text-white sm:opacity-0 sm:transition-opacity sm:group-hover:opacity-100">
                      <ZoomIn className="h-4 w-4" />
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-xs font-medium text-[#B85D3B]">
                      {photo.category} · {photo.location}
                    </p>
                    <h3 className="mt-1 font-editorial text-lg font-semibold text-[#122334]">
                      {photo.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#475569]">{photo.travelerNote}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: SHORT CUSTOMER VIDEOS (VIDEO GALLERY) */}
        {activeTab === 'videos' && (
          <div className="mt-8 sm:mt-10">
            <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
              {VIDEO_REELS.map((reel) => (
                <article
                  key={reel.id}
                  className="group flex w-[76vw] max-w-[290px] shrink-0 snap-center flex-col overflow-hidden rounded-xl border border-[#E6DDD0] bg-[#FAF7F2] transition-colors hover:border-[#C59B43] sm:w-auto sm:max-w-none sm:rounded-lg"
                >
                  <button
                    type="button"
                    onClick={() => onOpenVideo(reel)}
                    className="relative aspect-[4/5] w-full cursor-pointer overflow-hidden bg-[#0C1824] text-left"
                    aria-label={`Play customer video reel: ${reel.title}`}
                  >
                    <img
                      src={reel.thumbnail}
                      alt={reel.title}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0C1824]/92 via-[#0C1824]/30 to-transparent"
                    />

                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#FAF7F2]/60 bg-[#0C1824]/65 text-white backdrop-blur-sm transition-transform duration-200 group-hover:scale-110 group-hover:bg-[#B85D3B]">
                        <Play className="ml-0.5 h-6 w-6 fill-current" />
                      </span>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 p-4 text-[#FAF7F2]">
                      <p className="text-[11px] font-medium text-[#D8B465]">
                        {reel.duration} · {reel.origin}
                      </p>
                      <h3 className="mt-1 font-editorial text-lg font-semibold leading-snug">
                        {reel.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#FAF7F2]/80">
                        {reel.traveler} · {reel.destination}
                      </p>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: FAMILY & INTERNATIONAL NRI EXPERIENCES */}
        {activeTab === 'nri-family' && (
          <div className="mt-8 space-y-8 sm:mt-10 sm:space-y-10">
            <div className="grid grid-cols-1 items-stretch overflow-hidden rounded-xl border border-[#E6DDD0] bg-[#FAF7F2] sm:rounded-lg lg:grid-cols-12">
              <div className="lg:col-span-5">
                <img
                  src={GENERATED_IMAGES.familyHeritage}
                  alt="Three generations traveling comfortably together through heritage India"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="h-full max-h-[300px] w-full object-cover lg:max-h-none lg:min-h-[320px]"
                />
              </div>
              <div className="flex flex-col justify-center p-5 sm:p-8 lg:col-span-7">
                <p className="text-xs font-semibold text-[#B85D3B]">
                  Multi-Generational Family Holiday Experiences
                </p>
                <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#122334] sm:text-3xl">
                  Built So Grandparents, Parents &amp; Children All Enjoy the Same Journey
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                  When extended families reunite in India from the UK, USA, Australia, or Canada,
                  rushed sightseeing ruins the joy. We design comfortable daily driving limits,
                  interconnected or ground-floor heritage rooms, private Force Urbania seating with
                  room for every suitcase, and dining plans respected by chefs across every stop.
                </p>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry('Multi-Generational NRI Family Holiday')}
                    className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#B85D3B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9E4B2D] sm:w-auto sm:rounded"
                  >
                    <span>Plan a Family Reunion Trip</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
              {INTERNATIONAL_EXPERIENCE_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="rounded-xl border border-[#E6DDD0] bg-white p-5 sm:rounded-lg"
                >
                  <p className="font-editorial text-sm font-semibold text-[#C59B43]">
                    {pillar.index}. International Care
                  </p>
                  <h4 className="mt-2 font-editorial text-lg font-semibold text-[#122334]">
                    {pillar.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">{pillar.detail}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Dedicated Video Reel Strip — Horizontal Snap Carousel on Mobile */}
        {activeTab !== 'videos' && (
          <div className="mt-12 border-t border-[#E6DDD0] pt-8 sm:mt-14 sm:pt-10">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-medium text-[#B85D3B]">
                  Video Gallery · Short Customer Reels
                </p>
                <h3 className="mt-1 font-editorial text-xl font-semibold text-[#122334] sm:text-2xl">
                  Watch Real Journeys Crafted by Cara Tours
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('videos')}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 self-start text-sm font-semibold text-[#122334] hover:text-[#B85D3B] sm:self-auto whitespace-nowrap"
              >
                <span>Open full video gallery</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="no-scrollbar -mx-4 mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:mt-6 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
              {VIDEO_REELS.map((reel) => (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => onOpenVideo(reel)}
                  className="group relative aspect-[16/10] w-[78vw] max-w-[300px] shrink-0 snap-center cursor-pointer overflow-hidden rounded-xl bg-[#0C1824] text-left sm:w-auto sm:max-w-none sm:rounded-lg"
                >
                  <img
                    src={reel.thumbnail}
                    alt={reel.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C1824]/90 via-[#0C1824]/30 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#FAF7F2]/60 bg-[#0C1824]/65 text-white transition-transform group-hover:scale-110 group-hover:bg-[#B85D3B]">
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    </span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-3.5 text-[#FAF7F2]">
                    <p className="text-[11px] text-[#D8B465]">
                      {reel.duration} · {reel.origin}
                    </p>
                    <p className="mt-0.5 truncate font-editorial text-base font-semibold">
                      {reel.title}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Photo Lightbox — Bottom Sheet on Mobile, Centered Modal on Desktop */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#0C1824]/85 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPhoto.title}
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="relative max-h-[92dvh] w-full max-w-4xl overflow-y-auto rounded-t-2xl bg-white sm:rounded-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              aria-label="Close photograph"
              className="absolute right-3 top-3 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#0C1824]/80 text-white hover:bg-[#122334]"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={lightboxPhoto.image}
              alt={lightboxPhoto.title}
              referrerPolicy="no-referrer"
              loading="lazy"
              decoding="async"
              className="max-h-[60dvh] w-full object-cover sm:max-h-[70vh]"
            />
            <div className="pb-safe flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-medium text-[#B85D3B]">
                  {lightboxPhoto.category} · {lightboxPhoto.location}
                </p>
                <h3 className="font-editorial text-xl font-semibold text-[#122334]">
                  {lightboxPhoto.title}
                </h3>
                <p className="mt-0.5 text-sm text-[#475569]">{lightboxPhoto.travelerNote}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const dest = lightboxPhoto.category;
                  setLightboxPhoto(null);
                  onOpenEnquiry(dest);
                }}
                className="min-h-[48px] w-full cursor-pointer rounded-lg bg-[#B85D3B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#9E4B2D] sm:min-h-[40px] sm:w-auto sm:rounded sm:text-xs whitespace-nowrap"
              >
                Plan Similar Trip
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
