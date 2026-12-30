import { MetadataRoute } from "next";

import { seo } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/settings", "/api"],
    },
    sitemap: `${seo.url}/sitemap.xml`,
  };
}
