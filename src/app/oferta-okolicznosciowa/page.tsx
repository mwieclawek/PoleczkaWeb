import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import OfertaOkolicznosciowaClient from "@/components/sections/OfertaOkolicznosciowaClient";
import { OpeningHoursSync } from "@/components/ReservationModalContext";
import { getContactData } from "@/lib/sanity-data";

export const revalidate = 60;

export const metadata: Metadata = {
  title:
    "Oferta Okolicznościowa 2026/2027 Wrocław - Przyjęcia, Chrzciny, Komunie | Bistro Poleczka",
  description:
    "Zorganizuj przyjęcie okolicznościowe we Wrocławiu (ul. Jaracza 77B, Śródmieście / Ołbin). Trzy pakiety menu: Opcja A (170 zł), Opcja B (190 zł) i Opcja C (210 zł/os.) z domową kuchnią polską.",
  alternates: {
    canonical: "https://bistropoleczka.pl/oferta-okolicznosciowa",
  },
  openGraph: {
    title:
      "Oferta Okolicznościowa 2026/2027 Wrocław - Przyjęcia, Chrzciny, Komunie | Bistro Poleczka",
    description:
      "Przyjęcia rodzinne i firmowe w Bistro Poleczka we Wrocławiu (ul. Jaracza 77B). Pakiety 170 zł, 190 zł i 210 zł/os. Sprawdź pełne menu okolicznościowe.",
    url: "https://bistropoleczka.pl/oferta-okolicznosciowa",
    siteName: "Bistro Poleczka",
    locale: "pl_PL",
    type: "website",
  },
};

export default async function OfertaOkolicznosciowaPage() {
  const contactData = await getContactData();

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-ink)] flex flex-col">
      <OpeningHoursSync
        openingHours={contactData?.openingHours}
        phone={contactData?.phone}
        phoneClean={contactData?.phoneClean}
      />
      <Navbar />
      <main className="flex-1">
        <OfertaOkolicznosciowaClient />
      </main>
      <Footer />
    </div>
  );
}
