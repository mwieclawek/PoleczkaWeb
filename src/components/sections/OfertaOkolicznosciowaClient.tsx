"use client";

import React, { useState } from "react";
import {
  Clock,
  Download,
  Mail,
  Phone,
  Salad,
  Users,
  Utensils,
  Wine,
} from "lucide-react";

import {
  OKOLICZNOSCIOWE_OFFERS,
  OKOLICZNOSCIOWE_ORG_INFO,
  type OrgInfoItem,
} from "@/data/catalog";

const ORG_INFO_ICONS: Record<OrgInfoItem["id"], typeof Users> = {
  group: Users,
  exclusive: Utensils,
  diet: Salad,
  alcohol: Wine,
};

export default function OfertaOkolicznosciowaClient() {
  const [activePkg, setActivePkg] = useState<string>(
    OKOLICZNOSCIOWE_OFFERS[0]?.uiPackageId ?? "opcja-a"
  );

  return (
    <div className="bg-[var(--bg-canvas)] text-[var(--text-ink)]">
      {/* Hero Section */}
      <section className="py-16 md:py-24 border-b border-[var(--border-hairline)]">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <p className="mb-4 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[var(--brand-accent)]"
            />
            Bistro Poleczka · Wrocław (ul. Jaracza 77B) · Przyjęcia i spotkania
          </p>

          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-medium leading-[1.06] tracking-[-0.02em] text-[var(--text-ink)] max-w-3xl">
            Oferta Okolicznościowa 2026/2027
            <span className="sr-only">
              {" "}
              - Przyjęcia okolicznościowe, chrzciny, komunie i urodziny we
              Wrocławiu
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base md:text-lg leading-relaxed text-[var(--text-muted)]">
            Zorganizuj przyjęcie rodzinne, chrzciny, komunię, urodziny lub
            spotkanie firmowe w Bistro Poleczka we Wrocławiu (Śródmieście /
            Ołbin, ul. Stefana Jaracza 77B). Przygotowaliśmy trzy przejrzyste
            warianty menu z domową kuchnią polską na każdą okazję.
          </p>

          <p className="mt-4 text-sm font-medium text-[var(--text-ink)]">
            W celu zapytania o wolny termin lub rezerwacji prosimy o przesłanie
            wiadomości e-mail lub kontakt telefoniczny.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="mailto:kontakt@bistropoleczka.pl?subject=Zapytanie%20o%20ofert%C4%99%20okoliczno%C5%9Bciow%C4%85%202026%2F2027"
              className="inline-flex items-center justify-center gap-2 rounded-[4px] bg-[var(--brand-primary)] px-5 py-2.5 text-sm font-medium text-[#FFFCF5] transition-colors hover:bg-[var(--brand-primary-hover)] whitespace-nowrap"
            >
              <Mail className="h-4 w-4" strokeWidth={1.5} />
              Napisz maila: kontakt@bistropoleczka.pl
            </a>

            <a
              href="/oferta-okolicznosciowa-2026-2027.pdf"
              download="Oferta_Okolicznosciowa_2026_2027_Bistro_Poleczka.pdf"
              className="inline-flex items-center justify-center gap-2 rounded-[4px] border border-[var(--border-strong)] px-5 py-2.5 text-sm font-medium text-[var(--text-ink)] transition-colors hover:border-[var(--text-ink)] whitespace-nowrap"
            >
              <Download className="h-4 w-4" strokeWidth={1.5} />
              Pobierz ofertę (PDF)
            </a>

            <a
              href="tel:+48718808708"
              className="inline-flex items-center justify-center gap-2 rounded-[4px] border border-[var(--border-strong)] px-5 py-2.5 text-sm font-medium tabular-nums text-[var(--text-ink)] transition-colors hover:border-[var(--text-ink)] whitespace-nowrap"
            >
              <Phone className="h-4 w-4" strokeWidth={1.5} />
              71 880 87 08
            </a>
          </div>
        </div>
      </section>

      {/* Packages Switcher & Printed Menu */}
      <section className="bg-[var(--bg-surface)] py-20 lg:py-24 border-b border-[var(--border-hairline)]">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-heading text-3xl md:text-4xl font-medium leading-[1.06] tracking-[-0.02em] text-[var(--text-ink)]">
              Wybierz pakiet
            </h2>
            <p className="text-sm text-[var(--text-muted)]">
              Trzy warianty menu dopasowane do charakteru i długości przyjęcia
            </p>
          </div>

          {/* Package Tabs */}
          <div
            role="tablist"
            aria-label="Pakiety okolicznościowe"
            className="mb-12 grid grid-cols-1 gap-4 md:grid-cols-3"
          >
            {OKOLICZNOSCIOWE_OFFERS.map((pkg) => {
              const isSelected = activePkg === pkg.uiPackageId;
              return (
                <button
                  key={pkg.id}
                  type="button"
                  role="tab"
                  id={`okolicznosciowa-tab-${pkg.uiPackageId}`}
                  aria-selected={isSelected}
                  aria-controls={`okolicznosciowa-panel-${pkg.uiPackageId}`}
                  onClick={() => setActivePkg(pkg.uiPackageId)}
                  className={`rounded-[4px] border p-6 text-left transition-colors cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? "border-[var(--brand-primary)] bg-[#FFFFFF]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  <div>
                    <span className="block font-heading text-2xl font-medium text-[var(--text-ink)]">
                      {pkg.uiName}
                    </span>
                    <span className="mt-1 block text-xs text-[var(--text-muted)]">
                      {pkg.uiTagline}
                    </span>
                  </div>
                  <div className="mt-4 flex flex-wrap items-baseline justify-between gap-3 border-t border-[var(--border-hairline)] pt-3">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-2xl font-semibold tabular-nums text-[var(--brand-primary)]">
                        {pkg.pricePerPersonGross} zł
                      </span>
                      <span className="text-xs text-[var(--text-muted)]">
                        / os.
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs tabular-nums text-[var(--text-muted)]">
                      <Clock className="h-3.5 w-3.5" strokeWidth={1.5} />
                      {pkg.durationLabel}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Package Panels - all rendered in DOM for SEO */}
          {OKOLICZNOSCIOWE_OFFERS.map((pkg) => {
            const isActive = activePkg === pkg.uiPackageId;
            return (
              <div
                key={pkg.id}
                id={`okolicznosciowa-panel-${pkg.uiPackageId}`}
                role="tabpanel"
                aria-labelledby={`okolicznosciowa-tab-${pkg.uiPackageId}`}
                className={
                  isActive
                    ? "rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-6 sm:p-10 block"
                    : "rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-6 sm:p-10 hidden"
                }
              >
                <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#5D0B29]/20 pb-5 sm:flex-row sm:items-baseline">
                  <div>
                    <h3 className="font-heading text-2xl sm:text-3xl font-medium text-[var(--text-ink)]">
                      {pkg.uiName}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--text-muted)]">
                      {pkg.uiTagline}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 text-sm tabular-nums text-[var(--text-muted)] shrink-0">
                    <span className="font-semibold text-[var(--text-ink)]">
                      {pkg.pricePerPersonGross} zł / os.
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Czas: {pkg.durationLabel}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
                  {pkg.sections.map((section) => (
                    <div key={section.id}>
                      <div className="flex items-baseline justify-between gap-3 border-b border-[var(--border-hairline)] pb-2.5">
                        <h4 className="font-heading text-xl font-medium text-[var(--text-ink)]">
                          {section.title}
                        </h4>
                        <span className="rounded-[2px] border border-[var(--border-strong)] px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-[var(--text-muted)] shrink-0">
                          {section.uiServingBadge}
                        </span>
                      </div>
                      <p className="mt-2 text-xs text-[var(--text-muted)]">
                        {section.uiRule}
                      </p>

                      <ul className="mt-3 divide-y divide-[var(--border-hairline)]">
                        {section.options.map((option) => (
                          <li
                            key={option.id}
                            className="py-2 text-sm text-[var(--text-ink)]"
                          >
                            {option.name}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-hairline)] pt-6 sm:flex-row sm:items-center">
                  <p className="text-sm text-[var(--text-muted)]">
                    Zapytania o ten pakiet:{" "}
                    <a
                      href={`mailto:kontakt@bistropoleczka.pl?subject=Zapytanie%20o%20ofert%C4%99%20okoliczno%C5%9Bciow%C4%85:%20${encodeURIComponent(
                        pkg.uiName
                      )}`}
                      className="font-medium text-[var(--text-ink)] underline underline-offset-4"
                    >
                      kontakt@bistropoleczka.pl
                    </a>
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:kontakt@bistropoleczka.pl?subject=Zapytanie%20o%20ofert%C4%99%20okoliczno%C5%9Bciow%C4%85:%20${encodeURIComponent(
                        pkg.uiName
                      )}`}
                      className="inline-flex items-center justify-center gap-2 rounded-[4px] bg-[var(--brand-primary)] px-5 py-2.5 text-sm font-medium text-[#FFFCF5] transition-colors hover:bg-[var(--brand-primary-hover)] whitespace-nowrap"
                    >
                      <Mail className="h-4 w-4" strokeWidth={1.5} />
                      Wyślij zapytanie mailowe
                    </a>
                    <a
                      href="/oferta-okolicznosciowa-2026-2027.pdf"
                      download="Oferta_Okolicznosciowa_2026_2027_Bistro_Poleczka.pdf"
                      className="inline-flex items-center justify-center gap-2 rounded-[4px] border border-[var(--border-strong)] px-4 py-2.5 text-sm font-medium text-[var(--text-ink)] transition-colors hover:border-[var(--text-ink)] whitespace-nowrap"
                    >
                      <Download className="h-4 w-4" strokeWidth={1.5} />
                      Pobierz ofertę
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Organization Info */}
      <section className="py-20 lg:py-24 border-b border-[var(--border-hairline)]">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-4">
              <h3 className="font-heading text-3xl font-medium leading-[1.1] tracking-[-0.02em] text-[var(--text-ink)]">
                Informacje organizacyjne
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                Wszystko, co warto wiedzieć przed rezerwacją przyjęcia
                okolicznościowego.
              </p>
            </div>

            <div className="lg:col-span-8">
              <ul className="border-t border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
                {OKOLICZNOSCIOWE_ORG_INFO.map((item) => {
                  const Icon = ORG_INFO_ICONS[item.id];
                  return (
                    <li key={item.id} className="flex items-start gap-4 py-5">
                      <Icon
                        className="mt-1 h-4 w-4 shrink-0 text-[var(--brand-primary)]"
                        strokeWidth={1.5}
                      />
                      <div>
                        <h4 className="text-sm font-semibold text-[var(--text-ink)]">
                          {item.title}
                        </h4>
                        <p className="mt-1 text-sm leading-relaxed text-[var(--text-muted)]">
                          {item.text}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Contact Block */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="rounded-[4px] bg-[var(--bg-dark)] p-8 md:p-14 text-[var(--text-on-dark)]">
            <p className="mb-3 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-on-dark-muted)]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[var(--brand-accent)]"
              />
              Kontakt i rezerwacje
            </p>
            <h3 className="font-heading text-3xl md:text-4xl font-medium leading-[1.06] tracking-[-0.02em] text-[#FFFCF5]">
              Zapytaj o ofertę okolicznościową
            </h3>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-on-dark-muted)]">
              Napisz do nas lub zadzwoń, podając planowaną datę, liczbę gości i
              wybrany wariant - przygotujemy indywidualną propozycję.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="mailto:kontakt@bistropoleczka.pl?subject=Zapytanie%20o%20ofert%C4%99%20okoliczno%C5%9Bciow%C4%85%202026%2F2027"
                className="inline-flex items-center justify-center gap-2 rounded-[4px] bg-[#FFFCF5] px-5 py-2.5 text-sm font-medium text-[var(--text-ink)] transition-colors hover:bg-[#F5EFE4] whitespace-nowrap"
              >
                <Mail className="h-4 w-4" strokeWidth={1.5} />
                Napisz maila: kontakt@bistropoleczka.pl
              </a>

              <a
                href="tel:+48718808708"
                className="inline-flex items-center justify-center gap-2 rounded-[4px] border border-white/25 px-5 py-2.5 text-sm font-medium tabular-nums text-[#FFFCF5] transition-colors hover:border-white whitespace-nowrap"
              >
                <Phone className="h-4 w-4" strokeWidth={1.5} />
                71 880 87 08
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
