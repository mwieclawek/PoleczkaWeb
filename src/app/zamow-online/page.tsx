import type { Metadata } from "next";
import ZamowOnlineClient from "./ZamowOnlineClient";
import { OpeningHoursSync } from "@/components/ReservationModalContext";
import { getContactData } from "@/lib/sanity-data";

export const revalidate = 60;

export const metadata: Metadata = {
  title:
    "Zamów online na wynos | Bistro Poleczka - Wrocław",
  description:
    "Zamów domowe dania kuchni polskiej online na wynos z odbiorem osobistym w Bistro Poleczka we Wrocławiu (ul. Jaracza 77B, Ołbin / Śródmieście).",
  alternates: {
    canonical: "https://bistropoleczka.pl/zamow-online",
  },
  openGraph: {
    title:
      "Zamów online na wynos | Bistro Poleczka - Wrocław",
    description:
      "Autorska kuchnia polska na wynos z odbiorem osobistym we Wrocławiu (Śródmieście / Ołbin, ul. Stefana Jaracza 77B).",
    url: "https://bistropoleczka.pl/zamow-online",
    siteName: "Bistro Poleczka",
    locale: "pl_PL",
    type: "website",
  },
};

export default async function ZamowOnlinePage() {
  const contactData = await getContactData();

  return (
    <>
      <OpeningHoursSync
        openingHours={contactData?.openingHours}
        phone={contactData?.phone}
        phoneClean={contactData?.phoneClean}
      />
      <ZamowOnlineClient />
    </>
  );
}
