"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck, Sparkles, X } from "lucide-react";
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
      // Ignore storage errors (e.g. private browsing / blocked storage)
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

  return (
    <AnimatePresence>
      {shouldRender && (
        <>
          {/* Backdrop */}
          <motion.div
            key="garmazerka-banner-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={dismiss}
            className="fixed inset-0 z-[55] bg-black/45 backdrop-blur-xs"
          />

          {/* Centered Popup Card */}
          <motion.div
            key="garmazerka-banner-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="garmazerka-banner-title"
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="fixed inset-x-4 top-1/2 z-[56] -translate-y-1/2 mx-auto max-w-lg"
          >
            <div className="bg-[#FFFDF6] rounded-3xl shadow-2xl shadow-[#960C3F]/20 border border-[#960C3F]/20 overflow-hidden max-h-[90vh] overflow-y-auto">
              {/* Burgundy Header Band */}
              <div className="relative bg-gradient-to-r from-[#960C3F] to-[#740930] px-6 py-5 sm:px-8 sm:py-6 text-[#FFFDF6]">
                <button
                  type="button"
                  onClick={dismiss}
                  aria-label="Zamknij baner"
                  className="absolute right-4 top-4 p-2 rounded-full text-[#FFFDF6]/75 hover:text-[#FFFDF6] hover:bg-white/15 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#D9A261] mb-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Oferta Świąteczna 2026</span>
                </div>
                <h2
                  id="garmazerka-banner-title"
                  className="font-heading text-2xl sm:text-3xl font-bold leading-tight pr-8"
                >
                  Garmażerka Świąteczna na wynos
                </h2>
              </div>

              {/* Cream Body */}
              <div className="p-6 sm:p-8 space-y-5">
                <div className="flex items-center gap-2.5 rounded-2xl bg-[#960C3F]/8 border border-[#960C3F]/15 px-4 py-3 text-sm font-bold text-[#960C3F]">
                  <CalendarCheck className="w-4 h-4 text-[#CA5254] shrink-0" />
                  <span>Zamów do 14.12 · Odbiór 23.12 do godz. 18:00</span>
                </div>

                <p className="text-sm sm:text-base text-[#2D151E]/85 leading-relaxed">
                  Domowy barszcz czerwony, gołąbki, krokiety, pieczone mięsa, pasztet, sałatki oraz śledzie (także w wersji wege) przygotowane w kuchni Bistro Poleczka — odbierz gotowe na święta!
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                  <Link
                    href="/garmazerka-swiateczna"
                    onClick={dismiss}
                    className="flex-1 inline-flex items-center justify-center rounded-full bg-[#960C3F] px-6 py-3.5 text-sm sm:text-base font-semibold text-[#FFFDF6] shadow-md shadow-[#960C3F]/20 hover:bg-[#CA5254] transition-all text-center whitespace-nowrap"
                  >
                    Zobacz pełną ofertę &rarr;
                  </Link>

                  <button
                    type="button"
                    onClick={dismiss}
                    className="inline-flex items-center justify-center rounded-full border border-[#960C3F]/25 px-5 py-3.5 text-sm font-semibold text-[#960C3F] hover:bg-[#960C3F]/5 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Nie teraz
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
