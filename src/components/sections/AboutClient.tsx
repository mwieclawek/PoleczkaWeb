"use client";

import React from "react";
import { Accessibility, Leaf, Trees, Users, Utensils } from "lucide-react";

export interface PrincipleItem {
  _key?: string;
  title: string;
  text?: string;
}

export interface VenueHighlightItem {
  _key?: string;
  icon?: string;
  title?: string;
  description?: string;
}

export interface AboutData {
  subtitle?: string;
  editorialHeading?: string;
  heading?: string;
  history?: string[];
  principles?: PrincipleItem[];
  venueHighlights?: VenueHighlightItem[];
  interiorImageUrl?: string;
  interiorCaption?: string;
}

export const defaultAboutData: Required<
  Pick<
    AboutData,
    | "subtitle"
    | "heading"
    | "history"
    | "principles"
    | "interiorImageUrl"
    | "interiorCaption"
  >
> = {
  subtitle: "Kim jesteśmy",
  heading: "O nas",
  history: [
    "Bistro Poleczka to miejsce, które powstało z miłości do jedzenia i chęci dzielenia się nim z innymi. Tworzone przez trójkę przyjaciół, jest realizacją naszego wieloletniego marzenia o własnym miejscu, w którym będziemy mogli Was gościć.",
    "Sercem Bistro Poleczka jest autorskie ujęcie tradycyjnej kuchni polskiej, bazujące na lokalnych i sezonowych produktach. Zamiast sztywnych ram czy nowoczesnych haseł typu fusion, serwujemy własne spojrzenie na wyjątkowe kompozycje smakowe oraz świeże odsłony polskich klasyków.",
    "W środku czeka na Was luźna i niezwykle przyjazna atmosfera – dbamy o to, aby każdy z naszych gości czuł się u nas w pełni komfortowo i jak u siebie. Zapraszamy!",
  ],
  principles: [],
  interiorImageUrl: "/images/bistro-team.jpg",
  interiorCaption: "Zespół Bistro Poleczka · ul. Stefana Jaracza 77B, Wrocław (Ołbin)",
};

const VENUE_HIGHLIGHTS = [
  {
    icon: Trees,
    title: "Ogródek",
    description:
      "W ciepłe dni zapraszamy do stolików na zewnątrz, w spokojnej części Ołbina.",
  },
  {
    icon: Users,
    title: "Imprezy okolicznościowe i obiady rodzinne",
    description:
      "Organizujemy przyjęcia okolicznościowe, rodzinne obiady oraz kameralne spotkania firmowe.",
  },
  {
    icon: Leaf,
    title: "Opcje wegetariańskie i wegańskie",
    description:
      "Codzienna zupa dnia zawsze wege, a wybrane klasyki przygotowujemy również roślinnie.",
  },
  {
    icon: Accessibility,
    title: "Wejście dostępne dla wózków",
    description:
      "Wygodny, bezprogowy dostęp z poziomu ulicy dla wózków inwalidzkich i dziecięcych.",
  },
];

function resolveHighlightIcon(iconName?: string) {
  switch (iconName) {
    case "trees":
      return Trees;
    case "users":
      return Users;
    case "leaf":
      return Leaf;
    case "accessibility":
      return Accessibility;
    default:
      return Utensils;
  }
}

export default function AboutClient({
  initialData,
}: {
  initialData: AboutData | null;
}) {
  const rawHeading = initialData?.heading?.trim() || defaultAboutData.heading;
  const displayHeading =
    initialData?.editorialHeading?.trim() ||
    (rawHeading === "O nas" ? "Rozgośćcie się!" : rawHeading);
  const displayEyebrow =
    rawHeading === "O nas"
      ? "O nas"
      : initialData?.subtitle?.trim() || defaultAboutData.subtitle;

  const history =
    initialData?.history && initialData.history.length > 0
      ? initialData.history.map((p) => p.trim()).filter(Boolean)
      : defaultAboutData.history;

  const [leadParagraph, ...bodyParagraphs] = history;

  const customHighlights =
    initialData?.venueHighlights && initialData.venueHighlights.length > 0
      ? initialData.venueHighlights
          .filter((h) => Boolean(h?.title?.trim()))
          .map((h) => ({
            key: h._key || h.title!,
            icon: resolveHighlightIcon(h.icon),
            title: h.title!.trim(),
            description: h.description?.trim() || "",
          }))
      : null;

  const highlightsToRender =
    customHighlights && customHighlights.length > 0
      ? customHighlights
      : VENUE_HIGHLIGHTS.map((h) => ({ key: h.title, ...h }));

  const interiorImageUrl =
    initialData?.interiorImageUrl || defaultAboutData.interiorImageUrl;
  const interiorCaption =
    initialData?.interiorCaption?.trim() || defaultAboutData.interiorCaption;

  return (
    <section id="about" className="bg-[var(--bg-canvas)] py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        {/* Top row: Narrative left, 4 venue highlights right */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7">
            <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
              {displayEyebrow}
            </p>
            <h2 className="font-heading text-3xl md:text-5xl font-medium leading-[1.06] tracking-[-0.02em] text-[var(--text-ink)]">
              {displayHeading}
            </h2>

            {leadParagraph && (
              <p className="mt-6 text-lg leading-relaxed text-[var(--text-ink)]">
                {leadParagraph}
              </p>
            )}

            {bodyParagraphs.length > 0 && (
              <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-[var(--text-muted)]">
                {bodyParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <ul className="border-t border-[var(--border-hairline)]">
              {highlightsToRender.map((item) => (
                <li
                  key={item.key}
                  className="flex items-start gap-3.5 border-b border-[var(--border-hairline)] py-4"
                >
                  <item.icon
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-primary)]"
                    strokeWidth={1.5}
                  />
                  <div>
                    <h3 className="text-sm font-semibold text-[var(--text-ink)]">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-[13px] leading-relaxed text-[var(--text-muted)]">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Venue and team photograph */}
        {interiorImageUrl && (
          <figure className="mt-14 lg:mt-16">
            <div className="aspect-[4/3] md:aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
              <img
                src={interiorImageUrl}
                alt="Zespół Bistro Poleczka w lokalu przy ul. Stefana Jaracza 77B we Wrocławiu"
                className="h-full w-full object-cover object-[50%_55%]"
              />
            </div>
            <figcaption className="mt-2.5 text-xs text-[var(--text-muted)]">
              {interiorCaption}
            </figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}
