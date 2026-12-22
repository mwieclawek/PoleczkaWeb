"use client";

import React from "react";
import Link from "next/link";
import { CookieSettingsButton } from "@/components/CookieBanner";
import type { ContactData } from "./ContactClient";

export interface SanityVerifiedReview {
  authorName?: string;
  rating?: number;
  text?: string;
  relativeTime?: string;
}

export interface SiteSettingsData {
  footerDescription?: string;
  contactEmail?: string;
  instagramUrl?: string;
  facebookUrl?: string;
  copyrightText?: string;
  googleRating?: number;
  googleReviewCount?: number;
  verifiedReviews?: SanityVerifiedReview[];
}

export const defaultSiteSettings: Required<
  Pick<
    SiteSettingsData,
    | "footerDescription"
    | "contactEmail"
    | "instagramUrl"
    | "facebookUrl"
    | "copyrightText"
  >
> = {
  footerDescription: "Bistro Poleczka kuchnia polska",
  contactEmail: "kontakt@bistropoleczka.pl",
  instagramUrl: "https://instagram.com/bistro.poleczka",
  facebookUrl: "https://www.facebook.com/profile.php?id=61591397017136",
  copyrightText: "Bistro Poleczka. Wszystkie prawa zastrzeżone.",
};

const footerLinks = [
  { label: "Menu", href: "/#menu" },
  { label: "O nas", href: "/#about" },
  // Ukryte poza sezonem świątecznym - gotowe na kolejny rok:
  // { label: "Oferta wigilijna", href: "/oferta-wigilijna" },
  { label: "Oferta okolicznościowa", href: "/oferta-okolicznosciowa" },
  { label: "Zamów online", href: "/zamow-online" },
  { label: "Kontakt", href: "/#contact" },
  { label: "Polityka prywatności", href: "/polityka-prywatnosci" },
];

export default function FooterClient({
  initialData,
  contactData,
}: {
  initialData: SiteSettingsData | null;
  contactData?: ContactData | null;
}) {
  const copyrightText =
    initialData?.copyrightText?.trim() || defaultSiteSettings.copyrightText;
  const addressLine = contactData?.addressLabel?.trim()
    ? contactData.addressLabel.trim().replace(/\s*\n\s*/g, ", ")
    : "ul. Stefana Jaracza 77B, 50-305 Wrocław";

  return (
    <footer className="bg-[var(--bg-canvas)] border-t border-[var(--border-hairline)] py-6">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-5 md:flex-row md:items-center md:px-8 text-xs text-[var(--text-muted)]">
        <p className="tabular-nums">
          &copy; {new Date().getFullYear()} {copyrightText} · {addressLine}
        </p>

        <nav aria-label="Nawigacja w stopce">
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="transition-colors hover:text-[var(--text-ink)]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <CookieSettingsButton className="transition-colors hover:text-[var(--text-ink)] cursor-pointer" />
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
