export interface PublicCatalogVenue {
  name: string;
  websiteUrl: string;
  currency: "PLN";
}

export interface PublicCatalogMenuItem {
  id: string;
  name: string;
  description?: string | null;
  priceGross: number;
  weightOrPortion?: string | null;
  allergens: string[];
  tags: string[]; // np. ["wege", "wegan", "bez-glutenu", "nowosc"]
  isAvailable: boolean;
}

export interface PublicCatalogMenuCategory {
  id: string;
  name: string;
  description?: string | null;
  items: PublicCatalogMenuItem[];
}

export interface PublicCatalogRegularMenu {
  title: string;
  validFrom?: string | null;
  validUntil?: string | null;
  categories: PublicCatalogMenuCategory[];
}

export interface PublicCatalogEventOption {
  id: string;
  name: string;
  description?: string | null;
  allergens: string[];
  tags: string[];
}

export interface PublicCatalogEventSection {
  id: string;
  title: string;
  pickMin: number;
  pickMax: number;
  defaultServingStyle: string; // np. "JEDNOPORCJOWO" | "WIELOPORCJOWO_WAZA" | "WIELOPORCJOWO_PATERY" | "POLMISKI" | "ZAKASKI_1_SZT_OS"
  allowedServingStyles: string[];
  perPersonNote?: string | null; // np. "1 szt./os."
  options: PublicCatalogEventOption[];
}

export interface PublicCatalogEventOffer {
  id: string;
  slug: string;
  name: string;
  description?: string | null;
  pricePerPersonGross: number;
  vatRate: number; // np. 0.08
  durationLabel?: string | null; // np. "3-4 h"
  minGuests?: number | null;
  maxGuests?: number | null;
  isActive: boolean;
  sections: PublicCatalogEventSection[];
  extraNotes?: string | null; // np. zasady korkowego, napojów, wyłączności
}

export interface PublicCatalogResponse {
  schemaVersion: "1.0";
  updatedAt: string; // ISO 8601
  venue: PublicCatalogVenue;
  regularMenu: PublicCatalogRegularMenu;
  eventOffers: PublicCatalogEventOffer[];
}
