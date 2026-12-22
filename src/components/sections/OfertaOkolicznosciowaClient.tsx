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

type PackageId = "opcja-a" | "opcja-b" | "opcja-c";

interface MenuCategory {
  title: string;
  rule: string;
  servingType: "jednoporcjowo" | "wieloporcjowo" | "w cenie";
  items: string[];
}

interface PackageData {
  id: PackageId;
  name: string;
  tagline: string;
  price: number;
  duration: string;
  categories: MenuCategory[];
}

const packages: PackageData[] = [
  {
    id: "opcja-a",
    name: "Opcja A",
    tagline: "Uroczysty obiad serwowany na talerzach",
    price: 170,
    duration: "2,5 – 3,5 h",
    categories: [
      {
        title: "Zupa",
        rule: "Wybierz 1 · Serwowana w wazie",
        servingType: "wieloporcjowo",
        items: [
          "Rosół z naleśnikiem razowym lub makaronem",
          "Krem z białych warzyw z grzankami",
        ],
      },
      {
        title: "Dania główne",
        rule: "Wybierz 1 · Serwowane na talerzach",
        servingType: "jednoporcjowo",
        items: [
          "Pieczeń wieprzowa w sosie z kluskami śląskimi",
          "Filet z kurczaka w płatkach kukurydzianych z pieczonymi ziemniakami",
          "Schabowy z ziemniakami z koperkiem",
          "Dorsz w sosie porowym z kremową kaszą pęczak",
        ],
      },
      {
        title: "Dodatki",
        rule: "Wybierz 3 · Serwowane w miskach",
        servingType: "wieloporcjowo",
        items: [
          "Buraczki z cebulką",
          "Surówka z kiszonej kapusty",
          "Surówka z pora, marchewki i jabłka",
          "Colesław biały",
          "Colesław czerwony",
          "Marchewka z groszkiem",
          "Warzywa na gorąco z emulsją maślaną",
        ],
      },
      {
        title: "Deser",
        rule: "Wybierz 1 · Serwowany na talerzach",
        servingType: "jednoporcjowo",
        items: ["Owoce pod kruszonką", "Sernik", "Szarlotka z lodami"],
      },
      {
        title: "Napoje",
        rule: "W cenie pakietu · Możliwość alkoholu (piwo i wino) po uzgodnieniu",
        servingType: "w cenie",
        items: ["Woda", "Kawa", "Herbata"],
      },
    ],
  },
  {
    id: "opcja-b",
    name: "Opcja B",
    tagline: "Przystawka, obiad na paterach i domowe ciasta",
    price: 190,
    duration: "3 – 4 h",
    categories: [
      {
        title: "Przystawka",
        rule: "Wybierz 1 szt. · Serwowana na porcje",
        servingType: "jednoporcjowo",
        items: [
          "Tatar ze śledzia z musztardą francuską, jabłkiem i rzodkiewką",
          "Wytrawna tarta z szalotką, kozim serem, tymiankiem i miodem",
          "Sałatka Cezar",
        ],
      },
      {
        title: "Zupa",
        rule: "Wybierz 1 · Serwowana w wazie",
        servingType: "wieloporcjowo",
        items: [
          "Rosół z naleśnikiem razowym lub makaronem",
          "Krem z białych warzyw z grzankami",
        ],
      },
      {
        title: "Dania mięsne",
        rule: "Wybierz 2 · Serwowane na paterach",
        servingType: "wieloporcjowo",
        items: [
          "Pieczeń wieprzowa w sosie",
          "Filet z kurczaka w płatkach kukurydzianych",
          "Schabowy",
          "Dorsz w sosie porowym",
          "Rolada Śląska",
          "De Volaille",
        ],
      },
      {
        title: "Dodatki skrobiowe",
        rule: "Wybierz 2 · Serwowane na paterach",
        servingType: "wieloporcjowo",
        items: [
          "Kluski śląskie",
          "Pieczone ziemniaki",
          "Puree ziemniaczane",
          "Kremowe kaszotto",
          "Frytki",
        ],
      },
      {
        title: "Dodatki",
        rule: "Wybierz 3 · Serwowane w miskach",
        servingType: "wieloporcjowo",
        items: [
          "Buraczki z cebulką",
          "Buraczki zasmażane",
          "Surówka z kiszonej kapusty",
          "Surówka z pora, marchewki i jabłka",
          "Colesław biały",
          "Colesław czerwony",
          "Marchewka z groszkiem",
          "Sałatka zielona z winegretem",
          "Warzywa na gorąco z emulsją maślaną",
          "Grillowane warzywa",
        ],
      },
      {
        title: "Ciasto",
        rule: "Wybierz 2 · Serwowane na paterach",
        servingType: "wieloporcjowo",
        items: [
          "Sernik",
          "Brownie",
          "Drożdżówka z owocami i kruszonką",
          "Szarlotka",
          "Marchewkowe",
        ],
      },
      {
        title: "Napoje",
        rule: "W cenie pakietu · Możliwość alkoholu (piwo i wino) po uzgodnieniu",
        servingType: "w cenie",
        items: ["Woda", "Kawa", "Herbata", "Kompot"],
      },
    ],
  },
  {
    id: "opcja-c",
    name: "Opcja C",
    tagline: "Pełne przyjęcie z finger food i zakąskami",
    price: 210,
    duration: "4 – 5 h",
    categories: [
      {
        title: "Zupa",
        rule: "Wybierz 1 · Serwowana w wazie",
        servingType: "wieloporcjowo",
        items: [
          "Rosół z naleśnikiem razowym lub makaronem",
          "Krem z białych warzyw z grzankami",
          "Krem z zielonych szparagów",
        ],
      },
      {
        title: "Dania mięsne",
        rule: "Wybierz 2 · Serwowane na paterach",
        servingType: "wieloporcjowo",
        items: [
          "Pieczeń wieprzowa w sosie",
          "Filet z kurczaka w płatkach kukurydzianych",
          "Schabowy",
          "Dorsz w sosie porowym",
          "Rolada Śląska",
          "De Volaille",
        ],
      },
      {
        title: "Dodatki skrobiowe",
        rule: "Wybierz 2 · Serwowane na paterach",
        servingType: "wieloporcjowo",
        items: [
          "Kluski śląskie",
          "Pieczone ziemniaki",
          "Puree ziemniaczane",
          "Kremowe kaszotto",
          "Frytki",
        ],
      },
      {
        title: "Dodatki",
        rule: "Wybierz 3 · Serwowane w miskach",
        servingType: "wieloporcjowo",
        items: [
          "Buraczki z cebulką",
          "Buraczki zasmażane",
          "Surówka z kiszonej kapusty",
          "Surówka z pora, marchewki i jabłka",
          "Colesław biały",
          "Colesław czerwony",
          "Sałatka zielona z winegretem",
          "Marchewka z groszkiem",
          "Warzywa na gorąco z emulsją maślaną",
          "Grillowane warzywa",
        ],
      },
      {
        title: "Ciasto",
        rule: "Wybierz 2 · Serwowane na paterach",
        servingType: "wieloporcjowo",
        items: [
          "Sernik",
          "Brownie",
          "Drożdżówka z owocami i kruszonką",
          "Szarlotka",
          "Marchewkowe",
        ],
      },
      {
        title: "Finger food",
        rule: "Wybierz 3 szt. · Serwowane na paterach",
        servingType: "wieloporcjowo",
        items: [
          "Krokieciki z serem bursztyn na dipie ziołowym",
          "Faszerowane daktyle pieczone w boczku",
          "Tartaletki z serkiem śmietankowym i glazurowaną rzodkiewką",
          "Tartaletki z gruszką i serem z niebieską pleśnią",
          "Koreczki z camembertem i figą",
          "Kulki twarogowe z burakiem i orzechem włoskim",
          "Sakiewki z ciasta filo z camembertem i pesto pietruszkowym",
          "Sakiewki z ciasta filo z karmelizowaną cebulą i serem z niebieską pleśnią",
        ],
      },
      {
        title: "Zakąski",
        rule: "Wybierz 2 szt. · Serwowane na paterach",
        servingType: "wieloporcjowo",
        items: [
          "Tabbouleh",
          "Sałatka z pieczonym kurczakiem i selerem naciowym",
          "Sałatka z makaronem orzo, pesto i suszonymi pomidorami",
          "Caprese",
          "Sałatka jarzynowa",
          "Sałatka ziemniaczana",
          "Sałata z octem i śmietaną",
          "Zielona sałatka z winegretem",
        ],
      },
      {
        title: "Napoje",
        rule: "W cenie pakietu · Możliwość alkoholu (piwo i wino) po uzgodnieniu",
        servingType: "w cenie",
        items: ["Woda z cytryną", "Kawa", "Herbata", "Kompot"],
      },
    ],
  },
];

const orgInfoItems = [
  {
    icon: Users,
    title: "Przyjęcia rodzinne i firmowe",
    text: "Organizujemy chrzciny, komunie, urodziny, rocznice, obiady rodzinne oraz kameralne spotkania biznesowe. Skontaktuj się z nami, a dopasujemy układ sali i menu do wielkości grupy.",
  },
  {
    icon: Utensils,
    title: "Rezerwacja na wyłączność",
    text: "Przy odpowiedniej liczbie gości istnieje możliwość wynajęcia całego lokalu na wyłączność dla Twojej rodziny lub firmy.",
  },
  {
    icon: Salad,
    title: "Diety i alergie",
    text: "Poinformuj nas z wyprzedzeniem o diecie wegetariańskiej, wegańskiej, bezglutenowej czy alergiach – chętnie przygotujemy dedykowane porcje.",
  },
  {
    icon: Wine,
    title: "Alkohol (piwo i wino)",
    text: "Istnieje możliwość zamówienia alkoholu – piwa oraz wina – po wcześniejszym uzgodnieniu szczegółów podczas rezerwacji.",
  },
];

export default function OfertaOkolicznosciowaClient() {
  const [activePkg, setActivePkg] = useState<PackageId>("opcja-a");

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
            {packages.map((pkg) => {
              const isSelected = activePkg === pkg.id;
              return (
                <button
                  key={pkg.id}
                  type="button"
                  role="tab"
                  id={`okolicznosciowa-tab-${pkg.id}`}
                  aria-selected={isSelected}
                  aria-controls={`okolicznosciowa-panel-${pkg.id}`}
                  onClick={() => setActivePkg(pkg.id)}
                  className={`rounded-[4px] border p-6 text-left transition-colors cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? "border-[var(--brand-primary)] bg-[#FFFFFF]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  <div>
                    <span className="block font-heading text-2xl font-medium text-[var(--text-ink)]">
                      {pkg.name}
                    </span>
                    <span className="mt-1 block text-xs text-[var(--text-muted)]">
                      {pkg.tagline}
                    </span>
                  </div>
                  <div className="mt-4 flex flex-wrap items-baseline justify-between gap-3 border-t border-[var(--border-hairline)] pt-3">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-2xl font-semibold tabular-nums text-[var(--brand-primary)]">
                        {pkg.price} zł
                      </span>
                      <span className="text-xs text-[var(--text-muted)]">
                        / os.
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs tabular-nums text-[var(--text-muted)]">
                      <Clock className="h-3.5 w-3.5" strokeWidth={1.5} />
                      {pkg.duration}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Package Panels - all rendered in DOM for SEO */}
          {packages.map((pkg) => {
            const isActive = activePkg === pkg.id;
            return (
              <div
                key={pkg.id}
                id={`okolicznosciowa-panel-${pkg.id}`}
                role="tabpanel"
                aria-labelledby={`okolicznosciowa-tab-${pkg.id}`}
                className={
                  isActive
                    ? "rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-6 sm:p-10 block"
                    : "rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-6 sm:p-10 hidden"
                }
              >
                <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#5D0B29]/20 pb-5 sm:flex-row sm:items-baseline">
                  <div>
                    <h3 className="font-heading text-2xl sm:text-3xl font-medium text-[var(--text-ink)]">
                      {pkg.name}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--text-muted)]">
                      {pkg.tagline}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 text-sm tabular-nums text-[var(--text-muted)] shrink-0">
                    <span className="font-semibold text-[var(--text-ink)]">
                      {pkg.price} zł / os.
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Czas: {pkg.duration}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
                  {pkg.categories.map((cat) => (
                    <div key={cat.title}>
                      <div className="flex items-baseline justify-between gap-3 border-b border-[var(--border-hairline)] pb-2.5">
                        <h4 className="font-heading text-xl font-medium text-[var(--text-ink)]">
                          {cat.title}
                        </h4>
                        <span className="rounded-[2px] border border-[var(--border-strong)] px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-[var(--text-muted)] shrink-0">
                          {cat.servingType}
                        </span>
                      </div>
                      <p className="mt-2 text-xs text-[var(--text-muted)]">
                        {cat.rule}
                      </p>

                      <ul className="mt-3 divide-y divide-[var(--border-hairline)]">
                        {cat.items.map((item) => (
                          <li
                            key={item}
                            className="py-2 text-sm text-[var(--text-ink)]"
                          >
                            {item}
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
                        pkg.name
                      )}`}
                      className="font-medium text-[var(--text-ink)] underline underline-offset-4"
                    >
                      kontakt@bistropoleczka.pl
                    </a>
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:kontakt@bistropoleczka.pl?subject=Zapytanie%20o%20ofert%C4%99%20okoliczno%C5%9Bciow%C4%85:%20${encodeURIComponent(
                        pkg.name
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
                {orgInfoItems.map((item) => (
                  <li key={item.title} className="flex items-start gap-4 py-5">
                    <item.icon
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
                ))}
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
