import React from "react";
import { getSiteSettingsData } from "@/lib/sanity-data";
import FooterClient from "./FooterClient";

export default async function Footer() {
  const initialData = await getSiteSettingsData();

  return <FooterClient initialData={initialData} />;
}
