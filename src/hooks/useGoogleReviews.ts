import { useEffect, useState } from 'react';
import { GoogleReview, GOOGLE_RATING_SUMMARY, GOOGLE_REVIEWS } from '../data/socialProof';

export interface GoogleReviewsData {
  /** Average rating, e.g. "4.9" */
  score: string;
  /** Total number of ratings */
  totalReviews: number;
  /** Recent reviews (shape shared with the curated fallback data) */
  reviews: GoogleReview[];
  /** true once live Places API data has replaced the curated fallback */
  live: boolean;
}

const FALLBACK: GoogleReviewsData = {
  score: GOOGLE_RATING_SUMMARY.score,
  totalReviews: GOOGLE_RATING_SUMMARY.totalReviews,
  reviews: GOOGLE_REVIEWS,
  live: false,
};

/**
 * Fetches the agency's live Google rating + reviews from /api/google-reviews.
 * Falls back cleanly to curated review data when the endpoint is unconfigured
 * (503) or unreachable, so the UI always renders meaningful social proof.
 */
export function useGoogleReviews(): GoogleReviewsData {
  const [data, setData] = useState<GoogleReviewsData>(FALLBACK);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const res = await fetch('/api/google-reviews');
        if (!res.ok) return; // keep fallback
        const live = (await res.json()) as {
          score?: string;
          totalReviews?: number;
          reviews?: GoogleReview[];
        };
        if (cancelled || !live.score || !live.reviews?.length) return;
        setData({
          score: live.score,
          totalReviews: live.totalReviews ?? FALLBACK.totalReviews,
          reviews: live.reviews,
          live: true,
        });
      } catch {
        // Network/parse error — silently keep the curated fallback.
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return data;
}
