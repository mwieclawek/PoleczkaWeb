import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import GarmazerkaSwiatecznaClient from "@/components/sections/GarmazerkaSwiatecznaClient";

export const metadata: Metadata = {
  title:
    "Garmażerka Świąteczna 2026 Wrocław — Oferta Świąteczna na wynos | Bistro Poleczka",
  description:
    "Zamów domową garmażerkę świąteczną z Bistro Poleczka we Wrocławiu (ul. Jaracza 77B). Barszcz, gołąbki, krokiety, mięsa pieczone, pasztet, sałatki i śledzie. Zamów do 14.12, odbierz 23.12 do 18:00.",
  alternates: {
    canonical: "https://bistropoleczka.pl/garmazerka-swiateczna",
  },
  openGraph: {
    title:
      "Garmażerka Świąteczna 2026 Wrocław — Oferta Świąteczna na wynos | Bistro Poleczka",
    description:
      "Domowe potrawy wigilijne i świąteczne na wynos we Wrocławiu (ul. Jaracza 77B). Zamów do 14.12, odbierz 23.12 do godziny 18:00.",
    url: "https://bistropoleczka.pl/garmazerka-swiateczna",
    siteName: "Bistro Poleczka",
    locale: "pl_PL",
    type: "website",
  },
};

export default function GarmazerkaSwiatecznaPage() {
  return (
    <div className="min-h-screen bg-[#FFFDF6] flex flex-col">
      <Navbar />
      <main className="flex-1">
        <GarmazerkaSwiatecznaClient />
      </main>
      <Footer />
    </div>
  );
}
