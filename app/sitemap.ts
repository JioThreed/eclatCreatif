import { MetadataRoute } from "next";

import { searchCreations } from "@/lib/catalog";
import { seo } from "@/lib/seo";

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

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { items } = await searchCreations({ take: 5000 });

  return [
    ...pages,
    ...items.map((creation) => `/creations/${creation.slug}`),
  ].map((path) => ({ url: `${seo.url}${path}` }));
}
