import React from "react";
import {
  getContactData,
  getHeroData,
  getMenuData,
  getSiteSettingsData,
} from "@/lib/sanity-data";
import { getGoogleReviews } from "@/lib/google-reviews";
import HeroClient from "./HeroClient";

export default async function Hero() {
  const [heroData, contactData, menuData, siteSettingsData] = await Promise.all(
    [getHeroData(), getContactData(), getMenuData(), getSiteSettingsData()]
  );

  const googleReviews = await getGoogleReviews({
    fallbackMapsUrl: contactData?.googleMapsUrl,
    sanityFallback: siteSettingsData,
  });

  return (
    <HeroClient
      initialData={heroData}
      openingHours={contactData?.openingHours}
      googleMapsUrl={contactData?.googleMapsUrl}
      menuData={menuData}
      googleReviews={googleReviews}
    />
  );
}
