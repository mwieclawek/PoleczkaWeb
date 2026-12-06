import React from "react";
import { getContactData, getSiteSettingsData } from "@/lib/sanity-data";
import FooterClient from "./FooterClient";

export default async function Footer() {
  const [initialData, contactData] = await Promise.all([
    getSiteSettingsData(),
    getContactData(),
  ]);

  return <FooterClient initialData={initialData} contactData={contactData} />;
}
