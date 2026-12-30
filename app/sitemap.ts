import { MetadataRoute } from "next";

import { searchCreations } from "@/lib/catalog";
import { seo } from "@/lib/seo";

// Pages fixes du site public
const pages = [
  "",
  "/mes-univers",
  "/collections",
  "/creations",
  "/eclat-lab",
  "/sur-mesure",
  "/a-propos",
  "/infos",
  "/mentions-legales",
  "/cgv",
];

// Le plan du site est reconstruit au plus une fois par heure
export const revalidate = 3600;

/** Plan du site, lu par les moteurs de recherche. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { items } = await searchCreations({ take: 5000 });

  // Pages fixes, puis une adresse par création
  return [
    ...pages,
    ...items.map((creation) => `/creations/${creation.slug}`),
  ].map((path) => ({ url: `${seo.url}${path}` }));
}
