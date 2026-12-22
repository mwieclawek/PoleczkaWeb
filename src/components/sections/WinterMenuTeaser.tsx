import React from "react";
import Link from "next/link";
import { Snowflake } from "lucide-react";

export default function WinterMenuTeaser() {
  return (
    <section
      aria-label="Zapowiedź zimowego menu"
      className="w-full bg-[var(--bg-dark)] text-[var(--text-on-dark)] border-b border-white/10"
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-8 py-8 md:py-10 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-4 max-w-2xl">
          <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border border-white/15 bg-white/5 text-[var(--brand-accent)]">
            <Snowflake className="h-5 w-5" strokeWidth={1.5} />
          </div>

          <div>
            <p className="mb-1.5 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-on-dark-muted)]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[var(--brand-accent)]"
              />
              Zapowiedź · Nowy Rok
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-medium leading-[1.1] tracking-[-0.02em] text-[#FFFCF5]">
              W górach już spadło.
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-on-dark-muted)]">
              W nowym roku w Bistro Poleczka pojawi się już nowe, zimowe menu -
              rozgrzewające dania i sezonowe nowości z naszej kuchni.
            </p>
          </div>
        </div>

        <Link
          href="#menu"
          className="shrink-0 self-start md:self-center inline-flex items-center gap-1.5 rounded-[4px] border border-white/25 px-4 py-2 text-sm font-medium text-[#FFFCF5] transition-colors hover:border-white whitespace-nowrap"
        >
          Obecna karta dań &darr;
        </Link>
      </div>
    </section>
  );
}
