import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/k2-luxury-rent",
        "/luxury-car-care",
        "/patryk-skierkowski",
        "/premium-care",
        "/sportivo",
      ],
    },
    sitemap: "https://patrykskierkowski.pl/sitemap.xml",
  };
}
