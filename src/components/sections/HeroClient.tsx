"use client";

import React from "react";
import Link from "next/link";
import { ShoppingBag, Star } from "lucide-react";
import { useReservationModal } from "@/components/ReservationModalContext";
import { useOpeningStatus } from "@/hooks/useOpeningStatus";
import {
  formatPolishRating,
  formatPolishReviewCount,
  type GoogleReviewsData,
} from "@/lib/google-reviews";
import type { OpeningHourSlot } from "@/lib/opening-hours";
import type { MenuSectionData } from "./MenuSectionClient";

export interface HeroData {
  tagline?: string;
  titleLine1?: string;
  titleLine2?: string;
  titleLine3?: string;
  editorialHeadline?: string;
  subtitle?: string;
  ctaPrimaryText?: string;
  ctaPrimaryHref?: string;
  ctaSecondaryText?: string;
  ctaSecondaryHref?: string;
  heroImageUrl?: string;
  heroImageCaption?: string;
  heroImagePrice?: number;
}

export const defaultHeroData: Required<
  Pick<
    HeroData,
    | "tagline"
    | "titleLine1"
    | "titleLine2"
    | "titleLine3"
    | "editorialHeadline"
    | "subtitle"
    | "ctaPrimaryText"
    | "ctaPrimaryHref"
    | "ctaSecondaryText"
    | "ctaSecondaryHref"
    | "heroImageUrl"
    | "heroImageCaption"
    | "heroImagePrice"
  >
> = {
  tagline: "Wrocław · ul. Jaracza 77B",
  titleLine1: "Bistro Poleczka",
  titleLine2: "Kuchnia Polska",
  titleLine3: "",
  editorialHeadline: "Kuchnia polska bez zadęcia",
  subtitle:
    "Chcemy, żebyście czuli się u nas swobodnie, zupełnie jak u starych znajomych. Rozgośćcie się!",
  ctaPrimaryText: "Zobacz menu",
  ctaPrimaryHref: "#menu",
  ctaSecondaryText: "Zarezerwuj stolik",
  ctaSecondaryHref: "#contact",
  heroImageUrl: "/images/hero-policzki.jpg",
  heroImageCaption:
    "Korzenne policzki wołowe, puree ziemniaczane, warzywa korzenne",
  heroImagePrice: 72,
};

function resolveHeadline(data: HeroData): string {
  if (data.editorialHeadline && data.editorialHeadline.trim()) {
    return data.editorialHeadline.trim();
  }
  const l1 = (data.titleLine1 || "").trim();
  const l2 = (data.titleLine2 || "").trim();
  const l3 = (data.titleLine3 || "").trim();
  const isLegacyDefault =
    (!l1 || l1 === "Bistro Poleczka") &&
    (!l2 || l2 === "Kuchnia Polska") &&
    !l3;
  if (isLegacyDefault) {
    return defaultHeroData.editorialHeadline;
  }
  return [l1, l2, l3].filter(Boolean).join(" — ");
}

function findHeroDishPrice(
  menuData: MenuSectionData | null | undefined,
  fallbackPrice: number
): number {
  const categories = menuData?.categories || [];
  for (const cat of categories) {
    const match = cat.items?.find((item) =>
      item.name.toLowerCase().includes("policzki")
    );
    if (match && typeof match.price === "number") {
      return match.price;
    }
  }
  return fallbackPrice;
}

export default function HeroClient({
  initialData,
  openingHours,
  googleMapsUrl,
  menuData,
  googleReviews,
}: {
  initialData: HeroData | null;
  openingHours?: OpeningHourSlot[] | null;
  googleMapsUrl?: string;
  menuData?: MenuSectionData | null;
  googleReviews?: GoogleReviewsData | null;
}) {
  const { openModal } = useReservationModal();
  const liveStatus = useOpeningStatus(openingHours);

  const tagline = initialData?.tagline?.trim() || defaultHeroData.tagline;
  const headline = initialData
    ? resolveHeadline(initialData)
    : defaultHeroData.editorialHeadline;
  const subtitle = initialData?.subtitle?.trim() || defaultHeroData.subtitle;
  const menuCtaText =
    initialData?.ctaPrimaryText?.trim() || defaultHeroData.ctaPrimaryText;
  const menuCtaHref =
    initialData?.ctaPrimaryHref?.trim() || defaultHeroData.ctaPrimaryHref;
  const reserveCtaText =
    initialData?.ctaSecondaryText?.trim() || defaultHeroData.ctaSecondaryText;

  const imageUrl =
    initialData?.heroImageUrl || defaultHeroData.heroImageUrl;
  const imageCaption =
    initialData?.heroImageCaption?.trim() || defaultHeroData.heroImageCaption;
  const imagePrice =
    initialData?.heroImagePrice ??
    findHeroDishPrice(menuData, defaultHeroData.heroImagePrice);
  const mapsHref =
    googleMapsUrl ||
    "https://maps.google.com/?q=ul.+Stefana+Jaracza+77B,+50-305+Wrocław";

  return (
    <section
      id="hero"
      className="bg-[var(--bg-canvas)] py-12 md:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left column (~45%) */}
          <div className="lg:col-span-5">
            <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
              {tagline}
            </p>

            <h1 className="font-heading text-5xl md:text-6xl font-medium leading-[1.06] tracking-[-0.02em] text-[var(--text-ink)]">
              {headline}
              <span className="sr-only">
                {" "}
                — Bistro Poleczka Wrocław (Ołbin / Śródmieście, ul. Stefana
                Jaracza 77B)
              </span>
            </h1>

            <p className="mt-5 max-w-md text-base leading-relaxed text-[var(--text-muted)]">
              {subtitle}
            </p>

            {/* Primary, Order Online & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={openModal}
                className="inline-flex items-center justify-center rounded-[4px] bg-[var(--brand-primary)] px-5 py-2.5 text-sm font-medium text-[#FFFCF5] transition-colors hover:bg-[var(--brand-primary-hover)] cursor-pointer"
              >
                {reserveCtaText}
              </button>

              <Link
                href="/zamow-online"
                className="inline-flex items-center justify-center gap-2 rounded-[4px] bg-[var(--bg-dark)] px-5 py-2.5 text-sm font-medium text-[#FFFCF5] transition-colors hover:bg-[#352428]"
              >
                <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
                Zamów online
              </Link>

              <Link
                href={menuCtaHref}
                className="inline-flex items-center justify-center rounded-[4px] border border-[var(--border-strong)] px-5 py-2.5 text-sm font-medium text-[var(--text-ink)] transition-colors hover:border-[var(--text-ink)]"
              >
                {menuCtaText}
              </Link>
            </div>

            {/* Compact 2-row status & Google rating bar */}
            <div className="mt-10 border-t border-[var(--border-hairline)] pt-5 space-y-2 text-[13px] text-[var(--text-muted)]">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  aria-hidden="true"
                  className={`inline-block h-2 w-2 rounded-full shrink-0 ${
                    liveStatus === null
                      ? "bg-[var(--border-strong)]"
                      : liveStatus.isOpen
                      ? "bg-[var(--status-open)]"
                      : "bg-[var(--status-closed)]"
                  }`}
                />
                <span className="tabular-nums text-[var(--text-ink)] font-medium">
                  {liveStatus ? liveStatus.label : "Wt–Nd 12:00–20:00"}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">ok. 40–60 zł za osobę</span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {googleReviews?.rating != null &&
                googleReviews?.userRatingCount != null ? (
                  <>
                    <div
                      className="flex items-center gap-0.5"
                      aria-label={`Ocena ${formatPolishRating(
                        googleReviews.rating
                      )} na 5 w Google`}
                    >
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-3.5 w-3.5 fill-[var(--brand-accent)] text-[var(--brand-accent)]"
                          strokeWidth={1.5}
                        />
                      ))}
                    </div>
                    <span className="font-medium tabular-nums text-[var(--text-ink)]">
                      {formatPolishRating(googleReviews.rating)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <a
                      href={googleReviews.googleMapsUri || mapsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tabular-nums underline underline-offset-4 decoration-[var(--border-strong)] transition-colors hover:text-[var(--text-ink)]"
                    >
                      {formatPolishReviewCount(googleReviews.userRatingCount)}
                    </a>
                  </>
                ) : (
                  <a
                    href={googleReviews?.googleMapsUri || mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 decoration-[var(--border-strong)] transition-colors hover:text-[var(--text-ink)]"
                  >
                    Zobacz opinie gości w Google &#8599;
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right column (~55%) */}
          <div className="lg:col-span-7">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
              <img
                src={imageUrl}
                alt={imageCaption}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-3 flex items-baseline justify-between gap-4 text-xs text-[var(--text-muted)]">
              <p className="truncate">{imageCaption}</p>
              <span className="shrink-0 font-medium tabular-nums text-[var(--text-ink)]">
                {imagePrice}&nbsp;zł
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
