"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck, X } from "lucide-react";
import { useReservationModal } from "@/components/ReservationModalContext";

const STORAGE_KEY = "poleczka_garmazerka_2026_banner_dismissed";

const SUPPRESSED_EXACT_PATHS = ["/garmazerka-swiateczna", "/garmazerka"];
const SUPPRESSED_PREFIXES = ["/panel", "/admin", "/studio", "/coming-soon"];

function isPathSuppressed(pathname: string | null): boolean {
  if (!pathname) return false;
  if (SUPPRESSED_EXACT_PATHS.includes(pathname)) return true;
  return SUPPRESSED_PREFIXES.some((prefix) => pathname.startsWith(prefix));
}

export function ChristmasCateringBanner() {
  const pathname = usePathname();
  const { isOpen: isReservationOpen } = useReservationModal();
  const [isVisible, setIsVisible] = useState(false);

  const dismiss = useCallback(() => {
    try {
      localStorage.setItem(STORAGE_KEY, "true");
    } catch {
      // Ignore storage errors
    }
    setIsVisible(false);
  }, []);

  useEffect(() => {
    if (isPathSuppressed(pathname) || isReservationOpen) {
      return;
    }

    let dismissed = false;
    try {
      dismissed = localStorage.getItem(STORAGE_KEY) === "true";
    } catch {
      dismissed = false;
    }

    if (dismissed) return;

    const timer = window.setTimeout(() => {
      setIsVisible(true);
    }, 800);

    return () => window.clearTimeout(timer);
  }, [pathname, isReservationOpen]);

  const shouldRender =
    isVisible && !isPathSuppressed(pathname) && !isReservationOpen;

  useEffect(() => {
    if (!shouldRender) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        dismiss();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [shouldRender, dismiss]);

  if (!shouldRender) return null;

  return (
    <div
      className="fixed inset-0 z-[56] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="garmazerka-banner-title"
    >
      {/* Backdrop */}
      <div
        onClick={dismiss}
        className="fixed inset-0 bg-[#1F191A]/45 backdrop-blur-[2px]"
        aria-hidden="true"
      />

      {/* Editorial Popup Panel */}
      <div className="relative z-10 w-full max-w-[480px] overflow-hidden rounded-[4px] border border-[var(--border-hairline)] bg-[#FFFFFF] max-h-[90vh] overflow-y-auto">
        <div className="relative bg-[var(--bg-dark)] px-6 py-5 text-[var(--text-on-dark)]">
          <button
            type="button"
            onClick={dismiss}
            aria-label="Zamknij baner"
            className="absolute right-4 top-4 rounded-[4px] p-1.5 text-[var(--text-on-dark-muted)] transition-colors hover:bg-white/10 hover:text-[#FFFCF5] cursor-pointer"
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>

          <p className="mb-1.5 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-on-dark-muted)]">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[var(--brand-accent)]"
            />
            Oferta Świąteczna 2026
          </p>
          <h2
            id="garmazerka-banner-title"
            className="font-heading text-2xl font-medium leading-[1.15] tracking-[-0.02em] text-[#FFFCF5] pr-8"
          >
            Garmażerka Wigilijna na wynos
          </h2>
        </div>

        <div className="p-6 space-y-5">
          <div className="flex items-center gap-2.5 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-xs font-medium tabular-nums text-[var(--text-ink)]">
            <CalendarCheck
              className="h-4 w-4 shrink-0 text-[var(--brand-primary)]"
              strokeWidth={1.5}
            />
            <span>Zamów do 14.12 · Odbiór 23.12 do godz. 18:00</span>
          </div>

          <p className="text-sm leading-relaxed text-[var(--text-muted)]">
            Domowy barszcz czerwony, gołąbki, krokiety, pieczone mięsa, pasztet,
            sałatki oraz śledzie (także w wersji wege) przygotowane w kuchni
            Bistro Poleczka — odbierz gotowe na święta.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 border-t border-[var(--border-hairline)] pt-4">
            <Link
              href="/garmazerka-swiateczna"
              onClick={dismiss}
              className="flex-1 inline-flex items-center justify-center rounded-[4px] bg-[var(--brand-primary)] px-5 py-2.5 text-sm font-medium text-[#FFFCF5] transition-colors hover:bg-[var(--brand-primary-hover)] text-center whitespace-nowrap"
            >
              Zobacz pełną ofertę &rarr;
            </Link>

            <button
              type="button"
              onClick={dismiss}
              className="inline-flex items-center justify-center rounded-[4px] border border-[var(--border-strong)] px-4 py-2.5 text-sm font-medium text-[var(--text-ink)] transition-colors hover:border-[var(--text-ink)] cursor-pointer whitespace-nowrap"
            >
              Nie teraz
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
