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

type PackageId = "standard" | "biesiada";

interface MenuCategory {
  title: string;
  rule: string;
  servingType: "jednoporcjowo" | "wieloporcjowo";
  items: string[];
}

interface PackageData {
  id: PackageId;
  name: string;
  price: number;
  duration: string;
  categories: MenuCategory[];
}

const packages: PackageData[] = [
  {
    id: "standard",
    name: "Spotkanie Wigilijne",
    price: 160,
    duration: "2,5 – 3,5 h",
    categories: [
      {
        title: "Przystawka",
        rule: "Wybierz 1 szt. · Serwowana jednoporcjowo",
        servingType: "jednoporcjowo",
        items: [
          "Tatar ze śledzia z musztardą francuską, jabłkiem i rzodkiewką",
          "Wytrawna tarta z szalotką, kozim serem, tymiankiem i miodem",
        ],
      },
      {
        title: "Zupa",
        rule: "Wybierz 1 szt. · Serwowana jednoporcjowo",
        servingType: "jednoporcjowo",
        items: [
          "Barszcz czerwony czysty z uszkami",
          "Barszcz czerwony czysty z pasztecikiem drożdżowym z kapustą i grzybami",
        ],
      },
      {
        title: "Drugie danie",
        rule: "Wybierz 1 szt. · Serwowane jednoporcjowo",
        servingType: "jednoporcjowo",
        items: [
          "Pierogi ruskie",
          "Pierogi z kapustą i grzybami",
          "Pierogi z kaszą gryczaną i wędzonym twarogiem",
          "Dorsz w sosie porowym z puree ziemniaczanym",
          "Krokiety z kapustą i grzybami",
          "Krokiety z mięsem i kapustą",
          "Gołąbki z mięsem z sosem pomidorowym lub grzybowym",
          "Gołąbki wege z sosem pomidorowym lub grzybowym",
          "Ryba po grecku z pieczonymi ziemniakami",
          "Polędwiczka wieprzowa w sosie chrzanowym z kluskami śląskimi",
          "Polędwiczka wieprzowa w sosie z zielonego pieprzu z kluskami śląskimi",
          "Bigos w chlebie",
        ],
      },
      {
        title: "Dodatki warzywne",
        rule: "Wybierz 3 szt. · Dodatki serwowane są wieloporcjowo",
        servingType: "wieloporcjowo",
        items: [
          "Kapusta z grochem",
          "Biała fasola z masłem i rozmarynem",
          "Buraczki z cebulką na zimno",
          "Buraczki z chrzanem na ciepło",
          "Surówka z kiszonej kapusty",
          "Surówka z marchewki i jabłka",
          "Mix gotowanych warzyw z masłem",
          "Sałatka ziemniaczana",
          "Sałatka ze świeżych warzyw z winagretem",
          "Carpaccio z buraka z sosem balsamicznym i rukolą",
          "Śledzie w śmietanie",
          "Śledzie w porach z orzechami włoskimi",
          "Śledzie z czerwoną cebulą i suszonymi pomidorami",
        ],
      },
      {
        title: "Desery",
        rule: "Wybierz 1 szt. · Serwowane jednoporcjowo",
        servingType: "jednoporcjowo",
        items: ["Makowiec", "Piernik", "Ciasto marchewkowe", "Sernik"],
      },
      {
        title: "Napoje",
        rule: "Wybierz 2 szt. · Możliwość alkoholu (piwo i wino) po uzgodnieniu",
        servingType: "jednoporcjowo",
        items: ["Kompot", "Kompot z suszu", "Woda z cytryną", "Kawa / herbata"],
      },
    ],
  },
  {
    id: "biesiada",
    name: "Spotkanie wigilijne biesiadne",
    price: 200,
    duration: "4 – 5 h",
    categories: [
      {
        title: "Zupa",
        rule: "Wybierz 1 szt. · Zupa serwowana jest wieloporcjowo w wazie",
        servingType: "wieloporcjowo",
        items: [
          "Barszcz czerwony czysty",
          "Barszcz czerwony czysty z pasztecikiem drożdżowym z kapustą i grzybami",
          "Barszcz z burakami i tłuczonymi ziemniakami",
          "Grzybowa",
        ],
      },
      {
        title: "Drugie danie",
        rule: "Wybierz 3 szt. · Serwowane wieloporcjowo na paterach",
        servingType: "wieloporcjowo",
        items: [
          "Pierogi ruskie",
          "Pierogi z kapustą i grzybami",
          "Pierogi z kaszą gryczaną i wędzonym twarogiem",
          "Karp smażony",
          "Krokiety z kapustą i grzybami",
          "Krokiety z mięsem i kapustą",
          "Gołąbki z mięsem z sosem pomidorowym lub grzybowym",
          "Gołąbki wege z sosem pomidorowym lub grzybowym",
          "Ryba po grecku",
          "Polędwiczka wieprzowa w sosie chrzanowym",
          "Polędwiczka wieprzowa w sosie z zielonego pieprzu",
          "Bigos",
        ],
      },
      {
        title: "Dodatki skrobiowe",
        rule: "Wybierz 1–2 szt. · Dodatki skrobiowe serwowane wieloporcjowo na półmiskach",
        servingType: "wieloporcjowo",
        items: [
          "Ziemniaki z masłem i koperkiem",
          "Puree ziemniaczane",
          "Kluski śląskie z masłem i szczypiorkiem",
          "Frytki",
        ],
      },
      {
        title: "Dodatki warzywne",
        rule: "Wybierz 3 szt. · Dodatki warzywne serwowane wieloporcjowo na półmiskach",
        servingType: "wieloporcjowo",
        items: [
          "Kapusta z grochem",
          "Biała fasola z masłem i rozmarynem",
          "Buraczki z cebulką na zimno",
          "Buraczki z chrzanem na ciepło",
          "Surówka z kiszonej kapusty",
          "Surówka z marchewki i jabłka",
          "Mix gotowanych warzyw z masłem",
          "Sałatka ziemniaczana",
          "Sałatka ze świeżych warzyw z winagretem",
          "Carpaccio z buraka z sosem balsamicznym i rukolą",
          "Śledzie w śmietanie",
          "Śledzie w porach z orzechami włoskimi",
          "Śledzie z czerwoną cebulą i suszonymi pomidorami",
        ],
      },
      {
        title: "Zakąski",
        rule: "Wybierz 5 szt. · Po 1 sztuce z każdej wybranej pozycji na osobę",
        servingType: "wieloporcjowo",
        items: [
          "Paszteciki drożdżowe z kapustą i grzybami",
          "Paszteciki drożdżowe z pieczarkami i serem",
          "Paszteciki z ciasta francuskiego ze szpinakiem i fetą",
          "Daktyle w bekonie",
          "Tartaletki z serkiem śmietankowym i grzybami na maśle",
          "Tartaletki z gruszką i serem z niebieską pleśnią",
          "Koreczki z camembertem i figą",
          "Kulki twarogowe z burakiem i orzechem włoskim",
          "Kanapeczki z serkiem śmietankowym i łososiem",
          "Kanapeczki ze śledziem, burakiem i cebulą czerwoną",
          "Jaja faszerowane",
          "Sakiewki z ciasta filo z camembertem i pesto pietruszkowym",
          "Sakiewki z ciasta filo z karmelizowaną cebulą i serem z niebieską pleśnią",
          "Kutia w tartaletce z ciasta filo",
        ],
      },
      {
        title: "Desery",
        rule: "Wybierz 2 szt. · Po 2 kawałki na osobę. Serwowane na paterach",
        servingType: "wieloporcjowo",
        items: ["Makowiec", "Piernik", "Ciasto marchewkowe", "Sernik"],
      },
      {
        title: "Napoje",
        rule: "Wybierz 2 szt. · Możliwość alkoholu (piwo i wino) po uzgodnieniu",
        servingType: "jednoporcjowo",
        items: ["Kompot", "Kompot z suszu", "Woda z cytryną", "Kawa / herbata"],
      },
    ],
  },
];

const orgInfoItems = [
  {
    icon: Users,
    title: "Wielkość grupy",
    text: "Oferta skierowana jest do grup liczących co najmniej 10 osób. Jeśli planujesz spotkanie w mniejszym gronie, skontaktuj się z nami – sprawdzimy dostępne możliwości.",
  },
  {
    icon: Utensils,
    title: "Rezerwacja na wyłączność",
    text: "Istnieje możliwość wynajęcia całego lokalu na wyłączność dla Twojej firmy lub rodziny przy odpowiedniej wielkości grupy.",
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

export default function OfertaWigilijnaClient() {
  const [activePkg, setActivePkg] = useState<PackageId>("standard");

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
            Bistro Poleczka · Wrocław (ul. Jaracza 77B) · Oferta Świąteczna
          </p>

          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-medium leading-[1.06] tracking-[-0.02em] text-[var(--text-ink)] max-w-3xl">
            Spotkania Wigilijne 2026
            <span className="sr-only">
              {" "}
              - Wigilie firmowe i spotkania świąteczne we Wrocławiu
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base md:text-lg leading-relaxed text-[var(--text-muted)]">
            Zorganizuj wigilię firmową lub uroczyste spotkanie świąteczne we
            Wrocławiu (Śródmieście / Ołbin, ul. Stefana Jaracza 77B).
            Przygotowaliśmy dwa warianty menu wigilijnego z tradycyjnymi
            potrawami przygotowywanymi od serca z lokalnych i sezonowych
            składników.
          </p>

          <p className="mt-4 text-sm font-medium text-[var(--text-ink)]">
            W celu zapytania o wolny termin lub rezerwacji prosimy o przesłanie
            wiadomości e-mail.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="mailto:kontakt@bistropoleczka.pl?subject=Zapytanie%20o%20ofert%C4%99%20wigilijn%C4%85%202026"
              className="inline-flex items-center justify-center gap-2 rounded-[4px] bg-[var(--brand-primary)] px-5 py-2.5 text-sm font-medium text-[#FFFCF5] transition-colors hover:bg-[var(--brand-primary-hover)] whitespace-nowrap"
            >
              <Mail className="h-4 w-4" strokeWidth={1.5} />
              Napisz maila: kontakt@bistropoleczka.pl
            </a>

            <a
              href="/oferta-wigilia-2026.pdf"
              download="Oferta_Wigilia_2026_Bistro_Poleczka.pdf"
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
              Dwa warianty serwisu dopasowane do charakteru spotkania
            </p>
          </div>

          {/* Package Tabs */}
          <div
            role="tablist"
            aria-label="Pakiety wigilijne"
            className="mb-12 grid grid-cols-1 gap-4 md:grid-cols-2"
          >
            {packages.map((pkg) => {
              const isSelected = activePkg === pkg.id;
              return (
                <button
                  key={pkg.id}
                  type="button"
                  role="tab"
                  id={`wigilia-tab-${pkg.id}`}
                  aria-selected={isSelected}
                  aria-controls={`wigilia-panel-${pkg.id}`}
                  onClick={() => setActivePkg(pkg.id)}
                  className={`rounded-[4px] border p-6 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? "border-[var(--brand-primary)] bg-[#FFFFFF]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  <span className="block font-heading text-2xl font-medium text-[var(--text-ink)]">
                    {pkg.name}
                  </span>
                  <div className="mt-4 flex flex-wrap items-baseline justify-between gap-3 border-t border-[var(--border-hairline)] pt-3">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-2xl font-semibold tabular-nums text-[var(--brand-primary)]">
                        {pkg.price} zł
                      </span>
                      <span className="text-xs text-[var(--text-muted)]">
                        / osoba
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs tabular-nums text-[var(--text-muted)]">
                      <Clock className="h-3.5 w-3.5" strokeWidth={1.5} />
                      Czas: {pkg.duration}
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
                id={`wigilia-panel-${pkg.id}`}
                role="tabpanel"
                aria-labelledby={`wigilia-tab-${pkg.id}`}
                className={
                  isActive
                    ? "rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-6 sm:p-10 block"
                    : "rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-6 sm:p-10 hidden"
                }
              >
                <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#5D0B29]/20 pb-5 sm:flex-row sm:items-baseline">
                  <h3 className="font-heading text-2xl sm:text-3xl font-medium text-[var(--text-ink)]">
                    {pkg.name}
                  </h3>
                  <div className="flex items-center gap-4 text-sm tabular-nums text-[var(--text-muted)]">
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
                      href={`mailto:kontakt@bistropoleczka.pl?subject=Zapytanie%20o%20pakiet%20wigilijny:%20${encodeURIComponent(pkg.name)}`}
                      className="font-medium text-[var(--text-ink)] underline underline-offset-4"
                    >
                      kontakt@bistropoleczka.pl
                    </a>
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:kontakt@bistropoleczka.pl?subject=Zapytanie%20o%20pakiet%20wigilijny:%20${encodeURIComponent(pkg.name)}`}
                      className="inline-flex items-center justify-center gap-2 rounded-[4px] bg-[var(--brand-primary)] px-5 py-2.5 text-sm font-medium text-[#FFFCF5] transition-colors hover:bg-[var(--brand-primary-hover)] whitespace-nowrap"
                    >
                      <Mail className="h-4 w-4" strokeWidth={1.5} />
                      Wyślij zapytanie mailowe
                    </a>
                    <a
                      href="/oferta-wigilia-2026.pdf"
                      download="Oferta_Wigilia_2026_Bistro_Poleczka.pdf"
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
                Wszystko, co warto wiedzieć przed rezerwacją spotkania
                świątecznego.
              </p>
            </div>

            <div className="lg:col-span-8">
              <ul className="border-t border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
                {orgInfoItems.map((item) => (
                  <li
                    key={item.title}
                    className="flex items-start gap-4 py-5"
                  >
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
              Zapytaj o ofertę wigilijną
            </h3>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-on-dark-muted)]">
              W celu zapytania o dostępność terminu lub rezerwacji prosimy o
              kontakt mailowy lub telefoniczny.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="mailto:kontakt@bistropoleczka.pl?subject=Zapytanie%20o%20ofert%C4%99%20wigilijn%C4%85%202026"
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
