"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import { useReservationModal } from "@/components/ReservationModalContext";

const desktopLinks = [
  { label: "Menu", href: "/#menu" },
  { label: "O nas", href: "/#about" },
  // Ukryte poza sezonem świątecznym - gotowe na kolejny rok:
  // { label: "Wigilia", href: "/oferta-wigilijna" },
  { label: "Oferta okolicznościowa", href: "/oferta-okolicznosciowa" },
  { label: "Zamów online", href: "/zamow-online" },
  { label: "Kontakt", href: "/#contact" },
];

const mobileLinks = [
  { label: "Menu", href: "/#menu" },
  { label: "O nas", href: "/#about" },
  // Ukryte poza sezonem świątecznym - gotowe na kolejny rok:
  // { label: "Oferta wigilijna 2026", href: "/oferta-wigilijna" },
  { label: "Oferta okolicznościowa 2026/2027", href: "/oferta-okolicznosciowa" },
  { label: "Zamów online", href: "/zamow-online" },
  { label: "Kontakt", href: "/#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { openModal, venuePhone, venuePhoneClean } = useReservationModal();
  const compactPhone = venuePhone.replace(/^\+48\s*/, "");

  return (
    <header className="sticky top-0 z-50 h-[72px] w-full bg-[#FFFCF5]/95 backdrop-blur-sm border-b border-[var(--border-hairline)]">
      <nav
        aria-label="Nawigacja główna"
        className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-4 px-5 md:px-8"
      >
        {/* Left: Emblem + Editorial Wordmark */}
        <Link
          href="/"
          className="group flex items-center gap-2 sm:gap-2.5 shrink-0 focus-visible:outline-none"
        >
          <img
            src="/icon.png"
            alt="Bistro Poleczka"
            width={34}
            height={34}
            className="h-7 w-7 sm:h-8 sm:w-8 object-contain"
          />
          <span className="font-brand text-[14px] sm:text-[16px] font-normal uppercase tracking-[0.11em] sm:tracking-[0.14em] text-[var(--text-ink)] whitespace-nowrap">
            Bistro Poleczka
          </span>
        </Link>

        {/* Right: Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-4 xl:gap-5">
          <ul className="flex items-center gap-4 xl:gap-5">
            {desktopLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="whitespace-nowrap text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--text-ink)]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <span
            aria-hidden="true"
            className="hidden xl:block h-4 w-px bg-[var(--border-hairline)]"
          />

          <a
            href={`tel:${venuePhoneClean}`}
            className="whitespace-nowrap text-sm tabular-nums text-[var(--text-muted)] transition-colors hover:text-[var(--text-ink)]"
          >
            {compactPhone}
          </a>

          <button
            type="button"
            onClick={() => openModal("navbar_desktop")}
            className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-[4px] bg-[var(--brand-primary)] px-4 py-2 text-sm font-medium text-[#FFFCF5] transition-colors hover:bg-[var(--brand-primary-hover)] cursor-pointer"
          >
            Zarezerwuj stolik
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-1.5 lg:hidden shrink-0">
          <button
            type="button"
            onClick={() => openModal("navbar_mobile")}
            className="inline-flex items-center justify-center whitespace-nowrap rounded-[4px] bg-[var(--brand-primary)] px-3 py-1.5 text-xs font-medium text-[#FFFCF5] transition-colors hover:bg-[var(--brand-primary-hover)] cursor-pointer"
          >
            Rezerwacja
          </button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <button
                  type="button"
                  aria-label="Otwórz menu"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-[var(--border-hairline)] text-[var(--text-ink)] transition-colors hover:bg-[var(--bg-surface)] cursor-pointer"
                />
              }
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
              <span className="sr-only">Otwórz menu</span>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[300px] border-l border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-6 shadow-none flex flex-col"
            >
              <SheetTitle className="font-brand text-lg font-normal tracking-[0.12em] uppercase text-[var(--text-ink)] border-b border-[var(--border-hairline)] pb-4 pr-8">
                Bistro Poleczka
              </SheetTitle>

              <ul className="mt-2 flex flex-col divide-y divide-[var(--border-hairline)]">
                {mobileLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="block py-3.5 text-base text-[var(--text-ink)] transition-colors hover:text-[var(--brand-primary)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-6 border-t border-[var(--border-hairline)] space-y-4">
                <div>
                  <span className="block text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    Telefon do lokalu
                  </span>
                  <a
                    href={`tel:${venuePhoneClean}`}
                    className="mt-1 inline-block text-base font-medium tabular-nums text-[var(--text-ink)] underline underline-offset-4 decoration-[var(--border-strong)]"
                  >
                    {venuePhone}
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    openModal("navbar_drawer");
                  }}
                  className="inline-flex w-full items-center justify-center rounded-[4px] bg-[var(--brand-primary)] px-4 py-3 text-sm font-medium text-[#FFFCF5] transition-colors hover:bg-[var(--brand-primary-hover)] cursor-pointer"
                >
                  Zarezerwuj stolik
                </button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
