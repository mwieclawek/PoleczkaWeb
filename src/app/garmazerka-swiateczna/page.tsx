import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import GarmazerkaSwiatecznaClient from "@/components/sections/GarmazerkaSwiatecznaClient";
import { OpeningHoursSync } from "@/components/ReservationModalContext";
import { getContactData } from "@/lib/sanity-data";

export const revalidate = 60;

export const metadata: Metadata = {
  title:
    "Garmażerka Wigilijna 2026 Wrocław - Oferta na wynos | Bistro Poleczka",
  description:
    "Zamów domową garmażerkę wigilijną z Bistro Poleczka we Wrocławiu (ul. Jaracza 77B). Barszcz, gołąbki, krokiety, mięsa pieczone, pasztet, sałatki i śledzie. Zamów do 17.12, odbierz 23.12 do 18:00.",
  alternates: {
    canonical: "https://bistropoleczka.pl/garmazerka-swiateczna",
  },
  openGraph: {
    title:
      "Garmażerka Wigilijna 2026 Wrocław - Oferta na wynos | Bistro Poleczka",
    description:
      "Domowa garmażerka wigilijna i potrawy świąteczne na wynos we Wrocławiu (ul. Jaracza 77B). Zamów do 17.12, odbierz 23.12 do godziny 18:00.",
    url: "https://bistropoleczka.pl/garmazerka-swiateczna",
    siteName: "Bistro Poleczka",
    locale: "pl_PL",
    type: "website",
  },
};

export default async function GarmazerkaSwiatecznaPage() {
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
        <GarmazerkaSwiatecznaClient />
      </main>
      <Footer />
    </div>
  );
}
