import type {
  PublicCatalogEventOffer,
  PublicCatalogEventOption,
  PublicCatalogEventSection,
  PublicCatalogVenue,
} from "@/types/catalog";

export const CATALOG_VENUE: PublicCatalogVenue = {
  name: "Bistro Poleczka",
  websiteUrl: "https://bistropoleczka.pl",
  currency: "PLN",
};

export const CATALOG_STATIC_UPDATED_AT = "2026-12-25T00:00:00.000Z";

/**
 * Zmień na `true` przed kolejnym sezonem świątecznym, aby ponownie wyświetlić
 * ofertę wigilijną obok przyjęć okolicznościowych oraz oznaczyć ją jako aktywną
 * w publicznym katalogu API (/api/public/catalog).
 */
export const SHOW_WIGILIA_OFFER = false;

export function slugifyCatalogId(value: string): string {
  const polishMap: Record<string, string> = {
    ą: "a",
    ć: "c",
    ę: "e",
    ł: "l",
    ń: "n",
    ó: "o",
    ś: "s",
    ź: "z",
    ż: "z",
  };

  return value
    .toLowerCase()
    .replace(/[ąćęłńóśźż]/g, (ch) => polishMap[ch] ?? ch)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export interface MenuItemData {
  _key?: string;
  id?: string;
  name: string;
  description: string;
  price?: number;
  highlighted?: boolean;
  featuredInShowcase?: boolean;
  imageUrl?: string;
  weightOrPortion?: string | null;
  allergens?: string[];
  tags?: string[];
  isAvailable?: boolean;
}

export interface MenuCategory {
  _key?: string;
  key: string;
  label: string;
  description?: string | null;
  items: MenuItemData[];
}

export interface MenuSectionData {
  _updatedAt?: string;
  seasonTag?: string;
  title?: string;
  description?: string;
  featuredTitle?: string;
  featuredSubtitle?: string;
  dietaryNote?: string;
  packagingNote?: string;
  categories?: MenuCategory[];
  footerNote?: string;
}

export const DEFAULT_MENU_SECTION_DATA: Required<
  Pick<
    MenuSectionData,
    "seasonTag" | "title" | "description" | "categories" | "footerNote"
  >
> = {
  seasonTag: "Sezon: Jesień 2026",
  title: "Menu Jesienne",
  description: "",
  footerNote:
    "Z każdym chłodniejszym dniem przygotowujemy się do menu zimowego.",
  categories: [
    {
      key: "przystawki",
      label: "Dania mniejsze",
      items: [
        {
          id: "624faafe3995bfaaf24941f98b132c2d",
          name: "Trio degustacyjne Poleczki",
          description: "PYRA Z GZIKIEM / KASZANKA NA CHAŁCE / TATAR",
          price: 90,
          highlighted: true,
        },
        {
          id: "9da56313ac23a67caf58931070a38bc5",
          name: "Trio Pajd",
          description:
            "PÓŁ PAJDY ZE SMALCEM / PÓŁ PAJDY Z PASZTETEM / PÓŁ PAJDY Z WEGE SMALCEM",
          price: 33,
          highlighted: true,
        },
        {
          id: "118a975bc390b9d0044db6901663a898",
          name: "Pyra z gzikiem, z borowikiem",
          description:
            "ZIEMNIAK W MUNDURKU / GZIK / BOROWIK Z CEBULKĄ SMAŻONY NA MAŚLE / OLEJ SZCZYPIORKOWY",
          price: 27,
          highlighted: false,
        },
        {
          id: "19d211ce71e3",
          name: "Kaszanka na chałce",
          description:
            "KASZANKA SMAŻONA Z CEBULĄ / GRILOWANA CHAŁKA / SALSA Z ZIELONEGO JABŁKA / BOCZEK",
          price: 32,
          highlighted: false,
        },
        {
          id: "d7ccdf0b7b05",
          name: "Tatar z antrykotu",
          description:
            "SIEKANY ANTRYKOT WOŁOWY / SZALOTKA / KAPARY / MUSZTARDA DIJON / GRZYB SHIMEJI / MAJONEZ PIETRUSZKOWY / PIECZYWO",
          price: 52,
          highlighted: false,
        },
        {
          id: "5e318c1be11adaf40f02ff921ba2629d",
          name: "Pajda z pasztetem",
          description:
            "DOMOWY PASZTET / KARMELIZOWANA CEBULA / JEŻYNA / OLEJ KOPERKOWY / PIECZYWO",
          price: 25,
          highlighted: true,
        },
        {
          id: "14af2e9f41afd5f0c2765d239af56d6c",
          name: "Pajda ze smalcem lub wege smalcem",
          description:
            "DOMOWY SMALEC ZE SKWARKAMI I JABŁKIEM / KARMELIZOWANA CEBULA / OGÓREK KISZONY / PIECZYWO",
          price: 18,
          highlighted: false,
        },
      ],
    },
    {
      key: "zupy",
      label: "Zupy",
      items: [
        {
          id: "c32b2dba6507b98fc7cc4357d388cb95",
          name: "Rosół z trzech mięs",
          description:
            "BULION Z WOŁOWINY, KURY I KACZKI / MAKARON Z NALEŚNIKA RAZOWEGO / OLEJ SZCZYPIORKOWY / PIETRUSZKA",
          price: 25,
          highlighted: false,
        },
        {
          id: "6344eb5cf9f10034d56af8e41699b566",
          name: "Grzybowa",
          description:
            "ZUPA GRZYBOWA NA BULIONIE Z TRZECH MIĘS / KWAŚNA ŚMIETANA / KOPER",
          price: 28,
          highlighted: false,
        },
        {
          id: "2aa6c789cf6a",
          name: "Zupa dnia",
          description: "ZAPYTAJ OBSŁUGĘ - ZAWSZE WEGE",
          price: 22,
          highlighted: false,
        },
      ],
    },
    {
      key: "glowne",
      label: "Dania główne",
      items: [
        {
          id: "750657e927c750ada791d8f7d6683d4f",
          name: "Kremowe kaszotto grzybowe",
          description:
            "KASZA GRYCZANA / GRZYBY LEŚNE / ŚMIETANKA / DYNIA / SER KOZI",
          price: 39,
          highlighted: false,
        },
        {
          id: "2c82aa858672c7310078f6306f3f8e8a",
          name: "Kotlet schabowy",
          description:
            "SCHAB MARYNOWANY W MLEKU I CEBULI / ZIEMNIACZANE PUREE Z CHRZANEM / KARMELIZOWANA CEBULA",
          price: 39,
          highlighted: true,
        },
        {
          id: "c65a658dc5d3e38e5fa2460bb2aae59f",
          name: "Korzenne policzki wołowe",
          description:
            "POLICZKI WOŁOWE W PRZYPRAWACH KORZENNYCH / PUREE ZIEMNIACZANE / WARZYWA KORZENNE / DEMI GLACE",
          price: 72,
          highlighted: true,
        },
        {
          id: "efb82f79238c69b898be88f09591a5ba",
          name: "Kluski śląskie z polędwiczką",
          description:
            "KLUSKI ŚLĄSKIE / POLĘDWICZKA WIEPRZOWA / SOS CHRZANOWY / ŻURAWINA / SZCZYPIOR",
          price: 39,
          highlighted: false,
        },
        {
          id: "4d18140241f1aca4873e87b69a1b08b6",
          name: "Gołąbki z mięsem, pęczakiem i grzybami",
          description:
            "KAPUSTA WŁOSKA / KASZA JĘCZMIENNA / KARKÓWKA WIEPRZOWA / GRZYBY LEŚNE - DOSTĘPNE RÓWNIEŻ WEGE",
          price: 46,
          highlighted: false,
        },
        {
          id: "56453407fef39df80dc6894a1874faca",
          name: "Sałatka z pieczonymi warzywami",
          description:
            "SOS Z PIECZONEJ PAPRYKI / MIESZANKA SAŁATY RZYMSKIEJ I CYKORII / GRILOWANE WARZYWA / SER KOZI",
          price: 38,
          highlighted: false,
        },
      ],
    },
    {
      key: "desery",
      label: "Desery",
      items: [
        {
          id: "4dcda354da73776f07c7187cd87f5497",
          name: "Rustykalne kluski dyniowe z serem",
          description:
            "KLUSKI DYNIOWE Z TWAROGIEM PODSMAŻANE NA MAŚLE / KREM CYTRYNOWY / JOGURT / KRUSZONA BEZA",
          price: 30,
          highlighted: false,
        },
        {
          id: "994644852d5b95f8dd423866ebc77e61",
          name: "Tost francuski",
          description:
            "CHAŁKA W JAJKU I MLEKU SMAŻONA NA MAŚLE / LODY WANILIOWE / MALINY W CUKRZE",
          price: 33,
          highlighted: false,
        },
      ],
    },
    {
      key: "dzieci",
      label: "Dla dzieci",
      items: [
        {
          id: "57c65cf744129320512c344e195e8aba",
          name: "Rosołek",
          description: "ROSÓŁ / MAKARON NIESPODZIANKA / BEZ ZIELONEGO",
          price: 20,
          highlighted: false,
        },
        {
          id: "9ae2b75de3872d9923b589325dd3d350",
          name: "Zupa pomidorowa",
          description: "ZUPA POMIDOROWA / MAKARON NIESPODZIANKA / BEZ ZIELONEGO",
          price: 20,
          highlighted: false,
        },
        {
          id: "d76469748034fd81832cf4fb6a5eb044",
          name: "Nuggetsy z frytkami",
          description: "NUGGETSY / FRYTKI / KETCHUP",
          price: 30,
          highlighted: false,
        },
      ],
    },
  ],
};

export interface OrgInfoItem {
  id: "group" | "exclusive" | "diet" | "alcohol";
  title: string;
  text: string;
}

export const OKOLICZNOSCIOWE_ORG_INFO: OrgInfoItem[] = [
  {
    id: "group",
    title: "Przyjęcia rodzinne i firmowe",
    text: "Organizujemy chrzciny, komunie, urodziny, rocznice, obiady rodzinne oraz kameralne spotkania biznesowe. Skontaktuj się z nami, a dopasujemy układ sali i menu do wielkości grupy.",
  },
  {
    id: "exclusive",
    title: "Rezerwacja na wyłączność",
    text: "Przy odpowiedniej liczbie gości istnieje możliwość wynajęcia całego lokalu na wyłączność dla Twojej rodziny lub firmy.",
  },
  {
    id: "diet",
    title: "Diety i alergie",
    text: "Poinformuj nas z wyprzedzeniem o diecie wegetariańskiej, wegańskiej, bezglutenowej czy alergiach – chętnie przygotujemy dedykowane porcje.",
  },
  {
    id: "alcohol",
    title: "Alkohol (piwo i wino)",
    text: "Istnieje możliwość zamówienia alkoholu – piwa oraz wina – po wcześniejszym uzgodnieniu szczegółów podczas rezerwacji.",
  },
];

export const WIGILIA_ORG_INFO: OrgInfoItem[] = [
  {
    id: "group",
    title: "Wielkość grupy",
    text: "Oferta skierowana jest do grup liczących co najmniej 10 osób. Jeśli planujesz spotkanie w mniejszym gronie, skontaktuj się z nami – sprawdzimy dostępne możliwości.",
  },
  {
    id: "exclusive",
    title: "Rezerwacja na wyłączność",
    text: "Istnieje możliwość wynajęcia całego lokalu na wyłączność dla Twojej firmy lub rodziny przy odpowiedniej wielkości grupy.",
  },
  {
    id: "diet",
    title: "Diety i alergie",
    text: "Poinformuj nas z wyprzedzeniem o diecie wegetariańskiej, wegańskiej, bezglutenowej czy alergiach – chętnie przygotujemy dedykowane porcje.",
  },
  {
    id: "alcohol",
    title: "Alkohol (piwo i wino)",
    text: "Istnieje możliwość zamówienia alkoholu – piwa oraz wina – po wcześniejszym uzgodnieniu szczegółów podczas rezerwacji.",
  },
];

function formatExtraNotes(items: OrgInfoItem[]): string {
  return items.map((item) => `${item.title}: ${item.text}`).join(" ");
}

export type ServingBadge = "jednoporcjowo" | "wieloporcjowo" | "w cenie";

export interface CatalogEventSectionDefinition
  extends PublicCatalogEventSection {
  uiRule: string;
  uiServingBadge: ServingBadge;
}

export interface CatalogEventOfferDefinition
  extends Omit<PublicCatalogEventOffer, "sections"> {
  group: "okolicznosciowa" | "wigilia";
  uiPackageId: string;
  uiName: string;
  uiTagline?: string;
  uiSummaryDetails: string;
  href: string;
  uiLinkLabel: string;
  sections: CatalogEventSectionDefinition[];
}

function makeOptions(
  sectionId: string,
  items: Array<string | { name: string; description?: string | null; tags?: string[] }>
): PublicCatalogEventOption[] {
  return items.map((entry) => {
    const name = typeof entry === "string" ? entry : entry.name;
    const description =
      typeof entry === "string" ? null : (entry.description ?? null);
    const tags = typeof entry === "string" ? [] : (entry.tags ?? []);

    return {
      id: `${sectionId}-${slugifyCatalogId(name)}`,
      name,
      description,
      allergens: [],
      tags,
    };
  });
}

function buildSection(params: {
  id: string;
  title: string;
  pickMin: number;
  pickMax: number;
  defaultServingStyle: string;
  allowedServingStyles: string[];
  perPersonNote?: string | null;
  uiRule: string;
  uiServingBadge: ServingBadge;
  options: Array<string | { name: string; description?: string | null; tags?: string[] }>;
}): CatalogEventSectionDefinition {
  return {
    id: params.id,
    title: params.title,
    pickMin: params.pickMin,
    pickMax: params.pickMax,
    defaultServingStyle: params.defaultServingStyle,
    allowedServingStyles: params.allowedServingStyles,
    perPersonNote: params.perPersonNote ?? null,
    uiRule: params.uiRule,
    uiServingBadge: params.uiServingBadge,
    options: makeOptions(params.id, params.options),
  };
}

const OKOLICZNOSCIOWE_EXTRA_NOTES = formatExtraNotes(OKOLICZNOSCIOWE_ORG_INFO);
const WIGILIA_EXTRA_NOTES = formatExtraNotes(WIGILIA_ORG_INFO);

export const EVENT_OFFER_DEFINITIONS: CatalogEventOfferDefinition[] = [
  {
    id: "okolicznosciowa-opcja-a",
    slug: "okolicznosciowa-opcja-a",
    group: "okolicznosciowa",
    uiPackageId: "opcja-a",
    uiName: "Opcja A",
    name: "Oferta okolicznościowa – Opcja A",
    uiTagline: "Uroczysty obiad serwowany na talerzach",
    description: "Uroczysty obiad serwowany na talerzach",
    uiSummaryDetails:
      "Zupa w wazie, danie główne na talerzach, 3 dodatki w miskach, deser, napoje · 2,5–3,5 h",
    href: "/oferta-okolicznosciowa",
    uiLinkLabel: "Zobacz szczegóły",
    pricePerPersonGross: 170,
    vatRate: 0.08,
    durationLabel: "2,5 – 3,5 h",
    minGuests: null,
    maxGuests: null,
    isActive: true,
    extraNotes: OKOLICZNOSCIOWE_EXTRA_NOTES,
    sections: [
      buildSection({
        id: "zupa",
        title: "Zupa",
        pickMin: 1,
        pickMax: 1,
        defaultServingStyle: "WIELOPORCJOWO_WAZA",
        allowedServingStyles: ["WIELOPORCJOWO_WAZA", "JEDNOPORCJOWO"],
        uiRule: "Wybierz 1 · Serwowana w wazie",
        uiServingBadge: "wieloporcjowo",
        options: [
          "Rosół z naleśnikiem razowym lub makaronem",
          "Krem z białych warzyw z grzankami",
        ],
      }),
      buildSection({
        id: "dania-glowne",
        title: "Dania główne",
        pickMin: 1,
        pickMax: 1,
        defaultServingStyle: "JEDNOPORCJOWO",
        allowedServingStyles: ["JEDNOPORCJOWO"],
        uiRule: "Wybierz 1 · Serwowane na talerzach",
        uiServingBadge: "jednoporcjowo",
        options: [
          "Pieczeń wieprzowa w sosie z kluskami śląskimi",
          "Filet z kurczaka w płatkach kukurydzianych z pieczonymi ziemniakami",
          "Schabowy z ziemniakami z koperkiem",
          "Dorsz w sosie porowym z kremową kaszą pęczak",
        ],
      }),
      buildSection({
        id: "dodatki",
        title: "Dodatki",
        pickMin: 3,
        pickMax: 3,
        defaultServingStyle: "POLMISKI",
        allowedServingStyles: ["POLMISKI"],
        uiRule: "Wybierz 3 · Serwowane w miskach",
        uiServingBadge: "wieloporcjowo",
        options: [
          "Buraczki z cebulką",
          "Surówka z kiszonej kapusty",
          "Surówka z pora, marchewki i jabłka",
          "Colesław biały",
          "Colesław czerwony",
          "Marchewka z groszkiem",
          "Warzywa na gorąco z emulsją maślaną",
        ],
      }),
      buildSection({
        id: "deser",
        title: "Deser",
        pickMin: 1,
        pickMax: 1,
        defaultServingStyle: "JEDNOPORCJOWO",
        allowedServingStyles: ["JEDNOPORCJOWO"],
        uiRule: "Wybierz 1 · Serwowany na talerzach",
        uiServingBadge: "jednoporcjowo",
        options: ["Owoce pod kruszonką", "Sernik", "Szarlotka z lodami"],
      }),
      buildSection({
        id: "napoje",
        title: "Napoje",
        pickMin: 3,
        pickMax: 3,
        defaultServingStyle: "W_CENIE",
        allowedServingStyles: ["W_CENIE"],
        perPersonNote: "W cenie pakietu",
        uiRule:
          "W cenie pakietu · Możliwość alkoholu (piwo i wino) po uzgodnieniu",
        uiServingBadge: "w cenie",
        options: ["Woda", "Kawa", "Herbata"],
      }),
    ],
  },
  {
    id: "okolicznosciowa-opcja-b",
    slug: "okolicznosciowa-opcja-b",
    group: "okolicznosciowa",
    uiPackageId: "opcja-b",
    uiName: "Opcja B",
    name: "Oferta okolicznościowa – Opcja B",
    uiTagline: "Przystawka, obiad na paterach i domowe ciasta",
    description: "Przystawka, obiad na paterach i domowe ciasta",
    uiSummaryDetails:
      "Przystawka, zupa, 2 dania mięsne, dodatki skrobiowe i w miskach, ciasta, napoje · 3–4 h",
    href: "/oferta-okolicznosciowa",
    uiLinkLabel: "Zobacz szczegóły",
    pricePerPersonGross: 190,
    vatRate: 0.08,
    durationLabel: "3 – 4 h",
    minGuests: null,
    maxGuests: null,
    isActive: true,
    extraNotes: OKOLICZNOSCIOWE_EXTRA_NOTES,
    sections: [
      buildSection({
        id: "przystawka",
        title: "Przystawka",
        pickMin: 1,
        pickMax: 1,
        defaultServingStyle: "JEDNOPORCJOWO",
        allowedServingStyles: ["JEDNOPORCJOWO"],
        perPersonNote: "1 porcja/os.",
        uiRule: "Wybierz 1 szt. · Serwowana na porcje",
        uiServingBadge: "jednoporcjowo",
        options: [
          "Tatar ze śledzia z musztardą francuską, jabłkiem i rzodkiewką",
          "Wytrawna tarta z szalotką, kozim serem, tymiankiem i miodem",
          "Sałatka Cezar",
        ],
      }),
      buildSection({
        id: "zupa",
        title: "Zupa",
        pickMin: 1,
        pickMax: 1,
        defaultServingStyle: "WIELOPORCJOWO_WAZA",
        allowedServingStyles: ["WIELOPORCJOWO_WAZA", "JEDNOPORCJOWO"],
        uiRule: "Wybierz 1 · Serwowana w wazie",
        uiServingBadge: "wieloporcjowo",
        options: [
          "Rosół z naleśnikiem razowym lub makaronem",
          "Krem z białych warzyw z grzankami",
        ],
      }),
      buildSection({
        id: "dania-miesne",
        title: "Dania mięsne",
        pickMin: 2,
        pickMax: 2,
        defaultServingStyle: "WIELOPORCJOWO_PATERY",
        allowedServingStyles: ["WIELOPORCJOWO_PATERY"],
        uiRule: "Wybierz 2 · Serwowane na paterach",
        uiServingBadge: "wieloporcjowo",
        options: [
          "Pieczeń wieprzowa w sosie",
          "Filet z kurczaka w płatkach kukurydzianych",
          "Schabowy",
          "Dorsz w sosie porowym",
          "Rolada Śląska",
          "De Volaille",
        ],
      }),
      buildSection({
        id: "dodatki-skrobiowe",
        title: "Dodatki skrobiowe",
        pickMin: 2,
        pickMax: 2,
        defaultServingStyle: "WIELOPORCJOWO_PATERY",
        allowedServingStyles: ["WIELOPORCJOWO_PATERY", "POLMISKI"],
        uiRule: "Wybierz 2 · Serwowane na paterach",
        uiServingBadge: "wieloporcjowo",
        options: [
          "Kluski śląskie",
          "Pieczone ziemniaki",
          "Puree ziemniaczane",
          "Kremowe kaszotto",
          "Frytki",
        ],
      }),
      buildSection({
        id: "dodatki",
        title: "Dodatki",
        pickMin: 3,
        pickMax: 3,
        defaultServingStyle: "POLMISKI",
        allowedServingStyles: ["POLMISKI"],
        uiRule: "Wybierz 3 · Serwowane w miskach",
        uiServingBadge: "wieloporcjowo",
        options: [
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
      }),
      buildSection({
        id: "ciasto",
        title: "Ciasto",
        pickMin: 2,
        pickMax: 2,
        defaultServingStyle: "WIELOPORCJOWO_PATERY",
        allowedServingStyles: ["WIELOPORCJOWO_PATERY"],
        uiRule: "Wybierz 2 · Serwowane na paterach",
        uiServingBadge: "wieloporcjowo",
        options: [
          "Sernik",
          "Brownie",
          "Drożdżówka z owocami i kruszonką",
          "Szarlotka",
          "Marchewkowe",
        ],
      }),
      buildSection({
        id: "napoje",
        title: "Napoje",
        pickMin: 4,
        pickMax: 4,
        defaultServingStyle: "W_CENIE",
        allowedServingStyles: ["W_CENIE"],
        perPersonNote: "W cenie pakietu",
        uiRule:
          "W cenie pakietu · Możliwość alkoholu (piwo i wino) po uzgodnieniu",
        uiServingBadge: "w cenie",
        options: ["Woda", "Kawa", "Herbata", "Kompot"],
      }),
    ],
  },
  {
    id: "okolicznosciowa-opcja-c",
    slug: "okolicznosciowa-opcja-c",
    group: "okolicznosciowa",
    uiPackageId: "opcja-c",
    uiName: "Opcja C",
    name: "Oferta okolicznościowa – Opcja C",
    uiTagline: "Pełne przyjęcie z finger food i zakąskami",
    description: "Pełne przyjęcie z finger food i zakąskami",
    uiSummaryDetails:
      "Pełne przyjęcie z finger food, zakąskami, 2 daniami mięsnymi, ciastem i napojami · 4–5 h",
    href: "/oferta-okolicznosciowa",
    uiLinkLabel: "Zobacz szczegóły",
    pricePerPersonGross: 210,
    vatRate: 0.08,
    durationLabel: "4 – 5 h",
    minGuests: null,
    maxGuests: null,
    isActive: true,
    extraNotes: OKOLICZNOSCIOWE_EXTRA_NOTES,
    sections: [
      buildSection({
        id: "zupa",
        title: "Zupa",
        pickMin: 1,
        pickMax: 1,
        defaultServingStyle: "WIELOPORCJOWO_WAZA",
        allowedServingStyles: ["WIELOPORCJOWO_WAZA", "JEDNOPORCJOWO"],
        uiRule: "Wybierz 1 · Serwowana w wazie",
        uiServingBadge: "wieloporcjowo",
        options: [
          "Rosół z naleśnikiem razowym lub makaronem",
          "Krem z białych warzyw z grzankami",
          "Krem z zielonych szparagów",
        ],
      }),
      buildSection({
        id: "dania-miesne",
        title: "Dania mięsne",
        pickMin: 2,
        pickMax: 2,
        defaultServingStyle: "WIELOPORCJOWO_PATERY",
        allowedServingStyles: ["WIELOPORCJOWO_PATERY"],
        uiRule: "Wybierz 2 · Serwowane na paterach",
        uiServingBadge: "wieloporcjowo",
        options: [
          "Pieczeń wieprzowa w sosie",
          "Filet z kurczaka w płatkach kukurydzianych",
          "Schabowy",
          "Dorsz w sosie porowym",
          "Rolada Śląska",
          "De Volaille",
        ],
      }),
      buildSection({
        id: "dodatki-skrobiowe",
        title: "Dodatki skrobiowe",
        pickMin: 2,
        pickMax: 2,
        defaultServingStyle: "WIELOPORCJOWO_PATERY",
        allowedServingStyles: ["WIELOPORCJOWO_PATERY", "POLMISKI"],
        uiRule: "Wybierz 2 · Serwowane na paterach",
        uiServingBadge: "wieloporcjowo",
        options: [
          "Kluski śląskie",
          "Pieczone ziemniaki",
          "Puree ziemniaczane",
          "Kremowe kaszotto",
          "Frytki",
        ],
      }),
      buildSection({
        id: "dodatki",
        title: "Dodatki",
        pickMin: 3,
        pickMax: 3,
        defaultServingStyle: "POLMISKI",
        allowedServingStyles: ["POLMISKI"],
        uiRule: "Wybierz 3 · Serwowane w miskach",
        uiServingBadge: "wieloporcjowo",
        options: [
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
      }),
      buildSection({
        id: "ciasto",
        title: "Ciasto",
        pickMin: 2,
        pickMax: 2,
        defaultServingStyle: "WIELOPORCJOWO_PATERY",
        allowedServingStyles: ["WIELOPORCJOWO_PATERY"],
        uiRule: "Wybierz 2 · Serwowane na paterach",
        uiServingBadge: "wieloporcjowo",
        options: [
          "Sernik",
          "Brownie",
          "Drożdżówka z owocami i kruszonką",
          "Szarlotka",
          "Marchewkowe",
        ],
      }),
      buildSection({
        id: "finger-food",
        title: "Finger food",
        pickMin: 3,
        pickMax: 3,
        defaultServingStyle: "WIELOPORCJOWO_PATERY",
        allowedServingStyles: ["WIELOPORCJOWO_PATERY", "ZAKASKI_1_SZT_OS"],
        uiRule: "Wybierz 3 szt. · Serwowane na paterach",
        uiServingBadge: "wieloporcjowo",
        options: [
          "Krokieciki z serem bursztyn na dipie ziołowym",
          "Faszerowane daktyle pieczone w boczku",
          "Tartaletki z serkiem śmietankowym i glazurowaną rzodkiewką",
          "Tartaletki z gruszką i serem z niebieską pleśnią",
          "Koreczki z camembertem i figą",
          "Kulki twarogowe z burakiem i orzechem włoskim",
          "Sakiewki z ciasta filo z camembertem i pesto pietruszkowym",
          "Sakiewki z ciasta filo z karmelizowaną cebulą i serem z niebieską pleśnią",
        ],
      }),
      buildSection({
        id: "zakaski",
        title: "Zakąski",
        pickMin: 2,
        pickMax: 2,
        defaultServingStyle: "WIELOPORCJOWO_PATERY",
        allowedServingStyles: ["WIELOPORCJOWO_PATERY", "POLMISKI"],
        uiRule: "Wybierz 2 szt. · Serwowane na paterach",
        uiServingBadge: "wieloporcjowo",
        options: [
          "Tabbouleh",
          "Sałatka z pieczonym kurczakiem i selerem naciowym",
          "Sałatka z makaronem orzo, pesto i suszonymi pomidorami",
          "Caprese",
          "Sałatka jarzynowa",
          "Sałatka ziemniaczana",
          "Sałata z octem i śmietaną",
          "Zielona sałatka z winegretem",
        ],
      }),
      buildSection({
        id: "napoje",
        title: "Napoje",
        pickMin: 4,
        pickMax: 4,
        defaultServingStyle: "W_CENIE",
        allowedServingStyles: ["W_CENIE"],
        perPersonNote: "W cenie pakietu",
        uiRule:
          "W cenie pakietu · Możliwość alkoholu (piwo i wino) po uzgodnieniu",
        uiServingBadge: "w cenie",
        options: ["Woda z cytryną", "Kawa", "Herbata", "Kompot"],
      }),
    ],
  },
  {
    id: "wigilia-standard",
    slug: "wigilia-standard",
    group: "wigilia",
    uiPackageId: "standard",
    uiName: "Spotkanie Wigilijne",
    name: "Spotkanie Wigilijne",
    description:
      "Tradycyjne spotkanie wigilijne serwowane jednoporcjowo z dodatkami warzywnymi w półmiskach.",
    uiSummaryDetails:
      "Przystawka, zupa, danie główne, dodatki warzywne, deser, napoje · 2,5–3,5 h",
    href: "/oferta-wigilijna",
    uiLinkLabel: "Oferta wigilijna",
    pricePerPersonGross: 160,
    vatRate: 0.08,
    durationLabel: "2,5 – 3,5 h",
    minGuests: 10,
    maxGuests: null,
    isActive: SHOW_WIGILIA_OFFER,
    extraNotes: WIGILIA_EXTRA_NOTES,
    sections: [
      buildSection({
        id: "przystawka",
        title: "Przystawka",
        pickMin: 1,
        pickMax: 1,
        defaultServingStyle: "JEDNOPORCJOWO",
        allowedServingStyles: ["JEDNOPORCJOWO"],
        perPersonNote: "1 szt./os.",
        uiRule: "Wybierz 1 szt. · Serwowana jednoporcjowo",
        uiServingBadge: "jednoporcjowo",
        options: [
          "Tatar ze śledzia z musztardą francuską, jabłkiem i rzodkiewką",
          "Wytrawna tarta z szalotką, kozim serem, tymiankiem i miodem",
        ],
      }),
      buildSection({
        id: "zupa",
        title: "Zupa",
        pickMin: 1,
        pickMax: 1,
        defaultServingStyle: "JEDNOPORCJOWO",
        allowedServingStyles: ["JEDNOPORCJOWO", "WIELOPORCJOWO_WAZA"],
        perPersonNote: "1 porcja/os.",
        uiRule: "Wybierz 1 szt. · Serwowana jednoporcjowo",
        uiServingBadge: "jednoporcjowo",
        options: [
          "Barszcz czerwony czysty z uszkami",
          "Barszcz czerwony czysty z pasztecikiem drożdżowym z kapustą i grzybami",
        ],
      }),
      buildSection({
        id: "drugie-danie",
        title: "Drugie danie",
        pickMin: 1,
        pickMax: 1,
        defaultServingStyle: "JEDNOPORCJOWO",
        allowedServingStyles: ["JEDNOPORCJOWO"],
        perPersonNote: "1 porcja/os.",
        uiRule: "Wybierz 1 szt. · Serwowane jednoporcjowo",
        uiServingBadge: "jednoporcjowo",
        options: [
          "Pierogi ruskie",
          "Pierogi z kapustą i grzybami",
          "Pierogi z kaszą gryczaną i wędzonym twarogiem",
          "Dorsz w sosie porowym z puree ziemniaczanym",
          "Krokiety z kapustą i grzybami",
          "Krokiety z mięsem i kapustą",
          "Gołąbki z mięsem z sosem pomidorowym lub grzybowym",
          {
            name: "Gołąbki wege z sosem pomidorowym lub grzybowym",
            tags: ["wege"],
          },
          "Ryba po grecku z pieczonymi ziemniakami",
          "Polędwiczka wieprzowa w sosie chrzanowym z kluskami śląskimi",
          "Polędwiczka wieprzowa w sosie z zielonego pieprzu z kluskami śląskimi",
          "Bigos w chlebie",
        ],
      }),
      buildSection({
        id: "dodatki-warzywne",
        title: "Dodatki warzywne",
        pickMin: 3,
        pickMax: 3,
        defaultServingStyle: "POLMISKI",
        allowedServingStyles: ["POLMISKI"],
        uiRule: "Wybierz 3 szt. · Dodatki serwowane są wieloporcjowo",
        uiServingBadge: "wieloporcjowo",
        options: [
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
      }),
      buildSection({
        id: "desery",
        title: "Desery",
        pickMin: 1,
        pickMax: 1,
        defaultServingStyle: "JEDNOPORCJOWO",
        allowedServingStyles: ["JEDNOPORCJOWO"],
        perPersonNote: "1 porcja/os.",
        uiRule: "Wybierz 1 szt. · Serwowane jednoporcjowo",
        uiServingBadge: "jednoporcjowo",
        options: ["Makowiec", "Piernik", "Ciasto marchewkowe", "Sernik"],
      }),
      buildSection({
        id: "napoje",
        title: "Napoje",
        pickMin: 2,
        pickMax: 2,
        defaultServingStyle: "JEDNOPORCJOWO",
        allowedServingStyles: ["JEDNOPORCJOWO"],
        uiRule:
          "Wybierz 2 szt. · Możliwość alkoholu (piwo i wino) po uzgodnieniu",
        uiServingBadge: "jednoporcjowo",
        options: ["Kompot", "Kompot z suszu", "Woda z cytryną", "Kawa / herbata"],
      }),
    ],
  },
  {
    id: "wigilia-biesiadna",
    slug: "wigilia-biesiadna",
    group: "wigilia",
    uiPackageId: "biesiada",
    uiName: "Spotkanie wigilijne biesiadne",
    name: "Spotkanie wigilijne biesiadne",
    description:
      "Biesiadne spotkanie wigilijne w serwisie wieloporcjowym w wazach, półmiskach i na paterach.",
    uiSummaryDetails:
      "Serwis wieloporcjowy w wazach i na paterach, 5 zakąsek · 4–5 h",
    href: "/oferta-wigilijna",
    uiLinkLabel: "Oferta wigilijna",
    pricePerPersonGross: 200,
    vatRate: 0.08,
    durationLabel: "4 – 5 h",
    minGuests: 10,
    maxGuests: null,
    isActive: SHOW_WIGILIA_OFFER,
    extraNotes: WIGILIA_EXTRA_NOTES,
    sections: [
      buildSection({
        id: "zupa",
        title: "Zupa",
        pickMin: 1,
        pickMax: 1,
        defaultServingStyle: "WIELOPORCJOWO_WAZA",
        allowedServingStyles: ["WIELOPORCJOWO_WAZA", "JEDNOPORCJOWO"],
        uiRule: "Wybierz 1 szt. · Zupa serwowana jest wieloporcjowo w wazie",
        uiServingBadge: "wieloporcjowo",
        options: [
          "Barszcz czerwony czysty",
          "Barszcz czerwony czysty z pasztecikiem drożdżowym z kapustą i grzybami",
          "Barszcz z burakami i tłuczonymi ziemniakami",
          "Grzybowa",
        ],
      }),
      buildSection({
        id: "drugie-danie",
        title: "Drugie danie",
        pickMin: 3,
        pickMax: 3,
        defaultServingStyle: "WIELOPORCJOWO_PATERY",
        allowedServingStyles: ["WIELOPORCJOWO_PATERY"],
        uiRule: "Wybierz 3 szt. · Serwowane wieloporcjowo na paterach",
        uiServingBadge: "wieloporcjowo",
        options: [
          "Pierogi ruskie",
          "Pierogi z kapustą i grzybami",
          "Pierogi z kaszą gryczaną i wędzonym twarogiem",
          "Karp smażony",
          "Krokiety z kapustą i grzybami",
          "Krokiety z mięsem i kapustą",
          "Gołąbki z mięsem z sosem pomidorowym lub grzybowym",
          {
            name: "Gołąbki wege z sosem pomidorowym lub grzybowym",
            tags: ["wege"],
          },
          "Ryba po grecku",
          "Polędwiczka wieprzowa w sosie chrzanowym",
          "Polędwiczka wieprzowa w sosie z zielonego pieprzu",
          "Bigos",
        ],
      }),
      buildSection({
        id: "dodatki-skrobiowe",
        title: "Dodatki skrobiowe",
        pickMin: 1,
        pickMax: 2,
        defaultServingStyle: "POLMISKI",
        allowedServingStyles: ["POLMISKI"],
        uiRule:
          "Wybierz 1–2 szt. · Dodatki skrobiowe serwowane wieloporcjowo na półmiskach",
        uiServingBadge: "wieloporcjowo",
        options: [
          "Ziemniaki z masłem i koperkiem",
          "Puree ziemniaczane",
          "Kluski śląskie z masłem i szczypiorkiem",
          "Frytki",
        ],
      }),
      buildSection({
        id: "dodatki-warzywne",
        title: "Dodatki warzywne",
        pickMin: 3,
        pickMax: 3,
        defaultServingStyle: "POLMISKI",
        allowedServingStyles: ["POLMISKI"],
        uiRule:
          "Wybierz 3 szt. · Dodatki warzywne serwowane wieloporcjowo na półmiskach",
        uiServingBadge: "wieloporcjowo",
        options: [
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
      }),
      buildSection({
        id: "zakaski",
        title: "Zakąski",
        pickMin: 5,
        pickMax: 5,
        defaultServingStyle: "ZAKASKI_1_SZT_OS",
        allowedServingStyles: ["ZAKASKI_1_SZT_OS", "WIELOPORCJOWO_PATERY"],
        perPersonNote: "1 szt./os. z każdej wybranej pozycji",
        uiRule: "Wybierz 5 szt. · Po 1 sztuce z każdej wybranej pozycji na osobę",
        uiServingBadge: "wieloporcjowo",
        options: [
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
      }),
      buildSection({
        id: "desery",
        title: "Desery",
        pickMin: 2,
        pickMax: 2,
        defaultServingStyle: "WIELOPORCJOWO_PATERY",
        allowedServingStyles: ["WIELOPORCJOWO_PATERY"],
        perPersonNote: "2 kawałki/os.",
        uiRule: "Wybierz 2 szt. · Po 2 kawałki na osobę. Serwowane na paterach",
        uiServingBadge: "wieloporcjowo",
        options: ["Makowiec", "Piernik", "Ciasto marchewkowe", "Sernik"],
      }),
      buildSection({
        id: "napoje",
        title: "Napoje",
        pickMin: 2,
        pickMax: 2,
        defaultServingStyle: "JEDNOPORCJOWO",
        allowedServingStyles: ["JEDNOPORCJOWO"],
        uiRule:
          "Wybierz 2 szt. · Możliwość alkoholu (piwo i wino) po uzgodnieniu",
        uiServingBadge: "jednoporcjowo",
        options: ["Kompot", "Kompot z suszu", "Woda z cytryną", "Kawa / herbata"],
      }),
    ],
  },
];

export const ALL_EVENT_OFFERS = EVENT_OFFER_DEFINITIONS;

export const OKOLICZNOSCIOWE_OFFERS = EVENT_OFFER_DEFINITIONS.filter(
  (offer) => offer.group === "okolicznosciowa"
);

export const WIGILIA_OFFERS = EVENT_OFFER_DEFINITIONS.filter(
  (offer) => offer.group === "wigilia"
);
