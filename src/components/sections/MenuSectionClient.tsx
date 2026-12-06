"use client";

import React, { useEffect, useState, useRef } from "react";
import { trackEvent } from "@/lib/analytics";
import { formatIngredients } from "@/lib/opening-hours";

export interface MenuItemData {
  _key?: string;
  id?: string;
  name: string;
  description: string;
  price?: number;
  highlighted?: boolean;
  featuredInShowcase?: boolean;
  imageUrl?: string;
}

export interface MenuCategory {
  _key?: string;
  key: string;
  label: string;
  items: MenuItemData[];
}

export interface MenuSectionData {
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

export const defaultMenuSectionData: Required<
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
          description: "ROSÓŁ / MAKARON ZWIERZĄTKA",
          highlighted: false,
        },
        {
          id: "9ae2b75de3872d9923b589325dd3d350",
          name: "Zupa pomidorowa",
          description: "ZUPA POMIDOROWA / MAKARON ZWIERZĄTKA",
          highlighted: false,
        },
        {
          id: "d76469748034fd81832cf4fb6a5eb044",
          name: "Nuggetsy z frytkami",
          description: "DOMOWE NUGGETSY / DOMOWE FRYTKI / KETCHUP",
          highlighted: false,
        },
      ],
    },
  ],
};

function getCategoryKey(cat: MenuCategory): string {
  return (cat.key || cat.label)
    .toLowerCase()
    .replace(/\s+/g, "-");
}

export default function MenuSectionClient({
  initialData,
}: {
  initialData: MenuSectionData | null;
}) {
  const data = {
    seasonTag: initialData?.seasonTag?.trim() || defaultMenuSectionData.seasonTag,
    title: initialData?.title?.trim() || defaultMenuSectionData.title,
    description:
      initialData?.description?.trim() || defaultMenuSectionData.description,
    footerNote:
      initialData?.footerNote?.trim() || defaultMenuSectionData.footerNote,
    categories:
      initialData?.categories && initialData.categories.length > 0
        ? initialData.categories
        : defaultMenuSectionData.categories,
  };

  const sectionRef = useRef<HTMLElement | null>(null);
  const hasTrackedView = useRef(false);

  const activeCategories =
    data.categories && data.categories.length > 0
      ? data.categories
      : defaultMenuSectionData.categories;

  const [activeCategoryKey, setActiveCategoryKey] = useState<string>(() =>
    getCategoryKey(activeCategories[0])
  );

  // Track GA4 viewed_menu_section
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || hasTrackedView.current) return;
    if (typeof window === "undefined" || !("IntersectionObserver" in window))
      return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasTrackedView.current) {
            hasTrackedView.current = true;
            try {
              trackEvent("viewed_menu_section");
            } catch (err) {
              console.warn("Analytics error:", err);
            }
            observer.disconnect();
          }
        });
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Scroll-spy for category headings
  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window))
      return;

    const targets = activeCategories
      .map((cat) => document.getElementById(`menu-${getCategoryKey(cat)}`))
      .filter((el): el is HTMLElement => el !== null);

    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );
        if (visible.length > 0) {
          const id = visible[0].target.id.replace(/^menu-/, "");
          setActiveCategoryKey(id);
        }
      },
      { rootMargin: "-110px 0px -55% 0px", threshold: 0 }
    );

    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, [activeCategories]);

  return (
    <section
      id="menu"
      ref={sectionRef}
      className="w-full bg-[var(--bg-surface)] py-20 lg:py-28 border-y border-[var(--border-hairline)]"
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left sticky column */}
          <aside className="lg:col-span-3 lg:sticky lg:top-24 self-start">
            <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
              {data.seasonTag}
            </p>
            <h2 className="font-heading text-3xl md:text-[38px] font-medium leading-[1.06] tracking-[-0.02em] text-[var(--text-ink)]">
              {data.title}
            </h2>

            {data.description && (
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                {data.description}
              </p>
            )}

            {/* Desktop vertical anchor list with scroll-spy */}
            <nav
              aria-label="Kategorie karty dań"
              className="mt-7 hidden border-t border-[var(--border-hairline)] lg:block"
            >
              <ul>
                {activeCategories.map((cat) => {
                  const catKey = getCategoryKey(cat);
                  const isActive = activeCategoryKey === catKey;
                  return (
                    <li
                      key={cat._key || catKey}
                      className="border-b border-[var(--border-hairline)]"
                    >
                      <a
                        href={`#menu-${catKey}`}
                        onClick={() => setActiveCategoryKey(catKey)}
                        className={`flex items-center justify-between py-3 text-sm transition-colors ${isActive
                            ? "font-medium text-[var(--text-ink)]"
                            : "text-[var(--text-muted)] hover:text-[var(--text-ink)]"
                          }`}
                      >
                        <span>{cat.label}</span>
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-[var(--brand-accent)]"
                          />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Mobile horizontal category jump links */}
            <nav
              aria-label="Kategorie karty dań"
              className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-y border-[var(--border-hairline)] py-3 lg:hidden"
            >
              {activeCategories.map((cat) => {
                const catKey = getCategoryKey(cat);
                return (
                  <a
                    key={cat._key || catKey}
                    href={`#menu-${catKey}`}
                    className="text-sm font-medium text-[var(--text-ink)] underline underline-offset-4 decoration-[var(--border-strong)]"
                  >
                    {cat.label}
                  </a>
                );
              })}
            </nav>

            {/* Editorial notes */}
            <div className="mt-7 space-y-2 border-t border-[var(--border-hairline)] pt-5 text-xs leading-relaxed text-[var(--text-muted)]">
              <p>
                {initialData?.dietaryNote?.trim() ||
                  "Wybrane dania przygotowujemy również w wersji wegetariańskiej - zapytajcie obsługę o szczegóły i alergeny."}
              </p>
              <p>
                {initialData?.packagingNote?.trim() ||
                  "Do zamówień na wynos doliczana jest opłata za opakowanie."}
              </p>
              {data.footerNote && <p>{data.footerNote}</p>}
            </div>
          </aside>

          {/* Right printed-card two-column menu */}
          <div className="lg:col-span-9">
            <div className="grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2 items-start">
              {activeCategories.map((cat) => {
                const catKey = getCategoryKey(cat);
                return (
                  <div
                    key={cat._key || catKey}
                    id={`menu-${catKey}`}
                    className="scroll-mt-24"
                  >
                    <h3 className="font-heading text-2xl font-medium leading-[1.1] tracking-[-0.015em] text-[var(--text-ink)] border-b border-[#5D0B29]/20 pb-2.5 mb-2">
                      {cat.label}
                    </h3>

                    <div>
                      {cat.items?.map((item, idx) => (
                        <div
                          key={item._key || `${item.name}-${idx}`}
                          className="border-b border-[var(--border-hairline)] py-3.5"
                        >
                          <div className="flex items-baseline justify-between gap-4">
                            <div className="flex flex-wrap items-center gap-2">
                              <h4 className="text-[15px] font-semibold leading-snug text-[var(--text-ink)]">
                                {item.name}
                              </h4>
                              {item.highlighted && (
                                <span className="inline-flex items-center gap-1 rounded-[2px] border border-[var(--border-strong)] px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                                  <span
                                    aria-hidden="true"
                                    className="h-1 w-1 rounded-full bg-[var(--brand-accent)]"
                                  />
                                  KLASYK
                                </span>
                              )}
                            </div>

                            {item.price != null && (
                              <span className="shrink-0 text-sm font-medium tabular-nums text-[var(--text-ink)] whitespace-nowrap">
                                {item.price}&nbsp;zł
                              </span>
                            )}
                          </div>

                          {item.description && (
                            <p className="mt-1 text-[13px] leading-relaxed text-[var(--text-muted)]">
                              {formatIngredients(item.description)}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
