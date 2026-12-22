"use client";

import React from "react";
import {
  DEFAULT_OPENING_HOURS,
  expandOpeningHoursToWeek,
  type OpeningHourSlot,
} from "@/lib/opening-hours";
import { useOpeningStatus } from "@/hooks/useOpeningStatus";

export type { OpeningHourSlot };

export interface ContactData {
  tagline?: string;
  title?: string;
  subtitle?: string;
  addressLabel?: string;
  locationNote?: string;
  googleMapsUrl?: string;
  phone?: string;
  phoneClean?: string;
  email?: string;
  openingHours?: OpeningHourSlot[];
  footerNote?: string;
}

export const defaultContactData: Required<ContactData> = {
  tagline: "Kontakt",
  title: "Odwiedź nas",
  subtitle:
    "Znajdziesz nas w samym sercu Wrocławia. Zarezerwuj stolik telefonicznie lub mailowo.",
  addressLabel: "ul. Stefana Jaracza 77B\n50-305 Wrocław",
  locationNote:
    "Ołbin / Śródmieście, okolice Mostów Warszawskich i Parku Stanisława Tołpy.",
  googleMapsUrl:
    "https://maps.google.com/?q=ul.+Stefana+Jaracza+77B,+50-305+Wrocław",
  phone: "+48 71 880 87 08",
  phoneClean: "+48718808708",
  email: "kontakt@bistropoleczka.pl",
  openingHours: DEFAULT_OPENING_HOURS,
  footerNote:
    "W święta oraz dni szczególne godziny mogą ulec zmianie. Sprawdź nasze social media lub zadzwoń, by potwierdzić.",
};

export default function ContactClient({
  initialData,
  socialLinks,
}: {
  initialData: ContactData | null;
  socialLinks?: {
    instagramUrl?: string;
    facebookUrl?: string;
  } | null;
}) {
  const data: Required<ContactData> = {
    tagline: initialData?.tagline?.trim() || defaultContactData.tagline,
    title: initialData?.title?.trim() || defaultContactData.title,
    subtitle: initialData?.subtitle?.trim() || defaultContactData.subtitle,
    addressLabel:
      initialData?.addressLabel?.trim() || defaultContactData.addressLabel,
    locationNote:
      initialData?.locationNote?.trim() || defaultContactData.locationNote,
    googleMapsUrl:
      initialData?.googleMapsUrl?.trim() || defaultContactData.googleMapsUrl,
    phone: initialData?.phone?.trim() || defaultContactData.phone,
    phoneClean:
      initialData?.phoneClean?.trim() || defaultContactData.phoneClean,
    email: initialData?.email?.trim() || defaultContactData.email,
    openingHours:
      initialData?.openingHours && initialData.openingHours.length > 0
        ? initialData.openingHours
        : defaultContactData.openingHours,
    footerNote:
      initialData?.footerNote?.trim() || defaultContactData.footerNote,
  };

  const displayTitle =
    data.title === "Odwiedź nas" ? "Jak do nas trafić" : data.title;
  const weekSchedule = expandOpeningHoursToWeek(data.openingHours);
  const liveStatus = useOpeningStatus(data.openingHours);
  const todayIndex = liveStatus ? liveStatus.todayDayIndex : null;

  const instagramUrl =
    socialLinks?.instagramUrl?.trim() ||
    "https://instagram.com/bistro.poleczka";
  const facebookUrl =
    socialLinks?.facebookUrl?.trim() ||
    "https://www.facebook.com/profile.php?id=61591397017136";

  return (
    <section
      id="contact"
      className="bg-[var(--bg-canvas)] py-20 lg:py-24 border-t border-[var(--border-hairline)]"
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <h2 className="mb-12 font-heading text-3xl md:text-4xl font-medium leading-[1.06] tracking-[-0.02em] text-[var(--text-ink)]">
          {displayTitle}
        </h2>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 lg:gap-12">
          {/* Column 1: Adres */}
          <div>
            <h3 className="mb-4 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Adres
            </h3>
            <p className="whitespace-pre-line text-base font-medium leading-relaxed text-[var(--text-ink)]">
              {data.addressLabel}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
              {data.locationNote}
            </p>

            <a
              href={data.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-1.5 rounded-[4px] border border-[var(--border-strong)] px-4 py-2 text-sm font-medium text-[var(--text-ink)] transition-colors hover:border-[var(--text-ink)]"
            >
              Wyznacz trasę &#8599;
            </a>
          </div>

          {/* Column 2: Godziny otwarcia */}
          <div>
            <h3 className="mb-4 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Godziny otwarcia
            </h3>
            <dl className="border-t border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
              {weekSchedule.map((day) => {
                const isToday = todayIndex === day.dayIndex;
                return (
                  <div
                    key={day.dayIndex}
                    className="flex items-baseline justify-between gap-4 py-2.5 text-sm"
                  >
                    <dt
                      className={
                        isToday
                          ? "font-semibold text-[var(--text-ink)]"
                          : "text-[var(--text-muted)]"
                      }
                    >
                      {day.name}
                      {isToday && (
                        <span className="ml-1.5 text-xs font-medium text-[var(--brand-primary)]">
                          (dziś)
                        </span>
                      )}
                      {day.isSpecialHours && (
                        <span className="ml-1.5 text-[11px] font-normal text-[var(--brand-primary)]">
                          (zmienione)
                        </span>
                      )}
                    </dt>
                    <dd
                      className={`tabular-nums text-right ${
                        day.closed
                          ? "text-[var(--text-muted)]"
                          : isToday
                          ? "font-semibold text-[var(--text-ink)]"
                          : "text-[var(--text-ink)]"
                      }`}
                    >
                      {day.hoursLabel}
                    </dd>
                  </div>
                );
              })}
            </dl>
            {data.footerNote && (
              <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
                {data.footerNote}
              </p>
            )}
          </div>

          {/* Column 3: Kontakt */}
          <div>
            <h3 className="mb-4 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Kontakt
            </h3>
            <div className="space-y-3 text-base">
              <div>
                <a
                  href={`tel:${data.phoneClean}`}
                  className="font-medium tabular-nums text-[var(--text-ink)] underline underline-offset-4 decoration-[var(--border-strong)] transition-colors hover:text-[var(--brand-primary)]"
                >
                  {data.phone}
                </a>
              </div>
              <div>
                <a
                  href={`mailto:${data.email}`}
                  className="font-medium text-[var(--text-ink)] underline underline-offset-4 decoration-[var(--border-strong)] transition-colors hover:text-[var(--brand-primary)]"
                >
                  {data.email}
                </a>
              </div>
            </div>

            <div className="mt-6 border-t border-[var(--border-hairline)] pt-4 flex items-center gap-3 text-sm text-[var(--text-muted)]">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 decoration-[var(--border-strong)] transition-colors hover:text-[var(--text-ink)]"
              >
                Instagram
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 decoration-[var(--border-strong)] transition-colors hover:text-[var(--text-ink)]"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
