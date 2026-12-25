import {
  ALL_EVENT_OFFERS,
  CATALOG_STATIC_UPDATED_AT,
  CATALOG_VENUE,
  DEFAULT_MENU_SECTION_DATA,
  slugifyCatalogId,
  type MenuItemData,
} from "@/data/catalog";
import { formatIngredients } from "@/lib/opening-hours";
import { getMenuData } from "@/lib/sanity-data";
import type {
  PublicCatalogEventOffer,
  PublicCatalogMenuCategory,
  PublicCatalogMenuItem,
  PublicCatalogResponse,
} from "@/types/catalog";

function buildFallbackPriceLookup(): {
  byId: Map<string, number>;
  byName: Map<string, number>;
} {
  const byId = new Map<string, number>();
  const byName = new Map<string, number>();

  for (const category of DEFAULT_MENU_SECTION_DATA.categories) {
    for (const item of category.items) {
      if (typeof item.price === "number" && Number.isFinite(item.price)) {
        if (item.id) byId.set(item.id, item.price);
        if (item._key) byId.set(item._key, item.price);
        byName.set(item.name.trim().toLowerCase(), item.price);
      }
    }
  }

  return { byId, byName };
}

function resolveMenuItemTags(item: MenuItemData): string[] {
  const tags = new Set<string>();

  if (Array.isArray(item.tags)) {
    for (const tag of item.tags) {
      const normalized = tag.trim();
      if (normalized) tags.add(normalized);
    }
  }

  if (item.highlighted) {
    tags.add("klasyk");
  }

  const combinedText = `${item.name} ${item.description ?? ""}`.toLowerCase();

  if (combinedText.includes("zawsze wege")) {
    tags.add("wege");
  } else if (
    combinedText.includes("dostępne również wege") ||
    combinedText.includes("lub wege")
  ) {
    tags.add("opcja-wege");
  }

  return Array.from(tags);
}

function resolveLatestIsoTimestamp(
  ...candidates: Array<string | null | undefined>
): string {
  let latestMs = 0;

  for (const candidate of candidates) {
    if (!candidate) continue;
    const ms = Date.parse(candidate);
    if (Number.isFinite(ms) && ms > latestMs) {
      latestMs = ms;
    }
  }

  return new Date(latestMs || Date.parse(CATALOG_STATIC_UPDATED_AT)).toISOString();
}

function mapEventOffers(): PublicCatalogEventOffer[] {
  return ALL_EVENT_OFFERS.map((offer) => ({
    id: offer.id,
    slug: offer.slug,
    name: offer.name,
    description: offer.description ?? null,
    pricePerPersonGross: offer.pricePerPersonGross,
    vatRate: offer.vatRate,
    durationLabel: offer.durationLabel ?? null,
    minGuests: offer.minGuests ?? null,
    maxGuests: offer.maxGuests ?? null,
    isActive: offer.isActive,
    sections: offer.sections.map((section) => ({
      id: section.id,
      title: section.title,
      pickMin: section.pickMin,
      pickMax: section.pickMax,
      defaultServingStyle: section.defaultServingStyle,
      allowedServingStyles: [...section.allowedServingStyles],
      perPersonNote: section.perPersonNote ?? null,
      options: section.options.map((option) => ({
        id: option.id,
        name: option.name,
        description: option.description ?? null,
        allergens: [...option.allergens],
        tags: [...option.tags],
      })),
    })),
    extraNotes: offer.extraNotes ?? null,
  }));
}

export async function getPublicCatalog(options?: {
  bypassCache?: boolean;
}): Promise<PublicCatalogResponse> {
  const sanityMenu = await getMenuData(options);
  const hasSanityCategories =
    Array.isArray(sanityMenu?.categories) && sanityMenu.categories.length > 0;

  const sourceCategories = hasSanityCategories
    ? sanityMenu.categories!
    : DEFAULT_MENU_SECTION_DATA.categories;

  const fallbackPrices = buildFallbackPriceLookup();

  const categories: PublicCatalogMenuCategory[] = sourceCategories.map(
    (category) => {
      const categoryId =
        category.key?.trim() || slugifyCatalogId(category.label);

      const items: PublicCatalogMenuItem[] = (category.items ?? []).map(
        (item) => {
          const itemId =
            item._key ||
            item.id ||
            `${categoryId}-${slugifyCatalogId(item.name)}`;

          let priceGross = 0;
          if (typeof item.price === "number" && Number.isFinite(item.price)) {
            priceGross = item.price;
          } else {
            priceGross =
              fallbackPrices.byId.get(itemId) ??
              fallbackPrices.byName.get(item.name.trim().toLowerCase()) ??
              0;
          }

          return {
            id: itemId,
            name: item.name.trim(),
            description: formatIngredients(item.description) || null,
            priceGross,
            weightOrPortion: item.weightOrPortion ?? null,
            allergens: Array.isArray(item.allergens) ? [...item.allergens] : [],
            tags: resolveMenuItemTags(item),
            isAvailable: item.isAvailable ?? true,
          };
        }
      );

      return {
        id: categoryId,
        name: category.label.trim(),
        description: category.description?.trim() || null,
        items,
      };
    }
  );

  return {
    schemaVersion: "1.0",
    updatedAt: resolveLatestIsoTimestamp(
      sanityMenu?._updatedAt,
      CATALOG_STATIC_UPDATED_AT
    ),
    venue: {
      name: CATALOG_VENUE.name,
      websiteUrl: CATALOG_VENUE.websiteUrl,
      currency: CATALOG_VENUE.currency,
    },
    regularMenu: {
      title:
        sanityMenu?.title?.trim() || DEFAULT_MENU_SECTION_DATA.title,
      validFrom: null,
      validUntil: null,
      categories,
    },
    eventOffers: mapEventOffers(),
  };
}
