"use client";

import React from "react";
import Link from "next/link";

export default function OrderOnlineSection() {
  return (
    <section
      id="zamow-online"
      className="py-20 md:py-28 bg-[#FFFDF6] border-t border-[#960C3F]/10 relative overflow-hidden"
    >
      {/* Decorative background */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.025] bg-[radial-gradient(circle_at_60%_50%,#960C3F,transparent_70%)]" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        {/* Label */}
        <span className="inline-block text-xs font-bold tracking-widest text-[var(--text-muted)] uppercase mb-4">
          Zamówienia na wynos &amp; Odbiór osobisty
        </span>

        {/* Heading */}
        <h2 className="text-3xl md:text-5xl font-heading font-medium text-[var(--text-ink)] mb-6">
          Zamów online na wynos
        </h2>

        {/* Description */}
        <p className="text-[var(--text-muted)] max-w-xl mx-auto text-base md:text-lg mb-12 leading-relaxed">
          Skosztuj naszych potraw w zaciszu własnego domu. Wybierz dania
          i zamów online z odbiorem osobistym w bistro.
        </p>

        {/* Link to /zamow-online subpage */}
        <Link
          href="/zamow-online"
          className="inline-flex items-center gap-3 bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-[#FFFCF5] font-medium text-base px-8 py-3.5 rounded-[4px] transition-colors"
        >
          {/* Cart icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.8}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm-8 2a2 2 0 1 1-4 0 2 2 0 0 1 4 0z"
            />
          </svg>
          Zamów online
        </Link>

        {/* Supporting info */}
        <p className="mt-6 text-xs text-[var(--text-muted)] tracking-wide">
          Wygodne zamówienie online · Bezpieczna płatność · Odbiór w bistro
        </p>
      </div>
    </section>
  );
}
