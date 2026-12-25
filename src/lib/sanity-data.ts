import { client } from "@/sanity/client";
import { getGoogleOpeningHours } from "@/lib/google-reviews";
import type { HeroData } from "@/components/sections/HeroClient";
import type { AboutData } from "@/components/sections/AboutClient";
import type { MenuSectionData } from "@/data/catalog";
import type { ContactData } from "@/components/sections/ContactClient";
import type { SiteSettingsData } from "@/components/sections/FooterClient";

export async function getHeroData(): Promise<HeroData | null> {
  return client
    .fetch<HeroData | null>(
      `*[_type == "hero"] | order(_updatedAt desc)[0]{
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
      `*[_type == "about"] | order(_updatedAt desc)[0]{
        subtitle,
        editorialHeading,
        heading,
        history,
        principles[]{
          _key,
          title,
          text
        },
        venueHighlights[]{
          _key,
          icon,
          title,
          description
        },
        "interiorImageUrl": interiorImage.asset->url,
        interiorCaption
      }`,
      {},
      { next: { revalidate: 60 } }
    )
    .catch(() => null);
}

export async function getMenuData(options?: {
  bypassCache?: boolean;
}): Promise<MenuSectionData | null> {
  const fetchOptions = options?.bypassCache
    ? { cache: "no-store" as const }
    : { next: { revalidate: 60 } };

  return client
    .fetch<MenuSectionData | null>(
      `*[_type == "menuSection"] | order(_updatedAt desc)[0]{
        _updatedAt,
        seasonTag,
        title,
        description,
        featuredTitle,
        featuredSubtitle,
        dietaryNote,
        packagingNote,
        footerNote,
        categories[]{
          _key,
          key,
          label,
          items[]{
            _key,
            name,
            description,
            price,
            highlighted,
            featuredInShowcase,
            "imageUrl": image.asset->url
          }
        }
      }`,
      {},
      fetchOptions
    )
    .catch(() => null);
}

export async function getContactData(): Promise<ContactData | null> {
  const [sanityContact, googleOpeningHours] = await Promise.all([
    client
      .fetch<ContactData | null>(
        `*[_type == "contact"] | order(_updatedAt desc)[0]{
          tagline,
          title,
          subtitle,
          addressLabel,
          locationNote,
          googleMapsUrl,
          phone,
          phoneClean,
          email,
          openingHours[]{
            _key,
            days,
            hours
          },
          footerNote
        }`,
        {},
        { next: { revalidate: 60 } }
      )
      .catch(() => null),
    getGoogleOpeningHours(),
  ]);

  if (googleOpeningHours && googleOpeningHours.length > 0) {
    return {
      ...(sanityContact ?? {}),
      openingHours: googleOpeningHours,
    };
  }

  return sanityContact;
}

export async function getSiteSettingsData(): Promise<SiteSettingsData | null> {
  return client
    .fetch<SiteSettingsData | null>(
      `*[_type == "siteSettings"] | order(_updatedAt desc)[0]{
        footerDescription,
        contactEmail,
        instagramUrl,
        facebookUrl,
        copyrightText,
        googleRating,
        googleReviewCount,
        verifiedReviews[]{
          _key,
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
