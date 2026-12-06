import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import { OpeningHoursSync } from "@/components/ReservationModalContext";
import { CookieSettingsButton } from "@/components/CookieBanner";
import { getContactData } from "@/lib/sanity-data";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Polityka Prywatności - Bistro Poleczka | bistropoleczka.pl",
  description:
    "Polityka prywatności i plików cookies serwisu bistropoleczka.pl oraz systemu rezerwacji stolików restauracji Bistro Poleczka we Wrocławiu.",
  alternates: {
    canonical: "https://bistropoleczka.pl/polityka-prywatnosci",
  },
  openGraph: {
    title: "Polityka Prywatności - Bistro Poleczka | bistropoleczka.pl",
    description:
      "Zasady przetwarzania i ochrony danych osobowych oraz plików cookies w serwisie bistropoleczka.pl (BWS GASTRO sp. z o.o.).",
    url: "https://bistropoleczka.pl/polityka-prywatnosci",
    siteName: "Bistro Poleczka",
    locale: "pl_PL",
    type: "website",
  },
};

const TOC_ITEMS = [
  {
    id: "postanowienia-ogolne",
    label: "1. Postanowienia ogólne i Administrator",
  },
  {
    id: "cele-i-podstawy",
    label: "2. Cele, zakres i podstawy prawne",
  },
  {
    id: "odbiorcy-danych",
    label: "3. Odbiorcy danych i transfer poza EOG",
  },
  {
    id: "prawa-uzytkownika",
    label: "4. Prawa osób, których dane dotyczą",
  },
  {
    id: "cookies-i-logi",
    label: "5. Polityka plików cookies i logi",
  },
  {
    id: "postanowienia-koncowe",
    label: "6. Postanowienia końcowe",
  },
];

export default async function PolitykaPrywatnosciPage() {
  const contactData = await getContactData();

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-ink)] flex flex-col">
      <OpeningHoursSync
        openingHours={contactData?.openingHours}
        phone={contactData?.phone}
        phoneClean={contactData?.phoneClean}
      />
      <Navbar />

      <main className="flex-1">
        {/* Editorial header */}
        <section className="border-b border-[var(--border-hairline)] py-16 lg:py-20">
          <div className="mx-auto max-w-[1200px] px-5 md:px-8">
            <p className="mb-3 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[var(--brand-accent)]"
              />
              Informacje prawne · RODO i PKE
            </p>
            <h1 className="font-heading text-4xl sm:text-5xl font-medium leading-[1.06] tracking-[-0.02em] text-[var(--text-ink)] max-w-3xl">
              Polityka Prywatności serwisu bistropoleczka.pl
            </h1>
            <p className="mt-4 text-sm tabular-nums text-[var(--text-muted)]">
              Data ostatniej aktualizacji: 06.12.2026
            </p>
          </div>
        </section>

        {/* Two-column legal layout */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-[1200px] px-5 md:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
              {/* Sticky left table of contents */}
              <aside className="lg:col-span-3 lg:sticky lg:top-24 self-start">
                <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  Spis treści
                </p>
                <nav
                  aria-label="Spis treści Polityki Prywatności"
                  className="border-t border-[var(--border-hairline)]"
                >
                  <ul className="divide-y divide-[var(--border-hairline)]">
                    {TOC_ITEMS.map((item) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="block py-3 text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--text-ink)]"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>

                <div className="mt-6 border-t border-[var(--border-hairline)] pt-5 text-xs leading-relaxed text-[var(--text-muted)]">
                  Pytania dotyczące danych osobowych:{" "}
                  <a
                    href="mailto:kontakt@bistropoleczka.pl"
                    className="font-medium text-[var(--text-ink)] underline underline-offset-4 decoration-[var(--border-strong)] hover:text-[var(--brand-primary)]"
                  >
                    kontakt@bistropoleczka.pl
                  </a>
                </div>
              </aside>

              {/* Main legal content */}
              <div className="lg:col-span-9 space-y-12 text-[15px] leading-relaxed text-[var(--text-ink)]">
                {/* 1. Postanowienia ogólne i Administrator Danych */}
                <article
                  id="postanowienia-ogolne"
                  className="scroll-mt-24 border-b border-[var(--border-hairline)] pb-12"
                >
                  <h2 className="font-heading text-2xl md:text-3xl font-medium leading-[1.15] tracking-[-0.015em] text-[var(--text-ink)]">
                    1. Postanowienia ogólne i Administrator Danych
                  </h2>

                  <p className="mt-4 text-[var(--text-muted)]">
                    Niniejsza Polityka Prywatności określa zasady przetwarzania i
                    ochrony danych osobowych użytkowników korzystających ze
                    strony internetowej bistropoleczka.pl oraz dostępnego w jej
                    ramach autorskiego systemu rezerwacji stolików.
                  </p>

                  <div className="mt-6 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
                    <p className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--text-muted)]">
                      Administratorem danych osobowych jest:
                    </p>
                    <p className="mt-2 text-base font-semibold text-[var(--text-ink)]">
                      BWS GASTRO SPÓŁKA Z OGRANICZONĄ ODPOWIEDZIALNOŚCIĄ
                      (prowadząca restaurację Bistro Poleczka)
                    </p>

                    <dl className="mt-4 border-t border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)] text-sm">
                      <div className="flex flex-col sm:flex-row sm:justify-between gap-1 py-2.5">
                        <dt className="text-[var(--text-muted)]">
                          Adres siedziby
                        </dt>
                        <dd className="font-medium tabular-nums sm:text-right">
                          ul. Stefana Jaracza 77B, 50-305 Wrocław
                        </dd>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:justify-between gap-1 py-2.5">
                        <dt className="text-[var(--text-muted)]">KRS</dt>
                        <dd className="font-medium tabular-nums sm:text-right">
                          0001253659 (Sąd Rejonowy dla Wrocławia-Fabrycznej we
                          Wrocławiu, VI Wydział Gospodarczy Krajowego Rejestru
                          Sądowego)
                        </dd>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:justify-between gap-1 py-2.5">
                        <dt className="text-[var(--text-muted)]">
                          Kapitał zakładowy
                        </dt>
                        <dd className="font-medium tabular-nums sm:text-right">
                          6 000,00 zł
                        </dd>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:justify-between gap-1 py-2.5">
                        <dt className="text-[var(--text-muted)]">NIP</dt>
                        <dd className="font-medium tabular-nums sm:text-right">
                          8982334355
                        </dd>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:justify-between gap-1 py-2.5">
                        <dt className="text-[var(--text-muted)]">REGON</dt>
                        <dd className="font-medium tabular-nums sm:text-right">
                          544857794
                        </dd>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:justify-between gap-1 py-2.5">
                        <dt className="text-[var(--text-muted)]">
                          Adres e-mail
                        </dt>
                        <dd className="font-medium sm:text-right">
                          <a
                            href="mailto:kontakt@bistropoleczka.pl"
                            className="underline underline-offset-4 decoration-[var(--border-strong)] hover:text-[var(--brand-primary)]"
                          >
                            kontakt@bistropoleczka.pl
                          </a>
                        </dd>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:justify-between gap-1 py-2.5">
                        <dt className="text-[var(--text-muted)]">
                          Numer telefonu
                        </dt>
                        <dd className="font-medium tabular-nums sm:text-right">
                          <a
                            href="tel:+48718808708"
                            className="underline underline-offset-4 decoration-[var(--border-strong)] hover:text-[var(--brand-primary)]"
                          >
                            +48 71 880 87 08
                          </a>
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <p className="mt-6 text-[var(--text-muted)]">
                    Dane osobowe przetwarzane są zgodnie z Rozporządzeniem
                    Parlamentu Europejskiego i Rady (UE) 2016/679 z dnia 27
                    kwietnia 2016 r. (RODO) oraz ustawą z dnia 12 lipca 2024 r. –
                    Prawo komunikacji elektronicznej (PKE).
                  </p>
                  <p className="mt-4 text-[var(--text-muted)]">
                    Polityka dotyczy serwisu bistropoleczka.pl oraz wbudowanego
                    w niego systemu rezerwacji stolików. Składanie zamówień
                    online na wynos lub z dostawą (podstrona{" "}
                    <Link
                      href="/zamow-online"
                      className="font-medium text-[var(--text-ink)] underline underline-offset-4 decoration-[var(--border-strong)] hover:text-[var(--brand-primary)]"
                    >
                      /zamow-online
                    </Link>
                    ) odbywa się za pośrednictwem odrębnej platformy GoPOS /
                    GoOrder, w ramach której obowiązują odrębny regulamin oraz
                    odrębna polityka prywatności.
                  </p>
                </article>

                {/* 2. Cele, zakres, podstawy prawne i okres przetwarzania danych */}
                <article
                  id="cele-i-podstawy"
                  className="scroll-mt-24 border-b border-[var(--border-hairline)] pb-12"
                >
                  <h2 className="font-heading text-2xl md:text-3xl font-medium leading-[1.15] tracking-[-0.015em] text-[var(--text-ink)]">
                    2. Cele, zakres, podstawy prawne i okres przetwarzania danych
                  </h2>

                  <p className="mt-4 text-[var(--text-muted)]">
                    W ramach funkcjonowania serwisu przetwarzamy dane osobowe w
                    następujących celach:
                  </p>

                  <div className="mt-6 divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)]">
                    <div className="py-5 space-y-2">
                      <h3 className="text-base font-semibold text-[var(--text-ink)]">
                        Obsługa rezerwacji stolików (własny system rezerwacji
                        online)
                      </h3>
                      <p className="text-sm text-[var(--text-muted)]">
                        <strong className="text-[var(--text-ink)]">
                          Zakres danych:
                        </strong>{" "}
                        imię i nazwisko, numer telefonu, adres e-mail, data i
                        godzina wizyty, liczba gości oraz ewentualne dobrowolne
                        uwagi do rezerwacji (np. informacje o alergiach
                        pokarmowych, preferencjach lub okazji).
                      </p>
                      <p className="text-sm text-[var(--text-muted)]">
                        <strong className="text-[var(--text-ink)]">Cel:</strong>{" "}
                        przyjęcie, weryfikacja i obsługa rezerwacji w
                        wewnętrznym panelu lokalu, wysyłka automatycznych
                        potwierdzeń, powiadomień o zmianie statusu oraz
                        przypomnień drogą e-mailową i SMS-ową, a także kontakt w
                        sprawach organizacyjnych.
                      </p>
                      <p className="text-sm text-[var(--text-muted)]">
                        <strong className="text-[var(--text-ink)]">
                          Podstawa prawna:
                        </strong>{" "}
                        art. 6 ust. 1 lit. b RODO (niezbędność do wykonania
                        umowy lub podjęcia działań przed jej zawarciem). Jeżeli
                        użytkownik dobrowolnie poda w polu uwag informacje
                        dotyczące zdrowia (np. alergie), podstawą ich
                        przetwarzania jest wyraźna zgoda – art. 9 ust. 2 lit. a
                        RODO.
                      </p>
                      <p className="text-sm text-[var(--text-muted)]">
                        <strong className="text-[var(--text-ink)]">
                          Okres przechowywania:
                        </strong>{" "}
                        przez czas realizacji rezerwacji, a następnie do upływu
                        terminu przedawnienia ewentualnych roszczeń (co do zasady
                        3 lata, a w przypadku roszczeń konsumenckich do 6 lat).
                      </p>
                    </div>

                    <div className="py-5 space-y-2">
                      <h3 className="text-base font-semibold text-[var(--text-ink)]">
                        Obsługa zapytań kontaktowych oraz ofert
                        okolicznościowych i cateringowych
                      </h3>
                      <p className="text-sm text-[var(--text-muted)]">
                        <strong className="text-[var(--text-ink)]">
                          Zakres danych:
                        </strong>{" "}
                        dane przekazane w korespondencji e-mailowej lub podczas
                        rozmowy telefonicznej (m.in. imię i nazwisko, dane
                        kontaktowe, treść zapytania dotyczącego np. rezerwacji
                        grupowych czy ofert świątecznych).
                      </p>
                      <p className="text-sm text-[var(--text-muted)]">
                        <strong className="text-[var(--text-ink)]">
                          Podstawa prawna:
                        </strong>{" "}
                        art. 6 ust. 1 lit. b RODO (działania przed zawarciem
                        umowy) lub art. 6 ust. 1 lit. f RODO (prawnie
                        uzasadniony interes Administratora polegający na
                        udzieleniu odpowiedzi i obsłudze gości).
                      </p>
                      <p className="text-sm text-[var(--text-muted)]">
                        <strong className="text-[var(--text-ink)]">
                          Okres przechowywania:
                        </strong>{" "}
                        do czasu zakończenia korespondencji lub wniesienia
                        skutecznego sprzeciwu, nie dłużej niż do upływu terminów
                        przedawnienia roszczeń.
                      </p>
                    </div>

                    <div className="py-5 space-y-2">
                      <h3 className="text-base font-semibold text-[var(--text-ink)]">
                        Realizacja obowiązków księgowych i podatkowych (w
                        przypadku wystawiania faktur lub rozliczania
                        zadatków/zamówień okolicznościowych)
                      </h3>
                      <p className="text-sm text-[var(--text-muted)]">
                        <strong className="text-[var(--text-ink)]">
                          Podstawa prawna:
                        </strong>{" "}
                        art. 6 ust. 1 lit. c RODO w związku z przepisami
                        podatkowymi i ustawą o rachunkowości.
                      </p>
                      <p className="text-sm text-[var(--text-muted)]">
                        <strong className="text-[var(--text-ink)]">
                          Okres przechowywania:
                        </strong>{" "}
                        5 lat, licząc od końca roku kalendarzowego, w którym
                        upłynął termin płatności podatku.
                      </p>
                    </div>

                    <div className="py-5 space-y-2">
                      <h3 className="text-base font-semibold text-[var(--text-ink)]">
                        Ustalenie, dochodzenie lub obrona przed roszczeniami
                      </h3>
                      <p className="text-sm text-[var(--text-muted)]">
                        <strong className="text-[var(--text-ink)]">
                          Podstawa prawna:
                        </strong>{" "}
                        art. 6 ust. 1 lit. f RODO (prawnie uzasadniony interes
                        Administratora).
                      </p>
                      <p className="text-sm text-[var(--text-muted)]">
                        <strong className="text-[var(--text-ink)]">
                          Okres przechowywania:
                        </strong>{" "}
                        do czasu upływu ustawowych terminów przedawnienia
                        roszczeń.
                      </p>
                    </div>

                    <div className="py-5 space-y-2">
                      <h3 className="text-base font-semibold text-[var(--text-ink)]">
                        Analityka ruchu, badanie użyteczności strony oraz
                        działania marketingowe
                      </h3>
                      <p className="text-sm text-[var(--text-muted)]">
                        <strong className="text-[var(--text-ink)]">
                          Zakres danych:
                        </strong>{" "}
                        zanonimizowane lub pseudonimizowane dane o sposobie
                        korzystania z serwisu (odwiedzane podstrony, czas
                        wizyty, źródło ruchu, mapy cieplne, kliknięcia, typ
                        urządzenia i przeglądarki, przybliżona lokalizacja).
                      </p>
                      <p className="text-sm text-[var(--text-muted)]">
                        <strong className="text-[var(--text-ink)]">
                          Podstawa prawna:
                        </strong>{" "}
                        art. 6 ust. 1 lit. a RODO (dobrowolna zgoda wyrażona w
                        banerze cookies) oraz przepisy PKE w zakresie
                        przechowywania i uzyskiwania dostępu do informacji na
                        urządzeniu końcowym użytkownika.
                      </p>
                      <p className="text-sm text-[var(--text-muted)]">
                        <strong className="text-[var(--text-ink)]">
                          Okres przechowywania:
                        </strong>{" "}
                        do czasu wycofania zgody lub wygaśnięcia/usunięcia
                        odpowiednich plików cookies (zgodnie z ustawieniami
                        poszczególnych narzędzi, zazwyczaj do 14 miesięcy).
                      </p>
                    </div>
                  </div>

                  <p className="mt-6 text-[var(--text-muted)]">
                    Podanie danych w formularzu rezerwacji jest dobrowolne, lecz
                    niezbędne do dokonania i potwierdzenia rezerwacji.
                    Administrator nie podejmuje wobec użytkowników decyzji
                    opartych wyłącznie na zautomatyzowanym przetwarzaniu, w tym
                    profilowaniu, wywołujących skutki prawne (art. 22 RODO).
                  </p>
                </article>

                {/* 3. Odbiorcy danych i przekazywanie danych poza EOG */}
                <article
                  id="odbiorcy-danych"
                  className="scroll-mt-24 border-b border-[var(--border-hairline)] pb-12"
                >
                  <h2 className="font-heading text-2xl md:text-3xl font-medium leading-[1.15] tracking-[-0.015em] text-[var(--text-ink)]">
                    3. Odbiorcy danych i przekazywanie danych poza EOG
                  </h2>

                  <p className="mt-4 text-[var(--text-muted)]">
                    System rezerwacji na stronie bistropoleczka.pl jest
                    rozwiązaniem własnym Administratora – dane rezerwacyjne nie
                    są sprzedawane ani udostępniane zewnętrznym portalom
                    rezerwacyjnym. W celu technicznego działania serwisu, wysyłki
                    powiadomień oraz obsługi spółki korzystamy z zaufanych
                    podmiotów przetwarzających dane na nasze zlecenie:
                  </p>

                  <ul className="mt-5 divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)] text-sm text-[var(--text-muted)]">
                    <li className="py-3.5">
                      <strong className="text-[var(--text-ink)]">
                        Google Ireland Limited / Google LLC
                      </strong>{" "}
                      – infrastruktura hostingowa i bazodanowa (Firebase App
                      Hosting, Cloud Firestore, Cloud Functions), poczta
                      elektroniczna (Google Workspace) oraz narzędzia
                      analityczne i mapowe (Google Analytics 4, Mapy/Opinie
                      Google).
                    </li>
                    <li className="py-3.5">
                      <strong className="text-[var(--text-ink)]">
                        Microsoft Ireland Operations Limited / Microsoft
                        Corporation
                      </strong>{" "}
                      – analityka zachowań i użyteczności strony (Microsoft
                      Clarity).
                    </li>
                    <li className="py-3.5">
                      <strong className="text-[var(--text-ink)]">
                        Resend (Plus Five Five, Inc.)
                      </strong>{" "}
                      – obsługa techniczna wysyłki transakcyjnych wiadomości
                      e-mail (potwierdzenia i aktualizacje statusu rezerwacji).
                    </li>
                    <li className="py-3.5">
                      <strong className="text-[var(--text-ink)]">Zadarma</strong>{" "}
                      – obsługa bramki SMS do wysyłki powiadomień transakcyjnych
                      dotyczących rezerwacji.
                    </li>
                    <li className="py-3.5">
                      <strong className="text-[var(--text-ink)]">
                        Telegram FZ-LLC
                      </strong>{" "}
                      – obsługa wewnętrznych powiadomień operacyjnych dla
                      personelu restauracji o złożonych rezerwacjach.
                    </li>
                    <li className="py-3.5">
                      <strong className="text-[var(--text-ink)]">
                        Sanity AS
                      </strong>{" "}
                      – dostawca systemu zarządzania treścią (CMS) serwującego
                      treści strony.
                    </li>
                    <li className="py-3.5">
                      <strong className="text-[var(--text-ink)]">
                        Podmioty świadczące usługi księgowe, prawne oraz
                        wsparcie techniczne
                      </strong>{" "}
                      – wyłącznie w zakresie niezbędnym do realizacji ich usług
                      na rzecz spółki.
                    </li>
                  </ul>

                  <p className="mt-6 text-[var(--text-muted)]">
                    W związku z wykorzystywaniem narzędzi chmurowych i
                    komunikacyjnych (m.in. Google, Microsoft, Resend, Telegram)
                    dane mogą być przekazywane poza Europejski Obszar
                    Gospodarczy (EOG), w szczególności do Stanów Zjednoczonych.
                    W odniesieniu do dostawców z USA transfer odbywa się na
                    podstawie decyzji Komisji Europejskiej stwierdzającej
                    odpowiedni stopień ochrony w ramach programu EU–U.S. Data
                    Privacy Framework (DPF) lub na podstawie Standardowych
                    Klauzul Umownych (SCC) zatwierdzonych przez Komisję
                    Europejską. W pozostałych przypadkach Administrator stosuje
                    odpowiednie zabezpieczenia przewidziane w rozdziale V RODO
                    oraz zasadę minimalizacji przekazywanych danych.
                  </p>
                </article>

                {/* 4. Prawa osób, których dane dotyczą */}
                <article
                  id="prawa-uzytkownika"
                  className="scroll-mt-24 border-b border-[var(--border-hairline)] pb-12"
                >
                  <h2 className="font-heading text-2xl md:text-3xl font-medium leading-[1.15] tracking-[-0.015em] text-[var(--text-ink)]">
                    4. Prawa osób, których dane dotyczą
                  </h2>

                  <p className="mt-4 text-[var(--text-muted)]">
                    Każdej osobie, której dane osobowe przetwarzamy, przysługuje
                    prawo do:
                  </p>

                  <ul className="mt-4 list-disc pl-5 space-y-2 text-sm text-[var(--text-muted)]">
                    <li>
                      dostępu do swoich danych oraz otrzymania ich kopii (art.
                      15 RODO);
                    </li>
                    <li>
                      sprostowania nieprawidłowych lub uzupełnienia
                      niekompletnych danych (art. 16 RODO);
                    </li>
                    <li>
                      usunięcia danych – tzw. „prawo do bycia zapomnianym” (art.
                      17 RODO);
                    </li>
                    <li>ograniczenia przetwarzania danych (art. 18 RODO);</li>
                    <li>
                      przenoszenia danych przetwarzanych w sposób zautomatyzowany
                      na podstawie umowy lub zgody (art. 20 RODO);
                    </li>
                    <li>
                      wniesienia sprzeciwu wobec przetwarzania opartego na
                      prawnie uzasadnionym interesie Administratora (art. 21
                      RODO);
                    </li>
                    <li>
                      cofnięcia zgody w dowolnym momencie (bez wpływu na
                      zgodność z prawem przetwarzania dokonanego przed jej
                      wycofaniem);
                    </li>
                    <li>
                      wniesienia skargi do organu nadzorczego – Prezesa Urzędu
                      Ochrony Danych Osobowych (szczegóły na stronie{" "}
                      <a
                        href="https://uodo.gov.pl"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[var(--text-ink)] underline underline-offset-4 decoration-[var(--border-strong)] hover:text-[var(--brand-primary)]"
                      >
                        uodo.gov.pl
                      </a>
                      ).
                    </li>
                  </ul>

                  <p className="mt-5 text-[var(--text-muted)]">
                    Aby skorzystać z powyższych praw, wystarczy wysłać wiadomość
                    na adres{" "}
                    <a
                      href="mailto:kontakt@bistropoleczka.pl"
                      className="font-medium text-[var(--text-ink)] underline underline-offset-4 decoration-[var(--border-strong)] hover:text-[var(--brand-primary)]"
                    >
                      kontakt@bistropoleczka.pl
                    </a>
                    .
                  </p>
                </article>

                {/* 5. Polityka plików cookies, narzędzia analityczne i logi serwera */}
                <article
                  id="cookies-i-logi"
                  className="scroll-mt-24 border-b border-[var(--border-hairline)] pb-12"
                >
                  <h2 className="font-heading text-2xl md:text-3xl font-medium leading-[1.15] tracking-[-0.015em] text-[var(--text-ink)]">
                    5. Polityka plików cookies, narzędzia analityczne i logi
                    serwera
                  </h2>

                  <p className="mt-4 text-[var(--text-muted)]">
                    Serwis bistropoleczka.pl korzysta z plików cookies oraz
                    mechanizmów pamięci przeglądarki (np. localStorage).
                  </p>

                  <h3 className="mt-6 text-base font-semibold text-[var(--text-ink)]">
                    Rodzaje wykorzystywanych cookies i technologii:
                  </h3>

                  <ul className="mt-3 list-disc pl-5 space-y-2.5 text-sm text-[var(--text-muted)]">
                    <li>
                      <strong className="text-[var(--text-ink)]">
                        Niezbędne (techniczne):
                      </strong>{" "}
                      służą do prawidłowego wyświetlania serwisu, zapewnienia
                      bezpieczeństwa oraz zapamiętania decyzji użytkownika
                      podjętej w banerze cookies. Są aktywne domyślnie i nie
                      wymagają zgody.
                    </li>
                    <li>
                      <strong className="text-[var(--text-ink)]">
                        Analityczne i wydajnościowe (wymagają zgody):
                      </strong>
                      <ul className="mt-2 list-disc pl-5 space-y-1.5">
                        <li>
                          <strong className="text-[var(--text-ink)]">
                            Google Analytics 4
                          </strong>{" "}
                          – zbiera zagregowane statystyki odwiedzin, źródeł
                          ruchu oraz popularności podstron (np. sekcji menu czy
                          ofert sezonowych).
                        </li>
                        <li>
                          <strong className="text-[var(--text-ink)]">
                            Microsoft Clarity
                          </strong>{" "}
                          – tworzy mapy cieplne (heatmaps) oraz zanonimizowane
                          nagrania sesji (ruchy kursora, przewijanie,
                          kliknięcia), abyśmy mogli wykrywać błędy i poprawiać
                          wygodę korzystania ze strony; dane wpisywane przez
                          użytkowników w polach formularzy podlegają
                          automatycznemu maskowaniu.
                        </li>
                      </ul>
                    </li>
                    <li>
                      <strong className="text-[var(--text-ink)]">
                        Funkcjonalne i marketingowe (wymagają zgody):
                      </strong>{" "}
                      umożliwiają wyświetlanie osadzonych treści zewnętrznych
                      (np. mapy lokalizacji) oraz mierzenie skuteczności
                      kampanii promocyjnych (np. w ramach narzędzi Meta, jeżeli
                      są aktywne).
                    </li>
                  </ul>

                  <h3 className="mt-6 text-base font-semibold text-[var(--text-ink)]">
                    Zarządzanie zgodami:
                  </h3>
                  <p className="mt-2 text-sm text-[var(--text-muted)]">
                    Podczas pierwszej wizyty w serwisie wyświetlany jest baner
                    cookies, który pozwala zaakceptować wszystkie kategorie,
                    odrzucić pliki opcjonalne lub dostosować ustawienia. Skrypty
                    analityczne i marketingowe uruchamiane są wyłącznie po
                    wyrażeniu zgody. Użytkownik może w każdej chwili zmienić
                    swój wybór z poziomu ustawień cookies w stopce strony (
                    <CookieSettingsButton className="font-medium text-[var(--text-ink)] underline underline-offset-4 decoration-[var(--border-strong)] hover:text-[var(--brand-primary)] cursor-pointer">
                      Otwórz ustawienia cookies
                    </CookieSettingsButton>
                    ) lub usunąć/zablokować pliki cookies w ustawieniach swojej
                    przeglądarki internetowej.
                  </p>

                  <h3 className="mt-6 text-base font-semibold text-[var(--text-ink)]">
                    Logi serwera:
                  </h3>
                  <p className="mt-2 text-sm text-[var(--text-muted)]">
                    Korzystanie z serwisu wiąże się z automatycznym zapisywaniem
                    logów technicznych po stronie infrastruktury serwerowej
                    Firebase / Google Cloud (m.in. adres IP, czas żądania, kod
                    odpowiedzi HTTP, informacje o przeglądarce). Dane te służą
                    wyłącznie do zapewnienia stabilności, diagnostyki błędów i
                    bezpieczeństwa aplikacji.
                  </p>
                </article>

                {/* 6. Postanowienia końcowe */}
                <article id="postanowienia-koncowe" className="scroll-mt-24">
                  <h2 className="font-heading text-2xl md:text-3xl font-medium leading-[1.15] tracking-[-0.015em] text-[var(--text-ink)]">
                    6. Postanowienia końcowe
                  </h2>

                  <p className="mt-4 text-[var(--text-muted)]">
                    Administrator może aktualizować niniejszą Politykę
                    Prywatności w przypadku zmian w przepisach prawa lub w
                    technologiach wykorzystywanych na stronie bistropoleczka.pl.
                    Aktualna wersja dokumentu jest zawsze dostępna w serwisie.
                  </p>
                  <p className="mt-4 text-sm font-medium tabular-nums text-[var(--text-ink)]">
                    Data ostatniej aktualizacji: 06.12.2026
                  </p>
                </article>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
