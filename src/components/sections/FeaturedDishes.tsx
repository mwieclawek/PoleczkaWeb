import React from "react";
import { formatIngredients } from "@/lib/opening-hours";
import {
  defaultMenuSectionData,
  type MenuItemData,
  type MenuSectionData,
} from "./MenuSectionClient";

interface FeaturedDishCard {
  name: string;
  description: string;
  price?: number;
  imageUrl: string;
  imageClassName?: string;
}

const FEATURED_FALLBACKS: {
  lead: FeaturedDishCard;
  grid: FeaturedDishCard[];
} = {
  lead: {
    name: "Trio degustacyjne Poleczki",
    description: "Pyra z gzikiem · kaszanka na chałce · tatar",
    price: 90,
    imageUrl: "/images/dish-trio.jpg",
  },
  grid: [
    {
      name: "Kotlet schabowy",
      description:
        "Schab marynowany w mleku i cebuli · ziemniaczane puree z chrzanem · karmelizowana cebula",
      price: 39,
      imageUrl: "/images/dish-schabowy.jpg",
    },
    {
      name: "Kluski śląskie z polędwiczką",
      description:
        "Kluski śląskie · polędwiczka wieprzowa · sos chrzanowy · żurawina · szczypior",
      price: 39,
      imageUrl: "/images/dish-kluski-slaskie.jpg",
    },
    {
      name: "Kaszanka na chałce",
      description:
        "Kaszanka smażona z cebulą · grilowana chałka · salsa z zielonego jabłka · boczek",
      price: 32,
      imageUrl: "/images/dish-kaszanka.jpg",
    },
    {
      name: "Rosół z trzech mięs",
      description:
        "Bulion z wołowiny, kury i kaczki · makaron z naleśnika razowego · olej szczypiorkowy · pietruszka",
      price: 25,
      imageUrl: "/images/dish-rosol.jpg",
      imageClassName: "object-[50%_55%]",
    },
    {
      name: "Rustykalne kluski dyniowe z serem",
      description:
        "Kluski dyniowe z twarogiem podsmażane na maśle · krem cytrynowy · jogurt · kruszona beza",
      price: 30,
      imageUrl: "/images/dish-kluski-dyniowe.jpg",
    },
    {
      name: "Tost francuski",
      description:
        "Chałka w jajku i mleku smażona na maśle · lody waniliowe · maliny w cukrze",
      price: 33,
      imageUrl: "/images/dish-tost-francuski.jpg",
    },
  ],
};

const KNOWN_DISH_IMAGES: Record<
  string,
  { imageUrl: string; imageClassName?: string }
> = {
  "trio degustacyjne poleczki": { imageUrl: "/images/dish-trio.jpg" },
  "kotlet schabowy": { imageUrl: "/images/dish-schabowy.jpg" },
  "kluski śląskie z polędwiczką": {
    imageUrl: "/images/dish-kluski-slaskie.jpg",
  },
  "kaszanka na chałce": { imageUrl: "/images/dish-kaszanka.jpg" },
  "rosół z trzech mięs": {
    imageUrl: "/images/dish-rosol.jpg",
    imageClassName: "object-[50%_55%]",
  },
  "rustykalne kluski dyniowe z serem": {
    imageUrl: "/images/dish-kluski-dyniowe.jpg",
  },
  "tost francuski": { imageUrl: "/images/dish-tost-francuski.jpg" },
  "korzenne policzki wołowe": { imageUrl: "/images/hero-policzki.jpg" },
};

function flattenItems(menuData?: MenuSectionData | null): MenuItemData[] {
  const categories =
    menuData?.categories && menuData.categories.length > 0
      ? menuData.categories
      : defaultMenuSectionData.categories;
  return categories.flatMap((c) => c.items || []);
}

function hydrateDish(
  fallback: FeaturedDishCard,
  allItems: MenuItemData[]
): FeaturedDishCard {
  const match = allItems.find(
    (item) =>
      item.name.trim().toLowerCase() === fallback.name.trim().toLowerCase()
  );
  if (!match) return fallback;
  return {
    name: match.name,
    description: formatIngredients(match.description) || fallback.description,
    price: match.price ?? fallback.price,
    imageUrl: match.imageUrl || fallback.imageUrl,
    imageClassName: fallback.imageClassName,
  };
}

export default function FeaturedDishes({
  menuData,
}: {
  menuData?: MenuSectionData | null;
}) {
  const allItems = flattenItems(menuData);

  const sectionTitle =
    menuData?.featuredTitle?.trim() ||
    "Dania, po które goście wracają najczęściej";
  const sectionSubtitle =
    menuData?.featuredSubtitle?.trim() ||
    "Od przystawek do dzielenia po polskie klasyki i desery w naszym ujęciu.";

  const sanityShowcaseItems: FeaturedDishCard[] = allItems
    .filter((item) => Boolean(item.featuredInShowcase))
    .map((item) => {
      const known = KNOWN_DISH_IMAGES[item.name.trim().toLowerCase()];
      const resolvedImage = item.imageUrl || known?.imageUrl || "";
      return {
        name: item.name,
        description: formatIngredients(item.description),
        price: item.price,
        imageUrl: resolvedImage,
        imageClassName: known?.imageClassName,
      };
    })
    .filter((item) => Boolean(item.imageUrl));

  const useCustomSanityShowcase = sanityShowcaseItems.length >= 2;
  const leadDish = useCustomSanityShowcase
    ? sanityShowcaseItems[0]
    : hydrateDish(FEATURED_FALLBACKS.lead, allItems);
  const gridDishes = useCustomSanityShowcase
    ? sanityShowcaseItems.slice(1)
    : FEATURED_FALLBACKS.grid.map((d) => hydrateDish(d, allItems));

  return (
    <section
      id="featured"
      className="bg-[var(--bg-canvas)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        {/* Two-column editorial header */}
        <div className="mb-12 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-6">
            <h2 className="font-heading text-3xl md:text-4xl font-medium leading-[1.06] tracking-[-0.02em] text-[var(--text-ink)]">
              {sectionTitle}
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-sm leading-relaxed text-[var(--text-muted)] lg:ml-auto lg:max-w-md">
              {sectionSubtitle}
            </p>
          </div>
        </div>

        {/* Top horizontal showcase for Trio degustacyjne (16:9 uncropped) */}
        <article className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7">
            <div className="aspect-[16/9] w-full overflow-hidden rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
              <img
                src={leadDish.imageUrl}
                alt={leadDish.name}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1 rounded-[2px] border border-[var(--border-strong)] px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
              <span
                aria-hidden="true"
                className="h-1 w-1 rounded-full bg-[var(--brand-accent)]"
              />
              KLASYK
            </span>

            <div className="mt-3 flex items-baseline justify-between gap-4">
              <h3 className="font-heading text-2xl md:text-3xl font-medium leading-[1.15] text-[var(--text-ink)]">
                {leadDish.name}
              </h3>
              {leadDish.price != null && (
                <span className="shrink-0 text-base font-medium tabular-nums text-[var(--text-ink)]">
                  {leadDish.price}&nbsp;zł
                </span>
              )}
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
              {leadDish.description}
            </p>
          </div>
        </article>

        {/* Balanced 3x2 grid on desktop (2x3 on tablet) for all 6 remaining dishes */}
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {gridDishes.map((dish) => (
            <article key={dish.name} className="flex flex-col">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
                <img
                  src={dish.imageUrl}
                  alt={dish.name}
                  className={`h-full w-full object-cover ${
                    dish.imageClassName || ""
                  }`}
                />
              </div>
              <div className="mt-3">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-[15px] font-semibold text-[var(--text-ink)]">
                    {dish.name}
                  </h3>
                  {dish.price != null && (
                    <span className="shrink-0 text-sm font-medium tabular-nums text-[var(--text-ink)]">
                      {dish.price}&nbsp;zł
                    </span>
                  )}
                </div>
                <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-[var(--text-muted)]">
                  {dish.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Hairline footer strip with anchor to full menu */}
        <div className="mt-12 flex justify-end border-t border-[var(--border-hairline)] pt-6">
          <a
            href="#menu"
            className="shrink-0 text-sm font-medium text-[var(--brand-primary)] underline underline-offset-4 decoration-[var(--brand-primary)]/40 transition-colors hover:text-[var(--brand-primary-hover)]"
          >
            Całe menu poniżej &darr;
          </a>
        </div>
      </div>
    </section>
  );
}
