import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import OfertaWigilijnaClient from "@/components/sections/OfertaWigilijnaClient";
import { OpeningHoursSync } from "@/components/ReservationModalContext";
import { getContactData } from "@/lib/sanity-data";

export const revalidate = 60;

export const metadata: Metadata = {
  title:
    "Wigilie firmowe i spotkania świąteczne Wrocław - Oferta Wigilijna 2026 | Bistro Poleczka",
  description:
    "Zorganizuj spotkanie wigilijne lub wigilię firmową we Wrocławiu (Śródmieście / Ołbin, ul. Jaracza 77B). Dwa pakiety menu (160 zł i 200 zł/os.), tradycyjne potrawy i możliwość wynajmu na wyłączność.",
  // Ukryte z indeksowania poza sezonem świątecznym - usuń przed kolejnym rokiem:
  robots: {
    index: false,
    follow: false,
  },
  alternates: {
    canonical: "https://bistropoleczka.pl/oferta-wigilijna",
  },
  openGraph: {
    title:
      "Wigilie firmowe i spotkania świąteczne Wrocław - Oferta Wigilijna 2026 | Bistro Poleczka",
    description:
      "Spotkania wigilijne dla firm i rodzin we Wrocławiu (ul. Jaracza 77B, Ołbin / Śródmieście). Pakiety 160 zł i 200 zł/os. Sprawdź pełne menu świąteczne.",
    url: "https://bistropoleczka.pl/oferta-wigilijna",
    siteName: "Bistro Poleczka",
    locale: "pl_PL",
    type: "website",
  },
};

export default async function OfertaWigilijnaPage() {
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
        <OfertaWigilijnaClient />
      </main>
      <Footer />
    </div>
  );
}
