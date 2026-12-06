import React from "react";
import { Star } from "lucide-react";
import {
  formatPolishRating,
  formatPolishReviewCount,
  type GoogleReviewsData,
} from "@/lib/google-reviews";

export default function ReviewsSection({
  data,
}: {
  data: GoogleReviewsData;
}) {
  const hasScore =
    data.rating !== null && data.userRatingCount !== null;
  const hasReviews = data.reviews.length > 0;

  return (
    <section className="bg-[var(--bg-canvas)] py-20 lg:py-28 border-t border-[var(--border-hairline)]">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        {/* Header row */}
        <div
          className={`flex flex-col gap-4 sm:flex-row sm:items-baseline sm:justify-between ${
            hasReviews ? "border-b border-[var(--border-hairline)] pb-8" : ""
          }`}
        >
          {hasScore ? (
            <div className="flex flex-wrap items-center gap-3">
              <div
                className="flex items-center gap-1"
                aria-label={`Ocena ${formatPolishRating(
                  data.rating!
                )} na 5 w Google`}
              >
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="h-4 w-4 fill-[var(--brand-accent)] text-[var(--brand-accent)]"
                    strokeWidth={1.5}
                  />
                ))}
              </div>
              <span className="font-heading text-2xl font-medium tabular-nums text-[var(--text-ink)]">
                {formatPolishRating(data.rating!)}
              </span>
              <span className="text-sm tabular-nums text-[var(--text-muted)]">
                na podstawie {formatPolishReviewCount(data.userRatingCount!)}
              </span>
            </div>
          ) : (
            <div>
              <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Wizytówka Google
              </p>
              <h2 className="font-heading text-3xl md:text-4xl font-medium leading-[1.06] tracking-[-0.02em] text-[var(--text-ink)]">
                Opinie gości
              </h2>
              <p className="mt-2 text-sm text-[var(--text-muted)]">
                Wszystkie recenzje i oceny naszych gości są dostępne bezpośrednio
                w wizytówce Bistro Poleczka w Google Maps.
              </p>
            </div>
          )}

          <a
            href={data.googleMapsUri}
            target="_blank"
            rel="noopener noreferrer"
            className={
              hasScore
                ? "text-sm font-medium text-[var(--text-ink)] underline underline-offset-4 decoration-[var(--border-strong)] transition-colors hover:text-[var(--brand-primary)] shrink-0"
                : "inline-flex items-center gap-1.5 rounded-[4px] border border-[var(--border-strong)] px-4 py-2 text-sm font-medium text-[var(--text-ink)] transition-colors hover:border-[var(--text-ink)] shrink-0"
            }
          >
            Przeczytaj opinie w Google {hasScore ? "→" : "↗"}
          </a>
        </div>

        {/* Real verbatim reviews from Google Places API (or verified Sanity fallback) */}
        {hasReviews && (
          <>
            <div className="max-w-xl divide-y divide-[var(--border-hairline)]">
              {data.reviews.map((review, idx) => (
                <blockquote
                  key={`${review.authorName}-${idx}`}
                  className="py-7"
                >
                  <p className="font-heading text-lg md:text-[20px] leading-[1.45] text-[var(--text-ink)]">
                    „{review.text}”
                  </p>
                  <footer className="mt-3 text-xs text-[var(--text-muted)]">
                    - {review.authorName} · Google
                    {review.relativePublishTimeDescription && (
                      <span> · {review.relativePublishTimeDescription}</span>
                    )}
                  </footer>
                </blockquote>
              ))}
            </div>

            <p className="mt-2 text-xs text-[var(--text-muted)]">
              Źródło:{" "}
              <a
                href={data.googleMapsUri}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 decoration-[var(--border-strong)] hover:text-[var(--text-ink)]"
              >
                Google Maps - Bistro Poleczka
              </a>
            </p>
          </>
        )}
      </div>
    </section>
  );
}
