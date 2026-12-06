"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const SUPPRESSED_PREFIXES = ["/studio", "/admin", "/panel"];
const OPEN_COOKIE_SETTINGS_EVENT = "open_cookie_settings";

export function CookieSettingsButton({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={() => {
        if (typeof window !== "undefined") {
          window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS_EVENT));
        }
      }}
      className={
        className ||
        "underline underline-offset-4 decoration-[var(--border-strong)] transition-colors hover:text-[var(--text-ink)] cursor-pointer"
      }
    >
      {children || "Ustawienia cookies"}
    </button>
  );
}

function subscribeConsent(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("cookie_consent_updated", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("cookie_consent_updated", callback);
  };
}

function getBannerSnapshot(): boolean {
  try {
    return !localStorage.getItem("cookie_consent");
  } catch {
    return false;
  }
}

function getServerSnapshot(): boolean {
  return false;
}

export function CookieBanner() {
  const pathname = usePathname();
  const [forceOpen, setForceOpen] = useState(false);
  const showBanner = useSyncExternalStore(
    subscribeConsent,
    getBannerSnapshot,
    getServerSnapshot
  );

  useEffect(() => {
    const handleOpenSettings = () => {
      setForceOpen(true);
    };
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpenSettings);
    return () => {
      window.removeEventListener(
        OPEN_COOKIE_SETTINGS_EVENT,
        handleOpenSettings
      );
    };
  }, []);

  const isSuppressed =
    Boolean(pathname) &&
    SUPPRESSED_PREFIXES.some((prefix) => pathname!.startsWith(prefix));

  const handleConsent = (status: "granted" | "denied") => {
    localStorage.setItem("cookie_consent", status);
    setForceOpen(false);

    // Update Google Consent Mode v2
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("consent", "update", {
        analytics_storage: status,
        ad_storage: status,
        ad_user_data: status,
        ad_personalization: status,
      });
    }

    // Notify CookieBanner & MicrosoftClarity of consent state change
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("cookie_consent_updated"));
    }
  };

  if ((!showBanner && !forceOpen) || isSuppressed) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-4 px-5 md:px-8">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div className="text-left font-sans">
          <p className="text-sm font-semibold text-[var(--text-ink)]">
            Dbamy o Twoją prywatność
          </p>
          <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-muted)]">
            Używamy plików cookies oraz narzędzi analitycznych do zbierania
            statystyk i ulepszania naszej strony. Możesz zaakceptować lub
            odrzucić opcjonalne pliki cookies.{" "}
            <Link
              href="/polityka-prywatnosci"
              className="font-medium text-[var(--text-ink)] underline underline-offset-4 decoration-[var(--border-strong)] hover:text-[var(--brand-primary)]"
            >
              Polityka prywatności
            </Link>
            .
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => handleConsent("denied")}
            className="rounded-[4px] border border-[var(--border-strong)] px-4 py-2 text-xs font-medium text-[var(--text-ink)] transition-colors hover:border-[var(--text-ink)] cursor-pointer"
          >
            Odrzuć
          </button>

          <button
            type="button"
            onClick={() => handleConsent("granted")}
            className="rounded-[4px] bg-[var(--brand-primary)] px-4 py-2 text-xs font-medium text-[#FFFCF5] transition-colors hover:bg-[var(--brand-primary-hover)] cursor-pointer"
          >
            Akceptuj
          </button>
        </div>
      </div>
    </div>
  );
}
