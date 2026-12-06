import { client } from "@/sanity/client";
import type { HeroData } from "@/components/sections/HeroClient";
import type { AboutData } from "@/components/sections/AboutClient";
import type { MenuSectionData } from "@/components/sections/MenuSectionClient";
import type { ContactData } from "@/components/sections/ContactClient";
import type { SiteSettingsData } from "@/components/sections/FooterClient";

export async function getHeroData(): Promise<HeroData | null> {
  return client
    .fetch<HeroData | null>(
      `*[_type == "hero"][0]{
        tagline,
        titleLine1,
        titleLine2,
        titleLine3,
        editorialHeadline,
        subtitle,
        ctaPrimaryText,
        ctaPrimaryHref,
        ctaSecondaryText,
        ctaSecondaryHref,
        "heroImageUrl": heroImage.asset->url,
        heroImageCaption,
        heroImagePrice
      }`,
      {},
      { next: { revalidate: 60 } }
    )
    .catch(() => null);
}

export async function getAboutData(): Promise<AboutData | null> {
  return client
    .fetch<AboutData | null>(
      `*[_type == "about"][0]{
        subtitle,
        heading,
        history,
        principles,
        "interiorImageUrl": interiorImage.asset->url,
        interiorCaption
      }`,
      {},
      { next: { revalidate: 60 } }
    )
    .catch(() => null);
}

export async function getMenuData(): Promise<MenuSectionData | null> {
  return client
    .fetch<MenuSectionData | null>(
      `*[_type == "menuSection"][0]{
        seasonTag,
        title,
        description,
        footerNote,
        categories[]{
          key,
          label,
          items[]{
            name,
            description,
            price,
            highlighted,
            "imageUrl": image.asset->url
          }
        }
      }`,
      {},
      { next: { revalidate: 60 } }
    )
    .catch(() => null);
}

export async function getContactData(): Promise<ContactData | null> {
  return client
    .fetch<ContactData | null>(
      `*[_type == "contact"][0]{
        tagline,
        title,
        subtitle,
        addressLabel,
        googleMapsUrl,
        phone,
        phoneClean,
        email,
        openingHours[]{
          days,
          hours
        },
        footerNote
      }`,
      {},
      { next: { revalidate: 60 } }
    )
    .catch(() => null);
}

export async function getSiteSettingsData(): Promise<SiteSettingsData | null> {
  return client
    .fetch<SiteSettingsData | null>(
      `*[_type == "siteSettings"][0]{
        footerDescription,
        contactEmail,
        instagramUrl,
        facebookUrl,
        copyrightText,
        googleRating,
        googleReviewCount,
        verifiedReviews[]{
          authorName,
          rating,
          text,
          relativeTime
        }
      }`,
      {},
      { next: { revalidate: 60 } }
    )
    .catch(() => null);
}
