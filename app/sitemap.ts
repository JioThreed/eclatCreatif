import { MetadataRoute } from "next";

import { seo } from "@/lib/seo";

const pages = [
  "",
  "/mes-univers",
  "/collections",
  "/eclat-lab",
  "/sur-mesure",
  "/a-propos",
  "/infos",
  "/mentions-legales",
  "/cgv",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((path) => ({ url: `${seo.url}${path}` }));
}
