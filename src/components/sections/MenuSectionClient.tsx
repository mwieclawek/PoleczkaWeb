"use client";

import React, { useEffect, useState, useRef } from "react";
import { trackEvent } from "@/lib/analytics";
import { formatIngredients } from "@/lib/opening-hours";

import {
  DEFAULT_MENU_SECTION_DATA,
  type MenuCategory,
  type MenuItemData,
  type MenuSectionData,
} from "@/data/catalog";

export type { MenuCategory, MenuItemData, MenuSectionData };
export const defaultMenuSectionData = DEFAULT_MENU_SECTION_DATA;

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
