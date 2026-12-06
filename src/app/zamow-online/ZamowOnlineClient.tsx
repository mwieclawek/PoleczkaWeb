"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function ZamowOnlineClient() {
  useEffect(() => {
    // Force re-execution of the script on every mount (for SPA navigation)
    const scriptSrc = "https://store.goorder.pl/goorder.js";
    const existingScript = document.querySelector(`script[src="${scriptSrc}"]`);

    if (existingScript) {
      existingScript.remove();
    }

    const script = document.createElement("script");
    script.src = scriptSrc;
    script.async = true;
    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-ink)] flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 h-[72px] border-b border-[var(--border-hairline)] bg-[#FFFCF5]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between px-5 md:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-ink)]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            Powrót do strony
          </Link>

          <Link href="/" className="flex items-center gap-2.5">
            <img
              src="/icon.png"
              alt="Bistro Poleczka"
              width={34}
              height={34}
              className="h-8 w-8 object-contain"
            />
            <span className="font-brand text-[15px] font-normal uppercase tracking-[0.13em] text-[var(--text-ink)]">
              Bistro Poleczka
            </span>
          </Link>
        </div>
      </header>

      <main className="flex-1 flex flex-col">
        {/* Page title */}
        <div className="mx-auto w-full max-w-[1200px] px-5 pt-12 pb-8 md:px-8">
          <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
            Zamówienia na wynos · Odbiór osobisty
          </p>
          <h1 className="font-heading text-4xl md:text-5xl font-medium leading-[1.06] tracking-[-0.02em] text-[var(--text-ink)]">
            Zamów online
            <span className="sr-only">
              {" "}
              — Bistro Poleczka Wrocław (Ołbin / Śródmieście, ul. Jaracza 77B)
            </span>
          </h1>
          <p className="mt-3 max-w-lg text-sm md:text-base text-[var(--text-muted)]">
            Wybierz dania z naszego menu, zamów online i odbierz osobiście w
            bistro.
          </p>
        </div>

        {/* GoOrder embedded widget */}
        <div className="flex-1 w-full max-w-[1200px] mx-auto px-5 md:px-8 pb-14">
          <div className="min-h-[600px] overflow-hidden rounded-[4px] border border-[var(--border-hairline)] bg-white">
            <div
              className="goorder w-full"
              data-src="https://BistroPoleczka.goorder.pl/widget?grid=1"
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--border-hairline)] py-6">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8 text-xs text-[var(--text-muted)]">
          Wygodne zamówienie online · Bezpieczna płatność · Odbiór osobisty w
          bistro (ul. Stefana Jaracza 77B, Wrocław)
        </div>
      </footer>
    </div>
  );
}
