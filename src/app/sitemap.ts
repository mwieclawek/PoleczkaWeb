import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://bistropoleczka.pl";
  const lastModified = new Date();

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    // Ukryte poza sezonem świątecznym - gotowe na kolejny rok:
    // {
    //   url: `${baseUrl}/oferta-wigilijna`,
    //   lastModified,
    //   changeFrequency: "monthly",
    //   priority: 0.9,
    // },
    {
      url: `${baseUrl}/oferta-okolicznosciowa`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/zamow-online`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/polityka-prywatnosci`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];
}
