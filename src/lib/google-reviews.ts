import type { SiteSettingsData } from "@/components/sections/FooterClient";
import type { OpeningHourSlot } from "@/lib/opening-hours";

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

export interface PlacesNewOpeningPoint {
  day?: number;
  hour?: number;
  minute?: number;
}

export interface PlacesNewOpeningPeriod {
  open?: PlacesNewOpeningPoint;
  close?: PlacesNewOpeningPoint;
}

export interface PlacesNewOpeningHours {
  periods?: PlacesNewOpeningPeriod[];
  weekdayDescriptions?: string[];
}

interface PlacesNewResponse {
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: PlacesNewReview[];
  regularOpeningHours?: PlacesNewOpeningHours;
}

export const DEFAULT_GOOGLE_MAPS_URL =
  "https://maps.google.com/?q=Bistro+Poleczka+ul.+Stefana+Jaracza+77B+Wroc%C5%82aw";

/**
 * Shared cache TTL for Google Places API (New): 12 hours (2 requests/day).
 */
const GOOGLE_PLACES_REVALIDATE_SECONDS = 43200;

const MON_TO_SUN_DAYS: Array<{ dayIndex: number; name: string }> = [
  { dayIndex: 1, name: "Poniedziałek" },
  { dayIndex: 2, name: "Wtorek" },
  { dayIndex: 3, name: "Środa" },
  { dayIndex: 4, name: "Czwartek" },
  { dayIndex: 5, name: "Piątek" },
  { dayIndex: 6, name: "Sobota" },
  { dayIndex: 0, name: "Niedziela" },
];

function formatTimePoint(hour?: number, minute?: number): string {
  const safeHour = typeof hour === "number" ? hour : 0;
  const safeMinute = typeof minute === "number" ? minute : 0;
  return `${String(safeHour).padStart(2, "0")}:${String(safeMinute).padStart(
    2,
    "0"
  )}`;
}

/**
 * Maps Google Places API (New) `regularOpeningHours` into grouped Polish
 * `OpeningHourSlot[]` entries (Monday-to-Sunday order).
 */
export function mapGoogleOpeningHoursToSlots(
  openingHours?: PlacesNewOpeningHours | null
): OpeningHourSlot[] | null {
  if (!openingHours) return null;

  const periods = Array.isArray(openingHours.periods)
    ? openingHours.periods
    : [];

  if (periods.length > 0) {
    // Handle 24/7 venue (single period: open day 0, 00:00 without close)
    if (
      periods.length === 1 &&
      periods[0].open?.day === 0 &&
      periods[0].open?.hour === 0 &&
      (periods[0].open?.minute ?? 0) === 0 &&
      !periods[0].close
    ) {
      return [{ days: "Poniedziałek – Niedziela", hours: "00:00 – 24:00" }];
    }

    const rangesByDay = new Map<number, string[]>();

    for (const period of periods) {
      const openDay = period.open?.day;
      if (typeof openDay !== "number" || openDay < 0 || openDay > 6) continue;

      const openLabel = formatTimePoint(period.open?.hour, period.open?.minute);
      const closeLabel = period.close
        ? formatTimePoint(period.close.hour, period.close.minute)
        : "24:00";

      const range = `${openLabel} – ${closeLabel}`;
      const existing = rangesByDay.get(openDay) ?? [];
      existing.push(range);
      rangesByDay.set(openDay, existing);
    }

    if (rangesByDay.size === 0) return null;

    const dailyEntries = MON_TO_SUN_DAYS.map(({ dayIndex, name }) => {
      const ranges = rangesByDay.get(dayIndex);
      return {
        name,
        hours: ranges && ranges.length > 0 ? ranges.join(", ") : "Nieczynne",
      };
    });

    // Group consecutive days with identical hours into clean ranges
    const grouped: OpeningHourSlot[] = [];
    let i = 0;
    while (i < dailyEntries.length) {
      const start = dailyEntries[i];
      let j = i;
      while (
        j + 1 < dailyEntries.length &&
        dailyEntries[j + 1].hours === start.hours
      ) {
        j++;
      }

      const daysLabel =
        j === i
          ? start.name
          : `${start.name} – ${dailyEntries[j].name}`;

      grouped.push({
        days: daysLabel,
        hours: start.hours,
      });

      i = j + 1;
    }

    return grouped;
  }

  // Fallback to weekdayDescriptions (e.g. "poniedziałek: Zamknięte")
  const descriptions = Array.isArray(openingHours.weekdayDescriptions)
    ? openingHours.weekdayDescriptions
    : [];

  if (descriptions.length > 0) {
    const parsed: OpeningHourSlot[] = [];
    for (const line of descriptions) {
      if (typeof line !== "string") continue;
      const colonIdx = line.indexOf(":");
      if (colonIdx <= 0) continue;
      const rawDay = line.slice(0, colonIdx).trim();
      const rawHours = line.slice(colonIdx + 1).trim();
      if (!rawDay || !rawHours) continue;

      const capitalizedDay =
        rawDay.charAt(0).toLocaleUpperCase("pl-PL") + rawDay.slice(1);
      const normalizedHours =
        rawHours.toLocaleLowerCase("pl-PL").includes("zamkn") ||
        rawHours.toLocaleLowerCase("pl-PL").includes("closed")
          ? "Nieczynne"
          : rawHours.replace(/\u2009|\u202f/g, " ").replace(/\s*[-–—]\s*/g, " – ");

      parsed.push({ days: capitalizedDay, hours: normalizedHours });
    }
    return parsed.length > 0 ? parsed : null;
  }

  return null;
}

/**
 * Shared server-cached fetch to Google Places API (New).
 * Uses a single FieldMask for both reviews and regularOpeningHours (12h cache = 2 calls/day).
 */
async function fetchGooglePlaceDetails(): Promise<PlacesNewResponse | null> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY?.trim();
  const placeId = process.env.GOOGLE_PLACE_ID?.trim();

  if (!apiKey || !placeId) {
    return null;
  }

  try {
    const endpoint = `https://places.googleapis.com/v1/places/${encodeURIComponent(
      placeId
    )}?languageCode=pl`;

    const response = await fetch(endpoint, {
      method: "GET",
      headers: {
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask":
          "rating,userRatingCount,reviews,googleMapsUri,regularOpeningHours",
      },
      next: { revalidate: GOOGLE_PLACES_REVALIDATE_SECONDS },
    });

    if (!response.ok) {
      console.warn(
        `[GooglePlaces] Places API responded with HTTP ${response.status}`
      );
      return null;
    }

    return (await response.json()) as PlacesNewResponse;
  } catch (err) {
    console.warn(
      "[GooglePlaces] Failed to fetch Google Place details:",
      err instanceof Error ? err.message : "Unknown error"
    );
    return null;
  }
}

/**
 * Fetches live weekly opening hours from Google Places API (New),
 * cached for 12 hours and shared with `getGoogleReviews()`.
 */
export async function getGoogleOpeningHours(): Promise<
  OpeningHourSlot[] | null
> {
  const payload = await fetchGooglePlaceDetails();
  if (!payload?.regularOpeningHours) return null;
  return mapGoogleOpeningHoursToSlots(payload.regularOpeningHours);
}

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
 * from Google Places API (New) with 12h Next.js server cache.
 * Never returns fabricated/hardcoded fallback quotes.
 */
export async function getGoogleReviews(options?: {
  fallbackMapsUrl?: string;
  sanityFallback?: SiteSettingsData | null;
}): Promise<GoogleReviewsData> {
  const fallbackMapsUrl =
    options?.fallbackMapsUrl?.trim() || DEFAULT_GOOGLE_MAPS_URL;

  const payload = await fetchGooglePlaceDetails();
  if (!payload) {
    return buildSanityFallback(fallbackMapsUrl, options?.sanityFallback);
  }

  const rating =
    typeof payload.rating === "number" && payload.rating > 0
      ? payload.rating
      : null;
  const userRatingCount =
    typeof payload.userRatingCount === "number" && payload.userRatingCount > 0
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
}
