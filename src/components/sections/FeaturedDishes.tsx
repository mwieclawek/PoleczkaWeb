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
}

const FEATURED_FALLBACKS: {
  lead: FeaturedDishCard;
  portrait: FeaturedDishCard;
  grid: FeaturedDishCard[];
} = {
  lead: {
    name: "Trio degustacyjne Poleczki",
    description: "Pyra z gzikiem · kaszanka na chałce · tatar",
    price: 90,
    imageUrl: "/images/dish-trio.jpg",
  },
  portrait: {
    name: "Rosół z trzech mięs",
    description:
      "Bulion z wołowiny, kury i kaczki · makaron z naleśnika razowego · olej szczypiorkowy · pietruszka",
    price: 25,
    imageUrl: "/images/dish-rosol.jpg",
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
      name: "Kaszanka na chałce",
      description:
        "Kaszanka smażona z cebulą · grilowana chałka · salsa z zielonego jabłka · boczek",
      price: 32,
      imageUrl: "/images/dish-kaszanka.jpg",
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
  };
}

export default function FeaturedDishes({
  menuData,
}: {
  menuData?: MenuSectionData | null;
}) {
  const allItems = flattenItems(menuData);
  const leadDish = hydrateDish(FEATURED_FALLBACKS.lead, allItems);
  const portraitDish = hydrateDish(FEATURED_FALLBACKS.portrait, allItems);
  const gridDishes = FEATURED_FALLBACKS.grid.map((d) =>
    hydrateDish(d, allItems)
  );

  const featuredNames = new Set(
    [leadDish.name, portraitDish.name, ...gridDishes.map((d) => d.name)].map(
      (n) => n.trim().toLowerCase()
    )
  );

  const extraClassics = allItems
    .filter(
      (item) =>
        item.highlighted &&
        !featuredNames.has(item.name.trim().toLowerCase()) &&
        !item.name.toLowerCase().includes("policzki")
    )
    .slice(0, 2);

  const fallbackClassics: MenuItemData[] =
    extraClassics.length > 0
      ? extraClassics
      : [
          { name: "Trio Pajd", description: "", price: 33, highlighted: true },
          {
            name: "Pajda z pasztetem",
            description: "",
            price: 25,
            highlighted: true,
          },
        ];

  return (
    <section className="bg-[var(--bg-canvas)] py-20 lg:py-28 border-t border-[var(--border-hairline)]">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        {/* Two-column editorial header */}
        <div className="mb-12 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-6">
            <h2 className="font-heading text-3xl md:text-4xl font-medium leading-[1.06] tracking-[-0.02em] text-[var(--text-ink)]">
              Od tego zacznijcie
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-sm leading-relaxed text-[var(--text-muted)] lg:ml-auto lg:max-w-md">
              Dania, po które goście wracają najczęściej — od przystawek do
              dzielenia po polskie klasyki i desery w naszym ujęciu.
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

        {/* Asymmetric bento below: portrait Rosół on left + 2x2 grid on right */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          {/* Portrait dish spanning both rows */}
          <article className="lg:col-span-5 flex flex-col">
            <div className="aspect-[3/4] lg:aspect-auto lg:flex-1 lg:min-h-[420px] w-full overflow-hidden rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
              <img
                src={portraitDish.imageUrl}
                alt={portraitDish.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-3">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-[15px] font-semibold text-[var(--text-ink)]">
                  {portraitDish.name}
                </h3>
                {portraitDish.price != null && (
                  <span className="shrink-0 text-sm font-medium tabular-nums text-[var(--text-ink)]">
                    {portraitDish.price}&nbsp;zł
                  </span>
                )}
              </div>
              <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-[var(--text-muted)]">
                {portraitDish.description}
              </p>
            </div>
          </article>

          {/* Right 2x2 grid */}
          <div className="lg:col-span-7 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2">
            {gridDishes.map((dish) => (
              <article key={dish.name} className="flex flex-col">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
                  <img
                    src={dish.imageUrl}
                    alt={dish.name}
                    className="h-full w-full object-cover"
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
        </div>

        {/* Hairline footer strip with 2 extra textual classics + anchor to full menu */}
        <div className="mt-12 flex flex-col gap-4 border-t border-[var(--border-hairline)] pt-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8 sm:gap-y-2">
            {fallbackClassics.map((classic) => (
              <div
                key={classic.name}
                className="flex items-center gap-2.5 text-sm"
              >
                <span className="inline-flex items-center gap-1 rounded-[2px] border border-[var(--border-strong)] px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                  <span
                    aria-hidden="true"
                    className="h-1 w-1 rounded-full bg-[var(--brand-accent)]"
                  />
                  KLASYK
                </span>
                <span className="font-medium text-[var(--text-ink)]">
                  {classic.name}
                </span>
                {classic.price != null && (
                  <span className="tabular-nums text-[var(--text-muted)]">
                    {classic.price}&nbsp;zł
                  </span>
                )}
              </div>
            ))}
          </div>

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
