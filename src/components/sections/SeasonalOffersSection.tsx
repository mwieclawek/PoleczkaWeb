import React from "react";
import Link from "next/link";
import {
  OKOLICZNOSCIOWE_OFFERS,
  SHOW_WIGILIA_OFFER,
  WIGILIA_OFFERS,
} from "@/data/catalog";

export default function SeasonalOffersSection() {
  const variants = SHOW_WIGILIA_OFFER
    ? [...WIGILIA_OFFERS, ...OKOLICZNOSCIOWE_OFFERS]
    : OKOLICZNOSCIOWE_OFFERS;

  return (
    <section className="w-full bg-[var(--bg-surface)] py-20 lg:py-28 border-y border-[var(--border-hairline)]">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Left column: Editorial serif title */}
          <div className="lg:col-span-4">
            <p className="mb-3 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[var(--brand-accent)]"
              />
              {SHOW_WIGILIA_OFFER ? "Oferty dla grup 2026/2027" : "Oferta 2026/2027"}
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-medium leading-[1.06] tracking-[-0.02em] text-[var(--text-ink)]">
              {SHOW_WIGILIA_OFFER
                ? "Spotkania wigilijne i przyjęcia okolicznościowe"
                : "Przyjęcia okolicznościowe"}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
              Organizujemy chrzciny, komunie, urodziny, rocznice oraz kameralne
              spotkania firmowe w lokalu przy ul. Jaracza 77B.
            </p>
          </div>

          {/* Right column: Compact hairline table */}
          <div className="lg:col-span-8">
            <div className="border-t border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
              {variants.map((variant) => (
                <div
                  key={variant.id}
                  className="py-5 grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                >
                  <div className="sm:col-span-6">
                    <h3 className="text-[15px] font-semibold text-[var(--text-ink)]">
                      {variant.uiName}
                    </h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-[var(--text-muted)]">
                      {variant.uiSummaryDetails}
                    </p>
                  </div>

                  <div className="sm:col-span-3 sm:text-right">
                    <span className="text-sm font-medium tabular-nums text-[var(--text-ink)]">
                      {variant.pricePerPersonGross} zł / os.
                    </span>
                  </div>

                  <div className="sm:col-span-3 sm:text-right">
                    <Link
                      href={variant.href}
                      className="text-sm font-medium text-[var(--brand-primary)] underline underline-offset-4 decoration-[var(--brand-primary)]/40 transition-colors hover:text-[var(--brand-primary-hover)] whitespace-nowrap"
                    >
                      {variant.uiLinkLabel} &rarr;
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
