import Navbar from "@/components/sections/Navbar";
import HeroClient from "@/components/sections/HeroClient";
import FeaturedDishes from "@/components/sections/FeaturedDishes";
import MenuSectionClient from "@/components/sections/MenuSectionClient";
import AboutClient from "@/components/sections/AboutClient";
import ReviewsSection from "@/components/sections/ReviewsSection";
import WinterMenuTeaser from "@/components/sections/WinterMenuTeaser";
import SeasonalOffersSection from "@/components/sections/SeasonalOffersSection";
import ReservationCtaSection from "@/components/sections/ReservationCtaSection";
import ContactClient from "@/components/sections/ContactClient";
import FooterClient from "@/components/sections/FooterClient";
import { OpeningHoursSync } from "@/components/ReservationModalContext";
import {
  getAboutData,
  getContactData,
  getHeroData,
  getMenuData,
  getSiteSettingsData,
} from "@/lib/sanity-data";
import { getGoogleReviews } from "@/lib/google-reviews";

export const revalidate = 60;

export default async function Home() {
  const [heroData, menuData, aboutData, contactData, siteSettingsData] =
    await Promise.all([
      getHeroData(),
      getMenuData(),
      getAboutData(),
      getContactData(),
      getSiteSettingsData(),
    ]);

  const googleReviews = await getGoogleReviews({
    fallbackMapsUrl: contactData?.googleMapsUrl,
    sanityFallback: siteSettingsData,
  });

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-ink)] flex flex-col">
      <OpeningHoursSync
        openingHours={contactData?.openingHours}
        phone={contactData?.phone}
        phoneClean={contactData?.phoneClean}
      />
      <Navbar />
      <main className="flex-1">
        <HeroClient
          initialData={heroData}
          openingHours={contactData?.openingHours}
          googleMapsUrl={contactData?.googleMapsUrl}
          menuData={menuData}
          googleReviews={googleReviews}
        />
        <WinterMenuTeaser />
        <SeasonalOffersSection />
        <FeaturedDishes menuData={menuData} />
        <MenuSectionClient initialData={menuData} />
        <AboutClient initialData={aboutData} />
        <ReviewsSection data={googleReviews} />
        <ReservationCtaSection contactData={contactData} />
        <ContactClient
          initialData={contactData}
          socialLinks={siteSettingsData}
        />
      </main>
      <FooterClient initialData={siteSettingsData} contactData={contactData} />
    </div>
  );
}
