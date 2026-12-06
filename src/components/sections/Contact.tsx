import React from "react";
import { getContactData, getSiteSettingsData } from "@/lib/sanity-data";
import ContactClient from "./ContactClient";

export default async function Contact() {
  const [contactData, settingsData] = await Promise.all([
    getContactData(),
    getSiteSettingsData(),
  ]);

  return (
    <ContactClient
      initialData={contactData}
      socialLinks={settingsData}
    />
  );
}
