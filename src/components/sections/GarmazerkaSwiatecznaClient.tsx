"use client";

import React from "react";
import Link from "next/link";
import {
  CalendarCheck,
  Download,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";

interface DishVariant {
  label: string;
  price: string;
  unit: string;
}

interface CateringItem {
  name: string;
  price?: string;
  unit?: string;
  badge?: "Wege" | "Opcja Wege";
  variants?: DishVariant[];
}

interface CateringCategory {
  title: string;
  subtitle: string;
  items: CateringItem[];
}

const categories: CateringCategory[] = [
  {
    title: "Zupy i dania gorące",
    subtitle: "Tradycyjne wigilijne klasyki gotowe do podgrzania",
    items: [
      {
        name: "Barszcz czerwony Wege",
        price: "34 zł",
        unit: "1 l",
        badge: "Wege",
      },
      {
        name: "Gołąbki z pęczakiem, grzybami i wieprzowiną lub Wege",
        price: "18 zł",
        unit: "szt.",
        badge: "Opcja Wege",
      },
      {
        name: "Krokiety z kapustą i grzybami",
        price: "13 zł",
        unit: "szt.",
      },
      {
        name: "Krokiety z mięsem",
        price: "15 zł",
        unit: "szt.",
      },
    ],
  },
  {
    title: "Mięsa pieczone i pasztet",
    subtitle: "Aromatyczne pieczenie i domowy pasztet na świąteczny stół",
    items: [
      {
        name: "Schab ze śliwką",
        price: "85 zł",
        unit: "kg",
      },
      {
        name: "Karkówka pieczona",
        price: "90 zł",
        unit: "kg",
      },
      {
        name: "Boczek rolowany",
        price: "80 zł",
        unit: "kg",
      },
      {
        name: "Pasztet",
        variants: [
          { label: "foremka mała", price: "32 zł", unit: "500 g" },
          { label: "foremka duża", price: "60 zł", unit: "kg" },
        ],
      },
    ],
  },
  {
    title: "Sałatki i dodatki",
    subtitle: "Klasyczne sałatki i dodatki przygotowane od podstaw",
    items: [
      {
        name: "Sałatka jarzynowa",
        price: "30 zł",
        unit: "500 g",
      },
      {
        name: "Sałatka ziemniaczana",
        price: "32 zł",
        unit: "500 g",
      },
      {
        name: "Sałatka ziemniaczana ze śledziem",
        price: "34 zł",
        unit: "500 g",
      },
      {
        name: "Ćwikła",
        price: "16 zł",
        unit: "200 g",
      },
    ],
  },
  {
    title: "Śledzie i boczniaki",
    subtitle: "Świąteczne przystawki w marynatach i kremowych sosach",
    items: [
      {
        name: "Śledzie w sosie śmietanowym",
        price: "42 zł",
        unit: "500 g",
      },
      {
        name: "Śledzie z porem i orzechem włoskim",
        price: "46 zł",
        unit: "500 g",
      },
      {
        name: "Śledzie z suszonymi pomidorami i czerwoną cebulą",
        price: "46 zł",
        unit: "500 g",
      },
      {
        name: "Boczniaki a'la śledzie z suszonymi pomidorami i czerwoną cebulą",
        price: "36 zł",
        unit: "400 g",
        badge: "Wege",
      },
    ],
  },
];

const mailtoHref =
  "mailto:kontakt@bistropoleczka.pl?subject=Zam%C3%B3wienie%20-%20Garma%C5%BCerka%20Wigilijna%202026";

export default function GarmazerkaSwiatecznaClient() {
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
            Bistro Poleczka · Wrocław (ul. Jaracza 77B) · Garmażerka Wigilijna
          </p>

          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-medium leading-[1.06] tracking-[-0.02em] text-[var(--text-ink)] max-w-3xl">
            Garmażerka Wigilijna 2026
            <span className="sr-only">
              {" "}
              - Garmażerka wigilijna i potrawy świąteczne na wynos we Wrocławiu
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base md:text-lg leading-relaxed text-[var(--text-muted)]">
            Domowe potrawy świąteczne na Twój wigilijny stół - przygotowane od
            podstaw w kuchni Bistro Poleczka przy ul. Stefana Jaracza 77B we
            Wrocławiu. Zamów z wyprzedzeniem i odbierz gotowe dania przed
            świętami.
          </p>

          {/* Dates bar */}
          <div className="mt-8 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-3">
              <span className="block text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                Przyjmowanie zamówień
              </span>
              <span className="mt-0.5 block text-sm font-semibold tabular-nums text-[var(--text-ink)]">
                Zamów do 17.12
              </span>
            </div>
            <div className="rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-dark)] px-4 py-3 text-[var(--text-on-dark)]">
              <span className="block text-[11px] uppercase tracking-[0.12em] text-[var(--text-on-dark-muted)]">
                Odbiór w lokalu
              </span>
              <span className="mt-0.5 block text-sm font-semibold tabular-nums text-[#FFFCF5]">
                23.12 do godziny 18:00
              </span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={mailtoHref}
              className="inline-flex items-center justify-center gap-2 rounded-[4px] bg-[var(--brand-primary)] px-5 py-2.5 text-sm font-medium text-[#FFFCF5] transition-colors hover:bg-[var(--brand-primary-hover)] whitespace-nowrap"
            >
              <Mail className="h-4 w-4" strokeWidth={1.5} />
              Zamów mailowo: kontakt@bistropoleczka.pl
            </a>

            <a
              href="/oferta-garmazerka-swiateczna-2026.pdf"
              download="Oferta_Swiateczna_2026_Garmazerka_Bistro_Poleczka.pdf"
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

      {/* Printed Price List */}
      <section className="bg-[var(--bg-surface)] py-20 lg:py-24 border-b border-[var(--border-hairline)]">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="mb-12 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-heading text-3xl md:text-4xl font-medium leading-[1.06] tracking-[-0.02em] text-[var(--text-ink)]">
              Cennik garmażerki wigilijnej
            </h2>
            <p className="text-sm tabular-nums text-[var(--text-muted)]">
              Wszystkie dania pakowane na wynos · Zamówienia do 17 grudnia
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2">
            {categories.map((cat) => (
              <div key={cat.title}>
                <div className="border-b border-[#5D0B29]/20 pb-3 mb-2">
                  <h3 className="font-heading text-2xl font-medium text-[var(--text-ink)]">
                    {cat.title}
                  </h3>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    {cat.subtitle}
                  </p>
                </div>

                <ul className="divide-y divide-[var(--border-hairline)]">
                  {cat.items.map((item) => (
                    <li key={item.name} className="py-3.5">
                      {item.variants ? (
                        <div className="space-y-2">
                          <span className="block text-[15px] font-semibold text-[var(--text-ink)]">
                            {item.name}
                          </span>
                          <div className="space-y-1.5">
                            {item.variants.map((variant) => (
                              <div
                                key={variant.label}
                                className="flex items-baseline justify-between gap-4 text-sm"
                              >
                                <span className="text-[var(--text-muted)]">
                                  {variant.label}
                                </span>
                                <span className="font-medium tabular-nums text-[var(--text-ink)]">
                                  {variant.price}{" "}
                                  <span className="text-xs text-[var(--text-muted)]">
                                    / {variant.unit}
                                  </span>
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-baseline justify-between gap-4">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[15px] font-medium text-[var(--text-ink)]">
                              {item.name}
                            </span>
                            {item.badge && (
                              <span className="inline-flex items-center gap-1 rounded-[2px] border border-[var(--border-strong)] px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                                <span
                                  aria-hidden="true"
                                  className="h-1 w-1 rounded-full bg-[var(--brand-accent)]"
                                />
                                {item.badge}
                              </span>
                            )}
                          </div>
                          <span className="shrink-0 text-sm font-medium tabular-nums text-[var(--text-ink)] whitespace-nowrap">
                            {item.price}{" "}
                            <span className="text-xs text-[var(--text-muted)]">
                              / {item.unit}
                            </span>
                          </span>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Organizational Info */}
      <section className="py-20 lg:py-24 border-b border-[var(--border-hairline)]">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-4">
              <h2 className="font-heading text-3xl font-medium leading-[1.1] tracking-[-0.02em] text-[var(--text-ink)]">
                Jak zamówić i odebrać?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                Najważniejsze informacje dotyczące zamówień garmażerki
                wigilijnej.
              </p>
            </div>

            <div className="lg:col-span-8">
              <ul className="border-t border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
                <li className="flex items-start gap-4 py-5">
                  <CalendarCheck
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--brand-primary)]"
                    strokeWidth={1.5}
                  />
                  <div>
                    <h3 className="text-sm font-semibold tabular-nums text-[var(--text-ink)]">
                      Zamówienia do 17.12
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--text-muted)]">
                      Zamówienia przyjmujemy do 17 grudnia mailowo (
                      <a
                        href={mailtoHref}
                        className="font-medium text-[var(--text-ink)] underline underline-offset-4"
                      >
                        kontakt@bistropoleczka.pl
                      </a>
                      ), telefonicznie pod numerem{" "}
                      <a
                        href="tel:+48718808708"
                        className="font-medium tabular-nums text-[var(--text-ink)] underline underline-offset-4"
                      >
                        71 880 87 08
                      </a>{" "}
                      oraz bezpośrednio w lokalu.
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-4 py-5">
                  <MapPin
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--brand-primary)]"
                    strokeWidth={1.5}
                  />
                  <div>
                    <h3 className="text-sm font-semibold tabular-nums text-[var(--text-ink)]">
                      Odbiór 23.12 do 18:00
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--text-muted)]">
                      Odbiór osobisty zamówionych potraw odbywa się 23 grudnia
                      do godziny 18:00 w Bistro Poleczka przy ul. Stefana
                      Jaracza 77B we Wrocławiu.
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-4 py-5">
                  <Sparkles
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--brand-primary)]"
                    strokeWidth={1.5}
                  />
                  <div>
                    <h3 className="text-sm font-semibold text-[var(--text-ink)]">
                      Wigilia firmowa w lokalu
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--text-muted)]">
                      Planujesz spotkanie wigilijne dla firmy lub bliskich w
                      naszej sali?{" "}
                      <Link
                        href="/oferta-wigilijna"
                        className="font-medium text-[var(--brand-primary)] underline underline-offset-4 hover:text-[var(--brand-primary-hover)]"
                      >
                        Zobacz ofertę wigilijną 2026 &rarr;
                      </Link>
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Dark CTA */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="rounded-[4px] bg-[var(--bg-dark)] p-8 md:p-14 text-[var(--text-on-dark)]">
            <p className="mb-3 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] tabular-nums text-[var(--text-on-dark-muted)]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[var(--brand-accent)]"
              />
              Zamów do 17.12 · Odbiór 23.12 do godziny 18:00
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-medium leading-[1.06] tracking-[-0.02em] text-[#FFFCF5]">
              Zamów garmażerkę wigilijną
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-on-dark-muted)]">
              Wyślij nam listę wybranych potraw mailowo lub zadzwoń -
              potwierdzimy Twoje zamówienie i przygotujemy wszystko na 23
              grudnia.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={mailtoHref}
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
