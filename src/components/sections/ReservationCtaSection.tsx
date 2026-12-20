"use client";

import React from "react";
import Link from "next/link";
import { useReservationModal } from "@/components/ReservationModalContext";
import { useOpeningStatus } from "@/hooks/useOpeningStatus";
import type { ContactData } from "./ContactClient";

export default function ReservationCtaSection({
  contactData,
}: {
  contactData?: ContactData | null;
}) {
  const { openModal } = useReservationModal();
  const liveStatus = useOpeningStatus(contactData?.openingHours);

  const phone = contactData?.phone?.trim() || "+48 71 880 87 08";
  const phoneClean = contactData?.phoneClean?.trim() || "+48718808708";
  const singleLineAddress = contactData?.addressLabel?.trim()
    ? contactData.addressLabel.trim().replace(/\s*\n\s*/g, ", ")
    : "ul. Stefana Jaracza 77B, Wrocław";

  return (
    <section className="bg-[var(--bg-canvas)] py-20 lg:py-28 border-t border-[var(--border-hairline)]">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        {/* Contrasting dark reservation block */}
        <div className="rounded-[4px] bg-[var(--bg-dark)] p-8 md:p-14 text-[var(--text-on-dark)]">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p className="mb-3 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-on-dark-muted)]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[var(--brand-accent)]"
                />
                Rezerwacja stolika
              </p>

              <h2 className="font-heading text-3xl md:text-[42px] font-medium leading-[1.06] tracking-[-0.02em] text-[#FFFCF5]">
                Zarezerwuj stolik
              </h2>

              <p className="mt-4 text-base leading-relaxed text-[var(--text-on-dark-muted)]">
                Zgłoszenie online to prośba o stolik - potwierdzamy je e-mailem
                oraz SMS-em po sprawdzeniu sali. W pilnych sprawach albo przy
                rezerwacji na dziś zadzwońcie do nas bezpośrednio pod numer{" "}
                <a
                  href={`tel:${phoneClean}`}
                  className="font-semibold tabular-nums text-[#FFFCF5] underline underline-offset-4 decoration-[var(--brand-accent)] transition-colors hover:text-[#F5EFE4]"
                >
                  {phone}
                </a>
                .
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-white/15 pt-4 text-xs text-[var(--text-on-dark-muted)]">
                <span
                  aria-hidden="true"
                  className={`inline-block h-2 w-2 rounded-full shrink-0 ${
                    liveStatus === null
                      ? "bg-white/40"
                      : liveStatus.isOpen
                      ? "bg-[var(--status-open)]"
                      : "bg-[var(--status-closed)]"
                  }`}
                />
                <span className="tabular-nums text-[#FFFCF5]">
                  {liveStatus ? liveStatus.label : "Wt-Nd 12:00-20:00"}
                </span>
                <span aria-hidden="true">·</span>
                <span>{singleLineAddress}</span>
              </div>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={() => openModal("cta_section")}
                className="inline-flex items-center justify-center rounded-[4px] bg-[#FFFCF5] px-6 py-3 text-sm font-medium text-[var(--text-ink)] transition-colors hover:bg-[#F5EFE4] cursor-pointer"
              >
                Zarezerwuj stolik
              </button>
            </div>
          </div>
        </div>

        {/* Takeaway bar directly below dark block */}
        <div className="mt-6 flex flex-col gap-3 border-t border-[var(--border-hairline)] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-[var(--text-muted)]">
            Wolisz zjeść w domu? Zamów nasze dania online na wynos i odbierz je
            osobiście w bistro przy ul. Jaracza 77B.
          </p>
          <Link
            href="/zamow-online"
            className="shrink-0 text-sm font-medium text-[var(--brand-primary)] underline underline-offset-4 decoration-[var(--brand-primary)]/40 transition-colors hover:text-[var(--brand-primary-hover)]"
          >
            Zamów online na wynos &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
