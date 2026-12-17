import type { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://patrykskierkowski.pl"
  return [{ url: base + "/" }, { url: base + "/pl" }]
}
