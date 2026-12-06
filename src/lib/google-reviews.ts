import type { SiteSettingsData } from "@/components/sections/FooterClient";

export interface GoogleReviewItem {
  authorName: string;
  authorUri?: string;
  rating: number;
  text: string;
  relativePublishTimeDescription?: string;
}

export interface GoogleReviewsData {
  rating: number | null;
  userRatingCount: number | null;
  googleMapsUri: string;
  reviews: GoogleReviewItem[];
  source: "google_places" | "sanity" | "none";
}

interface PlacesNewReview {
  rating?: number;
  text?: { text?: string; languageCode?: string };
  originalText?: { text?: string; languageCode?: string };
  authorAttribution?: { displayName?: string; uri?: string };
  relativePublishTimeDescription?: string;
}

interface PlacesNewResponse {
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: PlacesNewReview[];
}

export const DEFAULT_GOOGLE_MAPS_URL =
  "https://maps.google.com/?q=Bistro+Poleczka+ul.+Stefana+Jaracza+77B+Wroc%C5%82aw";

/**
 * Formats a numeric Google rating in Polish locale format (e.g. 4.9 -> "4,9").
 */
export function formatPolishRating(rating: number): string {
  return rating.toFixed(1).replace(".", ",");
}

/**
 * Formats a Polish review count label with proper declension (e.g. "87 opinii w Google").
 */
export function formatPolishReviewCount(count: number): string {
  const abs = Math.abs(Math.trunc(count));
  const mod10 = abs % 10;
  const mod100 = abs % 100;

  if (abs === 1) return `${abs} opinia w Google`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `${abs} opinie w Google`;
  }
  return `${abs} opinii w Google`;
}

function buildSanityFallback(
  fallbackMapsUrl: string,
  sanityFallback?: SiteSettingsData | null
): GoogleReviewsData {
  const rating =
    typeof sanityFallback?.googleRating === "number" &&
    sanityFallback.googleRating > 0
      ? sanityFallback.googleRating
      : null;

  const userRatingCount =
    typeof sanityFallback?.googleReviewCount === "number" &&
    sanityFallback.googleReviewCount > 0
      ? sanityFallback.googleReviewCount
      : null;

  const reviews: GoogleReviewItem[] = (sanityFallback?.verifiedReviews || [])
    .filter(
      (r) =>
        r &&
        r.rating === 5 &&
        typeof r.text === "string" &&
        r.text.trim().length > 20 &&
        typeof r.authorName === "string" &&
        r.authorName.trim().length > 0
    )
    .slice(0, 3)
    .map((r) => ({
      authorName: r.authorName!.trim(),
      rating: 5,
      text: r.text!.trim(),
      relativePublishTimeDescription: r.relativeTime?.trim() || undefined,
    }));

  if (rating !== null || reviews.length > 0) {
    return {
      rating,
      userRatingCount,
      googleMapsUri: fallbackMapsUrl,
      reviews,
      source: "sanity",
    };
  }

  return {
    rating: null,
    userRatingCount: null,
    googleMapsUri: fallbackMapsUrl,
    reviews: [],
    source: "none",
  };
}

/**
 * Fetches live rating, review count, and up to 3 verbatim 5-star reviews
 * from Google Places API (New) with 24h Next.js server cache.
 * Never returns fabricated/hardcoded fallback quotes.
 */
export async function getGoogleReviews(options?: {
  fallbackMapsUrl?: string;
  sanityFallback?: SiteSettingsData | null;
}): Promise<GoogleReviewsData> {
  const fallbackMapsUrl =
    options?.fallbackMapsUrl?.trim() || DEFAULT_GOOGLE_MAPS_URL;
  const apiKey = process.env.GOOGLE_PLACES_API_KEY?.trim();
  const placeId = process.env.GOOGLE_PLACE_ID?.trim();

  if (!apiKey || !placeId) {
    return buildSanityFallback(fallbackMapsUrl, options?.sanityFallback);
  }

  try {
    const endpoint = `https://places.googleapis.com/v1/places/${encodeURIComponent(
      placeId
    )}?languageCode=pl`;

    const response = await fetch(endpoint, {
      method: "GET",
      headers: {
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask": "rating,userRatingCount,reviews,googleMapsUri",
      },
      next: { revalidate: 86400 },
    });

    if (!response.ok) {
      console.warn(
        `[GooglePlaces] Places API responded with HTTP ${response.status}`
      );
      return buildSanityFallback(fallbackMapsUrl, options?.sanityFallback);
    }

    const payload = (await response.json()) as PlacesNewResponse;
    const rating =
      typeof payload.rating === "number" && payload.rating > 0
        ? payload.rating
        : null;
    const userRatingCount =
      typeof payload.userRatingCount === "number" &&
      payload.userRatingCount > 0
        ? payload.userRatingCount
        : null;
    const googleMapsUri = payload.googleMapsUri?.trim() || fallbackMapsUrl;

    const reviews: GoogleReviewItem[] = (payload.reviews || [])
      .filter((review) => {
        const textValue =
          review.text?.text?.trim() || review.originalText?.text?.trim() || "";
        const author = review.authorAttribution?.displayName?.trim() || "";
        return (
          review.rating === 5 && textValue.length > 20 && author.length > 0
        );
      })
      .slice(0, 3)
      .map((review) => ({
        authorName: review.authorAttribution!.displayName!.trim(),
        authorUri: review.authorAttribution?.uri?.trim() || undefined,
        rating: 5,
        text: (
          review.text?.text?.trim() ||
          review.originalText?.text?.trim() ||
          ""
        ),
        relativePublishTimeDescription:
          review.relativePublishTimeDescription?.trim() || undefined,
      }));

    if (rating === null && reviews.length === 0) {
      return buildSanityFallback(googleMapsUri, options?.sanityFallback);
    }

    return {
      rating,
      userRatingCount,
      googleMapsUri,
      reviews,
      source: "google_places",
    };
  } catch (err) {
    console.warn(
      "[GooglePlaces] Failed to fetch Google reviews:",
      err instanceof Error ? err.message : "Unknown error"
    );
    return buildSanityFallback(fallbackMapsUrl, options?.sanityFallback);
  }
}
