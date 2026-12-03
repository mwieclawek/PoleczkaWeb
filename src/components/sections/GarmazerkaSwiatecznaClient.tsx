"use client";

import React from "react";
import Link from "next/link";
import {
  CalendarCheck,
  Clock,
  Download,
  Fish,
  Flame,
  Mail,
  MapPin,
  Phone,
  Salad,
  Sparkles,
  Utensils,
} from "lucide-react";

interface DishVariant {
  label: string;
  price: string;
  unit: string;
}

interface CateringItem {
  name: string;
  price?: string;
  unit?: string;
  badge?: "Wege" | "Opcja Wege";
  variants?: DishVariant[];
}

interface CateringCategory {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  items: CateringItem[];
}

const categories: CateringCategory[] = [
  {
    title: "Zupy i dania gorące",
    subtitle: "Tradycyjne wigilijne klasyki gotowe do podgrzania",
    icon: <Flame className="w-5 h-5 text-[#D9A261]" />,
    items: [
      {
        name: "Barszcz czerwony Wege",
        price: "34 zł",
        unit: "1 l",
        badge: "Wege",
      },
      {
        name: "Gołąbki z pęczakiem, grzybami i wieprzowiną lub Wege",
        price: "18 zł",
        unit: "szt.",
        badge: "Opcja Wege",
      },
      {
        name: "Krokiety z kapustą i grzybami",
        price: "13 zł",
        unit: "szt.",
      },
      {
        name: "Krokiety z mięsem",
        price: "15 zł",
        unit: "szt.",
      },
    ],
  },
  {
    title: "Mięsa pieczone i pasztet",
    subtitle: "Aromatyczne pieczenie i domowy pasztet na świąteczny stół",
    icon: <Utensils className="w-5 h-5 text-[#D9A261]" />,
    items: [
      {
        name: "Schab ze śliwką",
        price: "85 zł",
        unit: "kg",
      },
      {
        name: "Karkówka pieczona",
        price: "90 zł",
        unit: "kg",
      },
      {
        name: "Boczek rolowany",
        price: "80 zł",
        unit: "kg",
      },
      {
        name: "Pasztet",
        variants: [
          { label: "foremka mała", price: "32 zł", unit: "500 g" },
          { label: "foremka duża", price: "60 zł", unit: "kg" },
        ],
      },
    ],
  },
  {
    title: "Sałatki i dodatki",
    subtitle: "Klasyczne sałatki i dodatki przygotowane od podstaw",
    icon: <Salad className="w-5 h-5 text-[#D9A261]" />,
    items: [
      {
        name: "Sałatka jarzynowa",
        price: "30 zł",
        unit: "500 g",
      },
      {
        name: "Sałatka ziemniaczana",
        price: "32 zł",
        unit: "500 g",
      },
      {
        name: "Sałatka ziemniaczana ze śledziem",
        price: "34 zł",
        unit: "500 g",
      },
      {
        name: "Ćwikła",
        price: "16 zł",
        unit: "200 g",
      },
    ],
  },
  {
    title: "Śledzie i boczniaki",
    subtitle: "Świąteczne przystawki w marynatach i kremowych sosach",
    icon: <Fish className="w-5 h-5 text-[#D9A261]" />,
    items: [
      {
        name: "Śledzie w sosie śmietanowym",
        price: "42 zł",
        unit: "500 g",
      },
      {
        name: "Śledzie z porem i orzechem włoskim",
        price: "46 zł",
        unit: "500 g",
      },
      {
        name: "Śledzie z suszonymi pomidorami i czerwoną cebulą",
        price: "46 zł",
        unit: "500 g",
      },
      {
        name: "Boczniaki a'la śledzie z suszonymi pomidorami i czerwoną cebulą",
        price: "36 zł",
        unit: "400 g",
        badge: "Wege",
      },
    ],
  },
];

const mailtoHref =
  "mailto:kontakt@bistropoleczka.pl?subject=Zam%C3%B3wienie%20-%20Garma%C5%BCerka%20%C5%9Awi%C4%85teczna%202026";

export default function GarmazerkaSwiatecznaClient() {
  return (
    <div className="min-h-screen bg-[#FFFDF6] text-[#2D151E]">
      {/* Top accent bar */}
      <div className="h-1.5 bg-[#960C3F] shadow-sm shrink-0" />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24 border-b border-[#960C3F]/10 bg-gradient-to-b from-[#960C3F]/[0.04] via-transparent to-[#FFFDF6]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center relative z-10">
          <div className="inline-block rounded-full bg-[#960C3F]/10 border border-[#960C3F]/20 px-4 py-1.5 text-xs md:text-sm font-semibold text-[#960C3F] uppercase tracking-wider mb-6">
            Bistro Poleczka · Wrocław (ul. Jaracza 77B) · Garmażerka Świąteczna
          </div>

          <h1 className="font-heading text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-[#960C3F] mb-6 leading-[1.08]">
            Oferta Świąteczna <span className="text-[#CA5254]">2026</span>
            <span className="sr-only">
              {" "}
              — Garmażerka świąteczna i potrawy wigilijne na wynos we Wrocławiu
            </span>
          </h1>

          <p className="max-w-3xl mx-auto text-lg sm:text-xl md:text-2xl text-[#960C3F]/80 leading-relaxed mb-8 font-light">
            Domowe potrawy świąteczne na Twój wigilijny stół — przygotowane od podstaw w kuchni Bistro Poleczka przy ul. Stefana Jaracza 77B we Wrocławiu. Zamów z wyprzedzeniem i odbierz gotowe dania przed świętami.
          </p>

          {/* Prominent Order & Pickup Dates */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 max-w-2xl mx-auto mb-10">
            <div className="flex-1 flex items-center justify-center gap-3 rounded-2xl bg-white border border-[#960C3F]/20 px-5 py-3.5 shadow-sm">
              <CalendarCheck className="w-5 h-5 text-[#CA5254] shrink-0" />
              <div className="text-left">
                <span className="block text-[11px] uppercase tracking-wider font-semibold text-[#960C3F]/60">
                  Przyjmowanie zamówień
                </span>
                <span className="text-sm sm:text-base font-bold text-[#960C3F]">
                  Zamów do 14.12
                </span>
              </div>
            </div>

            <div className="flex-1 flex items-center justify-center gap-3 rounded-2xl bg-[#960C3F] text-[#FFFDF6] px-5 py-3.5 shadow-md shadow-[#960C3F]/20">
              <Clock className="w-5 h-5 text-[#D9A261] shrink-0" />
              <div className="text-left">
                <span className="block text-[11px] uppercase tracking-wider font-semibold text-[#D9A261]">
                  Odbiór w lokalu
                </span>
                <span className="text-sm sm:text-base font-bold">
                  23.12 do godziny 18:00
                </span>
              </div>
            </div>
          </div>

          {/* Quick CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-3xl mx-auto">
            <a
              href={mailtoHref}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#960C3F] px-8 py-4 text-base font-semibold text-[#FFFDF6] shadow-lg shadow-[#960C3F]/25 hover:bg-[#CA5254] hover:shadow-xl transition-all whitespace-nowrap"
            >
              <Mail className="w-5 h-5 text-[#D9A261]" />
              Zamów mailowo: kontakt@bistropoleczka.pl
            </a>

            <a
              href="/oferta-garmazerka-swiateczna-2026.pdf"
              download="Oferta_Swiateczna_2026_Garmazerka_Bistro_Poleczka.pdf"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#960C3F] px-8 py-4 text-base font-semibold text-[#960C3F] hover:bg-[#960C3F]/5 transition-colors whitespace-nowrap"
            >
              <Download className="w-4 h-4 text-[#D9A261]" />
              Pobierz ofertę (PDF)
            </a>

            <a
              href="tel:+48718808708"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-white border border-[#960C3F]/20 px-8 py-4 text-base font-semibold text-[#960C3F] hover:bg-[#FFFDF6] hover:border-[#960C3F]/40 transition-colors shadow-sm whitespace-nowrap shrink-0 min-w-[190px]"
            >
              <Phone className="w-4 h-4 text-[#CA5254] shrink-0" />
              <span>71 880 87 08</span>
            </a>
          </div>
        </div>
      </section>

      {/* Menu / Price List Section */}
      <section className="py-14 md:py-24 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-[#960C3F]">
            Cennik garmażerki świątecznej
          </h2>
          <p className="text-base text-[#960C3F]/70 mt-2">
            Wszystkie dania pakowane na wynos · Zamówienia przyjmujemy do 14 grudnia
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className="rounded-3xl border border-[#960C3F]/15 bg-white p-6 sm:p-8 shadow-xl shadow-[#960C3F]/5 transition-all hover:border-[#960C3F]/30"
            >
              <div className="flex items-center gap-3.5 pb-5 mb-5 border-b border-[#960C3F]/10">
                <div className="p-3 rounded-2xl bg-[#960C3F]/10 text-[#960C3F] shrink-0">
                  {cat.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-heading font-bold text-[#960C3F]">
                    {cat.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#960C3F]/65 mt-0.5">
                    {cat.subtitle}
                  </p>
                </div>
              </div>

              <ul className="divide-y divide-[#960C3F]/10">
                {cat.items.map((item) => (
                  <li key={item.name} className="py-4 first:pt-1 last:pb-1">
                    {item.variants ? (
                      <div className="flex flex-col gap-2">
                        <span className="text-base font-semibold text-[#2D151E]">
                          {item.name}
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {item.variants.map((variant) => (
                            <div
                              key={variant.label}
                              className="flex items-center justify-between rounded-xl bg-[#FFFDF6] border border-[#960C3F]/10 px-3.5 py-2"
                            >
                              <span className="text-xs sm:text-sm font-medium text-[#960C3F]/80">
                                {variant.label}
                              </span>
                              <span className="text-sm sm:text-base font-bold tabular-nums text-[#960C3F]">
                                {variant.price}
                                <span className="text-xs font-medium text-[#960C3F]/65">
                                  /{variant.unit}
                                </span>
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-baseline justify-between gap-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm sm:text-base font-medium text-[#2D151E] leading-snug">
                            {item.name}
                          </span>
                          {item.badge && (
                            <span className="inline-flex items-center rounded-full bg-[#D9A261]/20 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[#8F6229]">
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <span className="shrink-0 text-base sm:text-lg font-bold tabular-nums text-[#960C3F] whitespace-nowrap">
                          {item.price}
                          <span className="text-xs sm:text-sm font-medium text-[#960C3F]/65">
                            /{item.unit}
                          </span>
                        </span>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Organizational Info */}
      <section className="py-14 md:py-20 bg-white border-y border-[#960C3F]/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-[#960C3F]">
              Jak zamówić i odebrać?
            </h2>
            <p className="text-base text-[#960C3F]/70 mt-2">
              Najważniejsze informacje dotyczące zamówień garmażerki świątecznej
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="rounded-3xl border border-[#960C3F]/10 bg-[#FFFDF6] p-8 text-center flex flex-col items-center">
              <div className="w-12 h-12 rounded-2xl bg-[#960C3F]/10 text-[#960C3F] flex items-center justify-center mx-auto mb-4">
                <CalendarCheck className="w-6 h-6 text-[#D9A261]" />
              </div>
              <h3 className="font-heading font-bold text-xl text-[#960C3F] mb-3">
                Zamówienia do 14.12
              </h3>
              <p className="text-sm text-[#960C3F]/75 leading-relaxed">
                Zamówienia przyjmujemy do 14 grudnia mailowo (
                <a
                  href={mailtoHref}
                  className="font-semibold text-[#960C3F] underline"
                >
                  kontakt@bistropoleczka.pl
                </a>
                ), telefonicznie pod numerem{" "}
                <a
                  href="tel:+48718808708"
                  className="font-semibold text-[#960C3F] underline"
                >
                  71 880 87 08
                </a>{" "}
                oraz bezpośrednio w lokalu.
              </p>
            </div>

            <div className="rounded-3xl border border-[#960C3F]/10 bg-[#FFFDF6] p-8 text-center flex flex-col items-center">
              <div className="w-12 h-12 rounded-2xl bg-[#960C3F]/10 text-[#960C3F] flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-6 h-6 text-[#D9A261]" />
              </div>
              <h3 className="font-heading font-bold text-xl text-[#960C3F] mb-3">
                Odbiór 23.12 do 18:00
              </h3>
              <p className="text-sm text-[#960C3F]/75 leading-relaxed">
                Odbiór osobisty zamówionych potraw odbywa się 23 grudnia do godziny 18:00 w Bistro Poleczka przy ul. Stefana Jaracza 77B we Wrocławiu.
              </p>
            </div>

            <div className="rounded-3xl border border-[#960C3F]/10 bg-[#FFFDF6] p-8 text-center flex flex-col items-center justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#960C3F]/10 text-[#960C3F] flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-6 h-6 text-[#D9A261]" />
                </div>
                <h3 className="font-heading font-bold text-xl text-[#960C3F] mb-3">
                  Wigilia firmowa w lokalu
                </h3>
                <p className="text-sm text-[#960C3F]/75 leading-relaxed mb-4">
                  Planujesz spotkanie wigilijne dla firmy lub bliskich w naszej sali? Sprawdź przygotowane pakiety z pełną obsługą.
                </p>
              </div>
              <Link
                href="/oferta-wigilijna"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#960C3F] underline underline-offset-4 hover:text-[#CA5254] transition-colors"
              >
                Zobacz ofertę wigilijną 2026 &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Section */}
      <section className="py-16 md:py-24 mx-auto max-w-7xl px-6 lg:px-8 text-center">
        <div className="rounded-3xl bg-gradient-to-br from-[#960C3F] to-[#740930] p-8 sm:p-14 md:p-16 text-[#FFFDF6] shadow-2xl shadow-[#960C3F]/30 relative overflow-hidden max-w-5xl mx-auto">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#D9A261] mb-2">
            Zamów do 14.12 · Odbiór 23.12 do godziny 18:00
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold mb-4">
            Zamów garmażerkę świąteczną
          </h2>
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#FFFDF6]/85 mb-10 leading-relaxed">
            Wyślij nam listę wybranych potraw mailowo lub zadzwoń — potwierdzimy Twoje zamówienie i przygotujemy wszystko na 23 grudnia.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={mailtoHref}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#D9A261] px-8 py-4 text-base font-bold text-[#2D151E] shadow-lg shadow-[#D9A261]/20 hover:bg-[#e6b377] transition-all whitespace-nowrap"
            >
              <Mail className="w-5 h-5" />
              Napisz maila: kontakt@bistropoleczka.pl
            </a>

            <a
              href="tel:+48718808708"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-white/40 px-8 py-4 text-base font-semibold text-white hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 min-w-[190px]"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span>71 880 87 08</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
